from langgraph.graph import StateGraph, START
from langgraph.prebuilt import ToolNode, tools_condition

from app.agent.state import AgentState
from app.agent.tools import tools
from app.agent.llm import llm


llm_with_tools = llm.bind_tools(tools)


def chatbot(state: AgentState):
    """
    Main chatbot node.
    """

    response = llm_with_tools.invoke(state["messages"])

    return {
        "messages": [response]
    }


builder = StateGraph(AgentState)

builder.add_node("chatbot", chatbot)

builder.add_node(
    "tools",
    ToolNode(tools)
)

builder.add_edge(
    START,
    "chatbot"
)

builder.add_conditional_edges(
    "chatbot",
    tools_condition
)

builder.add_edge(
    "tools",
    "chatbot"
)

graph = builder.compile()