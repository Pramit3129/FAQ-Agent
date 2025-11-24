#!/bin/bash

# Start all services in background
livekit-server --dev &

# Wait a moment for LiveKit server to start
sleep 2

# Start backend agent and frontend
(cd backend && uv run python src/agent.py dev) &
(cd frontend && pnpm dev) &

# Wait for all background jobs
wait