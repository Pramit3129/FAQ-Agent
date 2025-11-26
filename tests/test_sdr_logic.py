import sys
import os
import json
import unittest
from dataclasses import asdict

# Add src to path
sys.path.append(os.path.join(os.path.dirname(__file__), "../backend/src"))

from agent import find_faq_answer, LeadData, save_lead, LEADS_FILE

class TestSDRLogic(unittest.TestCase):
    def setUp(self):
        # Clear leads file before test
        if os.path.exists(LEADS_FILE):
            os.remove(LEADS_FILE)

    def test_faq_search(self):
        # Test exact match
        answer = find_faq_answer("What is Uber for Business?")
        self.assertIn("Uber for Business is a platform", answer)
        
        # Test keyword match
        answer = find_faq_answer("cost sign up")
        self.assertIn("no upfront costs", answer)
        
        # Test no match
        answer = find_faq_answer("What is the meaning of life?")
        self.assertIn("I don't have a specific answer", answer)

    def test_lead_saving(self):
        lead = LeadData(
            name="Test User",
            email="test@example.com",
            company="Test Corp"
        )
        save_lead(lead)
        
        self.assertTrue(os.path.exists(LEADS_FILE))
        
        with open(LEADS_FILE, "r") as f:
            data = json.load(f)
            self.assertEqual(len(data), 1)
            self.assertEqual(data[0]["name"], "Test User")
            self.assertEqual(data[0]["email"], "test@example.com")

if __name__ == "__main__":
    unittest.main()
