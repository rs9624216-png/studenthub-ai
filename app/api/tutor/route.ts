import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {

    const { text } = await req.json();

    console.log("Question:", text);

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 30000);


    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          model: "google/gemma-4-31b-it",

          messages: [
            {
              role: "system",
              content:
  `You are a helpful AI Tutor.
Today's date is ${new Date().toDateString()}.
Always use this date when answering date-related questions.
Explain concepts clearly for students.`,
            },
            {
              role: "user",
              content: text,
            },
          ],

          temperature: 0.3,

          max_tokens: 512,

        }),

        signal: controller.signal,

      }
    );


    clearTimeout(timeout);


    console.log("NVIDIA Status:", response.status);


    const data = await response.json();


    console.log("NVIDIA Response:", data);



    if (!response.ok) {

      return NextResponse.json(
        {
          error:
            data.detail ||
            data.message ||
            "NVIDIA API error",
        },
        {
          status: response.status,
        }
      );

    }



    return NextResponse.json({

      answer:
        data.choices?.[0]?.message?.content ||
        "No answer generated.",

    });



  } catch (error: any) {


    console.error("Tutor Error:", error);


    return NextResponse.json(

      {
        error:
          error.name === "AbortError"
            ? "NVIDIA API timeout"
            : error.message,
      },

      {
        status: 500,
      }

    );

  }
}