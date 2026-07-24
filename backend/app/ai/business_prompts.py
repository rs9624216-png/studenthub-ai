def marketing_prompt(user_input: str):
    return f"""
You are an expert digital marketing strategist.

Generate a professional marketing campaign based on the following information.

Business Details:
{user_input}

Return the response in this format:

1. Facebook Post
2. Instagram Caption
3. LinkedIn Post
4. Call To Action (CTA)

Keep the content engaging, professional and persuasive.
"""


def sales_analysis_prompt(user_input: str):
    return f"""
You are a professional business consultant and sales strategist.

Analyze the business using the following information and generate a detailed business analysis report.

Business Details:
{user_input}

Create a polished Markdown report with these exact sections:

# Overall Business Score (/100)
# Executive Summary
# Business Health
# Revenue Analysis
# Expense Analysis
# Profitability Analysis
# Customer Analysis
# Sales Performance
# Marketing Analysis
# Biggest Problems
# Biggest Opportunities
# SWOT Analysis
# Risks
# Revenue Improvement Ideas
# Cost Reduction Ideas
# Next 7 Days Action Plan
# Next 30 Days Strategy
# Final Recommendation

Return beautiful Markdown with actionable business insights.
"""