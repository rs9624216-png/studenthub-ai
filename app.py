from flask import Flask, render_template, request
import requests
from markdown import markdown

app = Flask(__name__)

# ================= NVIDIA GEMMA API =================

API_KEY = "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 "

API_URL = "https://integrate.api.nvidia.com/v1/chat/completions"

MODEL = "google/gemma-4-31b-it"


def ask_gemma(prompt):
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Accept": "application/json",
        "Content-Type": "application/json"
    }

    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "temperature": 0.7,
        "top_p": 0.95,
        "max_tokens": 1024
    }

    response = requests.post(API_URL, headers=headers, json=payload)

    if response.status_code != 200:
        return f"<h3>API Error</h3><pre>{response.text}</pre>"

    data = response.json()

    ai_response = data["choices"][0]["message"]["content"]

    # Convert Markdown to HTML
    return markdown(ai_response, extensions=["tables", "fenced_code"])


# ================= HOME =================

@app.route("/")
def home():
    return render_template("personal_hub.html")


@app.route("/personal-hub")
def personal_hub():
    return render_template("personal_hub.html")


# ================= TRAVEL =================

@app.route("/travel-planner", methods=["GET", "POST"])
def travel():

    answer = ""

    if request.method == "POST":

        user_input = request.form["message"]

        prompt = f"""
You are an expert Travel Planner.

Generate the response in clean Markdown.

Rules:
- Use ## for headings.
- Use ### for sub-headings.
- Use bullet points.
- Use numbered lists for itinerary.
- Use tables for budgets.
- Highlight important words using **bold**.
- Do NOT use code blocks.

User Request:
{user_input}

Include:

## Best Destination

## Day-wise Itinerary

## Estimated Budget

## Hotel Recommendations

## Food Recommendations

## Travel Tips
"""

        answer = ask_gemma(prompt)

    return render_template("travel.html", answer=answer)


# ================= MEAL =================

@app.route("/meal-planner", methods=["GET", "POST"])
def meal():

    answer = ""

    if request.method == "POST":

        user_input = request.form["message"]

        prompt = f"""
You are an expert Meal Planner.

Generate the response in clean Markdown.

Rules:
- Use headings.
- Use bullet points.
- Use tables if required.
- Highlight important words.
- Do NOT use code blocks.

User Requirement:

{user_input}

Include:

## Breakfast

## Lunch

## Dinner

## Snacks

## Nutrition Advice
"""

        answer = ask_gemma(prompt)

    return render_template("meal.html", answer=answer)


# ================= HABIT =================

@app.route("/habit-coach", methods=["GET", "POST"])
def habit():

    answer = ""

    if request.method == "POST":

        user_input = request.form["message"]

        prompt = f"""
You are an expert Habit Coach.

Generate the response in clean Markdown.

Rules:
- Use headings.
- Use bullet points.
- Keep it motivating.
- Highlight important words.
- Do NOT use code blocks.

User Problem:

{user_input}

Include:

## Daily Routine

## Habit Building Strategy

## Habit Tracking

## Motivation
"""

        answer = ask_gemma(prompt)

    return render_template("habit.html", answer=answer)


# ================= FINANCE =================

@app.route("/finance-advisor", methods=["GET", "POST"])
def finance():

    answer = ""

    if request.method == "POST":

        user_input = request.form["message"]

        prompt = f"""
You are an expert Finance Advisor.

Generate the response in clean Markdown.

Rules:
- Use headings.
- Use bullet points.
- Use tables wherever appropriate.
- Highlight important words.
- Do NOT use code blocks.

User Query:

{user_input}

Include:

## Budget Plan

## Saving Methods

## Expense Management

## Financial Advice
"""

        answer = ask_gemma(prompt)

    return render_template("finance.html", answer=answer)


# ================= RUN =================

if __name__ == "__main__":
    app.run(debug=True)