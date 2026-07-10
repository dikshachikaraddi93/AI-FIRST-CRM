from langchain_groq import ChatGroq

from app.config import settings

llm = ChatGroq(
    groq_api_key=settings.GROQ_API_KEY,
    model=settings.MODEL_NAME,
)