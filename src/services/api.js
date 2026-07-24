export async function generateAI(prompt) {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/business/marketing", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
      }),
    });

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Backend Response:", data);

    if (!response.ok) {
      throw new Error(data.detail || "Backend request failed");
    }

    return data.response;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

export async function generateSalesAnalysis(prompt) {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/business/sales-analysis",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Backend request failed");
    }

    return data.response;
  } catch (error) {
    console.error("Sales API Error:", error);
    throw error;
  }
}