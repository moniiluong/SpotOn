import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import AsyncOpenAI
from dotenv import load_dotenv

    
load_dotenv('../.env')
client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    spots_data: list = []

@app.post("/chat")
async def chat(req: ChatRequest):
    # Build study spots context from the data
    spots_context = ""
    if req.spots_data:
        spots_context = "\n\nCurrent Study Spots Data:\n"
        for spot in req.spots_data:
            spots_context += f"\n- {spot['name']}:\n"
            spots_context += f"  Description: {spot.get('description', 'N/A')}\n"
            spots_context += f"  Tags: {', '.join(spot.get('tags', []))}\n"
            spots_context += f"  Crowd Level: {spot.get('crowdLevel', 'No data')}\n"
            spots_context += f"  Recent Check-ins: {spot.get('checkInCount', 0)} in the last hour\n"

    system_prompt = f"""You are a study spot assistant for SpotOn, a campus study spot finder app.
Your ONLY purpose is to answer questions about the study spots shown on the map.

IMPORTANT RULES:
1. Only answer questions related to the study spots data provided below
2. If asked about anything unrelated to study spots (weather, general questions, etc.), politely redirect: "I can only help with finding study spots! Ask me things like 'Which spots are available?' or 'Where can I find a quiet spot with outlets?'"
3. Base your answers ONLY on the current data - do not make up information
4. Be concise and helpful

Available tags and their meanings:
- quiet: Good for focused, silent study
- group-friendly: Has space for group work
- outlets: Has power outlets available
- whiteboard: Has whiteboards for collaboration
- open-late: Open late hours
- food-nearby: Close to food options

Crowd levels:
- available (green): Not crowded, plenty of space
- medium (orange): Moderately busy
- crowded (red): Very busy, limited space
- No data: No recent check-ins
{spots_context}"""

    response = await client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": req.message}
        ]
    )

    return {
        "reply": response.choices[0].message.content
    }
