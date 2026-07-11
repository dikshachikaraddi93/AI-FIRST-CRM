from langchain_core.tools import tool

from app.database.database import SessionLocal
from app.models.interaction import Interaction


@tool
def search_hcp(name: str = "") -> str:
    """
    Search HCP interactions by doctor name.

    Use ONLY when the user specifies a doctor's name.
    Examples:
    - Search Dr. Smith
    - Show interactions for Dr. John
    """

    if not name.strip():
        return "Please provide the doctor's name. Example: Search Dr. Smith"

    db = SessionLocal()

    try:
        interactions = (
            db.query(Interaction)
            .filter(Interaction.hcp_name.ilike(f"%{name}%"))
            .order_by(Interaction.created_at.desc())
            .all()
        )

        if not interactions:
            return f"No interactions found for '{name}'."

        result = []
        result.append("=" * 60)
        result.append(f"HCP: {interactions[0].hcp_name}")
        result.append("=" * 60)

        for index, interaction in enumerate(interactions, start=1):
            result.append(f"\nInteraction #{index}")
            result.append(f"Type       : {interaction.interaction_type}")
            result.append(f"Summary    : {interaction.summary}")
            result.append(f"Sentiment  : {interaction.sentiment}")
            result.append(f"Follow Up  : {interaction.follow_up}")
            result.append(f"Created At : {interaction.created_at}")
            result.append("-" * 60)

        return "\n".join(result)

    finally:
        db.close()


@tool
def interaction_history(dummy: str = "") -> str:
    """
    Return the complete interaction history.

    Use for:
    - show interaction history
    - show all interactions
    - interaction list
    - history
    """

    db = SessionLocal()

    try:
        interactions = (
            db.query(Interaction)
            .order_by(Interaction.created_at.desc())
            .all()
        )

        if not interactions:
            return "No interaction history found."

        output = []
        output.append("=" * 70)
        output.append("AI CRM INTERACTION HISTORY")
        output.append("=" * 70)

        for index, interaction in enumerate(interactions, start=1):
            output.append(f"\nInteraction #{index}")
            output.append(f"Doctor       : {interaction.hcp_name}")
            output.append(f"Type         : {interaction.interaction_type}")
            output.append(f"Summary      : {interaction.summary}")
            output.append(f"Sentiment    : {interaction.sentiment}")
            output.append(f"Follow Up    : {interaction.follow_up}")
            output.append(f"Created At   : {interaction.created_at}")
            output.append("-" * 70)

        output.append(f"\nTotal Interactions : {len(interactions)}")

        return "\n".join(output)

    finally:
        db.close()


@tool
def suggest_followup(summary: str = "") -> str:
    """
    Suggest follow-up actions.

    Use when the user asks:
    - suggest follow up
    - next action
    - follow up plan
    """

    if not summary.strip():
        summary = "General doctor interaction"

    return f"""
Interaction Summary

{summary}

Recommended Follow-up Actions

1. Schedule another discussion within one week.

2. Share the latest clinical evidence.

3. Send the product brochure.

4. Address pending physician concerns.

5. Collect feedback after the next interaction.
"""


@tool
def interaction_statistics(dummy: str = "") -> str:
    """
    Return CRM statistics.

    Use for:
    - CRM statistics
    - dashboard statistics
    - analytics
    - total interactions
    """

    db = SessionLocal()

    try:
        interactions = db.query(Interaction).all()

        total = len(interactions)

        positive = len(
            [i for i in interactions if (i.sentiment or "").lower() == "positive"]
        )

        neutral = len(
            [i for i in interactions if (i.sentiment or "").lower() == "neutral"]
        )

        negative = len(
            [i for i in interactions if (i.sentiment or "").lower() == "negative"]
        )

        meetings = len(
            [i for i in interactions if (i.interaction_type or "").lower() == "meeting"]
        )

        calls = len(
            [i for i in interactions if (i.interaction_type or "").lower() == "call"]
        )

        return f"""
CRM Dashboard Statistics

Total Interactions : {total}

Positive : {positive}

Neutral : {neutral}

Negative : {negative}

Meetings : {meetings}

Calls : {calls}
"""

    finally:
        db.close()


tools = [
    search_hcp,
    interaction_history,
    suggest_followup,
    interaction_statistics,
]