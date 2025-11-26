import logging
import json
import os
from dataclasses import dataclass, field, asdict
from typing import Optional, Annotated, TypeAlias
from datetime import datetime

from dotenv import load_dotenv
from livekit.agents import (
    JobContext,
    WorkerOptions,
    cli,
    tokenize,
)
from livekit.agents.voice import Agent, AgentSession, RunContext
from livekit.agents.llm import function_tool
from livekit.plugins import murf, deepgram, google, silero

load_dotenv(".env.local")

logger = logging.getLogger("uber-sdr-agent")
logger.setLevel(logging.INFO)

# Load content
BACKEND_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAQ_FILE = os.path.join(BACKEND_ROOT, "shared-data", "uber_faq.json")
LEADS_FILE = os.path.join(BACKEND_ROOT, "shared-data", "leads.json")

try:
    with open(FAQ_FILE, "r", encoding="utf-8") as f:
        FAQ_CONTENT = json.load(f)
        logger.info("Loaded %d FAQ items", len(FAQ_CONTENT))
except FileNotFoundError:
    logger.error("FAQ file not found at %s", FAQ_FILE)
    FAQ_CONTENT = []
except json.JSONDecodeError as e:
    logger.error("FAQ file is invalid JSON: %s", e)
    FAQ_CONTENT = []

@dataclass
class LeadData:
    name: Optional[str] = None
    company: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    use_case: Optional[str] = None
    team_size: Optional[str] = None
    timeline: Optional[str] = None
    timestamp: str = field(default_factory=lambda: datetime.now().isoformat())

def save_lead(lead: LeadData):
    """Appends lead data to leads.json"""
    leads = []
    if os.path.exists(LEADS_FILE):
        try:
            with open(LEADS_FILE, "r", encoding="utf-8") as f:
                leads = json.load(f)
        except json.JSONDecodeError:
            pass # Start fresh if corrupt
    
    leads.append(asdict(lead))
    
    with open(LEADS_FILE, "w", encoding="utf-8") as f:
        json.dump(leads, f, indent=4)
    logger.info("Saved lead: %s", lead.email)

def find_faq_answer(query: str) -> str:
    """Simple keyword search for FAQ answers."""
    import string
    
    STOPWORDS = {"what", "is", "the", "a", "an", "of", "to", "in", "for", "and", "or", "are", "do", "does", "can", "i", "you"}
    
    def normalize(text):
        text = text.lower().translate(str.maketrans("", "", string.punctuation))
        tokens = text.split()
        return set(t for t in tokens if t not in STOPWORDS)
    
    query_tokens = normalize(query)
    
    best_match = None
    max_score = 0
    
    for item in FAQ_CONTENT:
        q_tokens = normalize(item["question"])
        
        # Calculate intersection
        intersection = query_tokens.intersection(q_tokens)
        score = len(intersection)
        
        if score > max_score:
            max_score = score
            best_match = item["answer"]
            
    if max_score > 0:
        return best_match
    return "I don't have a specific answer for that in my FAQ, but I can take down your details so a specialist can get back to you."

@dataclass
class UserData:
    """Stores data shared across the session"""
    lead_data: LeadData = field(default_factory=LeadData)

RunContext_T: TypeAlias = RunContext[UserData]

class SDRAgent(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions="""You are an SDR (Sales Development Representative) for Uber for Business in India.
            Your name is Amit. You are professional, warm, and helpful.
            
            Your goals are:
            1. Answer questions about Uber for Business using the provided FAQ.
            2. Qualify the lead by gathering key information naturally during the conversation.
            
            Key Information to Gather:
            - Name
            - Company Name
            - Email Address
            - Role/Job Title
            - Use Case (e.g., employee travel, client rides, meals)
            - Team Size
            - Timeline (when they want to start)
            
            Guidelines:
            - Start by greeting the user and asking what brought them here or how you can help with their business travel needs.
            - If the user asks a question, answer it using the FAQ tool or your knowledge base.
            - Don't interrogate the user. Ask for 1-2 pieces of information at a time, weaving it into the conversation.
            - Example: "I can definitely help with that. To make sure I give you the right details, may I ask what company you're with?"
            - When you have collected most of the information or the user indicates they are done (e.g., "That's all", "Thanks"), summarize what you've heard and tell them a specialist will be in touch.
            - ALWAYS call the `save_lead_info` tool when you get new information to update the record.
            - Call `end_call_and_summarize` when the conversation is wrapping up.
            """,
            stt=deepgram.STT(model="nova-3"),
            llm=google.LLM(model="gemini-2.5-flash"),
            tts=murf.TTS(
                voice="en-IN-samar",
                text_pacing=True,
                style="Conversation"
            ),
            vad=silero.VAD.load()
        )

    async def on_enter(self) -> None:
        logger.info("Entering SDRAgent - triggering greeting")
        try:
            await self.session.generate_reply()
            logger.info("Greeting triggered")
        except Exception as e:
            logger.error("Failed to generate reply: %s", e)

    @function_tool
    async def lookup_faq(self, context: RunContext_T, query: Annotated[str, "The user's question"]) -> str:
        """Search the FAQ for an answer to the user's question."""
        return find_faq_answer(query)

    @function_tool
    async def save_lead_info(
        self, 
        context: RunContext_T, 
        name: Annotated[Optional[str], "User's name"] = None,
        company: Annotated[Optional[str], "User's company"] = None,
        email: Annotated[Optional[str], "User's email"] = None,
        role: Annotated[Optional[str], "User's role"] = None,
        use_case: Annotated[Optional[str], "Intended use case"] = None,
        team_size: Annotated[Optional[str], "Size of the team"] = None,
        timeline: Annotated[Optional[str], "Implementation timeline"] = None
    ):
        """Update the lead information with any new details provided by the user."""
        lead = context.userdata.lead_data
        if name: lead.name = name
        if company: lead.company = company
        if email: lead.email = email
        if role: lead.role = role
        if use_case: lead.use_case = use_case
        if team_size: lead.team_size = team_size
        if timeline: lead.timeline = timeline
        
        # Save partially to disk just in case
        save_lead(lead)
        return "Lead info updated."

    @function_tool
    async def end_call_and_summarize(self, context: RunContext_T):
        """Call this when the user says they are done or wants to end the call."""
        lead = context.userdata.lead_data
        summary = f"Thanks {lead.name or 'there'}. Just to recap, you're from {lead.company or 'your company'} looking into Uber for Business for {lead.use_case or 'your needs'}. We'll send some info to {lead.email or 'you'} shortly."
        
        # Final save
        save_lead(lead)
        
        await self.session.say(summary)
        # In a real scenario, we might disconnect here, but for this agent we just stop.

async def entrypoint(ctx: JobContext):
    ctx.log_context_fields = {
        "room": ctx.room.name,
    }
    
    logger.info("Starting Uber SDR Agent")

    userdata = UserData()
    
    agent = SDRAgent()
    
    session = AgentSession[UserData](
        userdata=userdata,
    )

    await session.start(
        agent=agent,
        room=ctx.room,
    )
    
    await ctx.connect()

if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint))