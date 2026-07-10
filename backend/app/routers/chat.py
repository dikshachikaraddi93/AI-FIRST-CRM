from fastapi import APIRouter
from pydantic import BaseModel

from langchain_core.messages import HumanMessage

from app.agent.graph import graph

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chat(request: ChatRequest):

    try:

        result = graph.invoke(
            {
                "messages": [
                    HumanMessage(
                        content=request.message
                    )
                ]
            }
        )

        ai_message = result["messages"][-1]

        return {
            "response": ai_message.content
        }

    except Exception as e:

        return {
            "response": str(e)
        }