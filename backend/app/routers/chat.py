from fastapi import APIRouter
from pydantic import BaseModel

from app.agent.tools import (
    interaction_history,
    interaction_statistics,
    search_hcp,
    suggest_followup,
)

from app.agent.llm import llm

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chat(request: ChatRequest):

    try:

        message = request.message.lower()

        # Interaction History
        if (
            "history" in message
            or "all interactions" in message
            or "interaction history" in message
        ):
            response = interaction_history.invoke({})

        # Statistics
        elif (
            "statistics" in message
            or "stats" in message
            or "dashboard" in message
            or "analytics" in message
        ):
            response = interaction_statistics.invoke({})

        # Follow-up
        elif (
            "follow" in message
            or "next step" in message
            or "suggest" in message
        ):
            response = suggest_followup.invoke(
                {
                    "summary": request.message
                }
            )

        # Search Doctor
        elif (
            "dr." in message
            or "doctor" in message
            or "search" in message
        ):

            name = (
                request.message
                .replace("search", "")
                .replace("doctor", "")
                .strip()
            )

            response = search_hcp.invoke(
                {
                    "name": name
                }
            )

        # General AI
        else:

            response = llm.invoke(request.message).content

        return {
            "response": response
        }

    except Exception as e:

        return {
            "response": str(e)
        }