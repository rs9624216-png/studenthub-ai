import { NextResponse } from "next/server";
import OpenAI from "openai";


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


export async function POST(req: Request) {

  try {

    console.log("QUIZ API CALLED");


    const body = await req.json();

    console.log("REQUEST BODY:", body);


    const topic = body.topic;


    if (!topic) {

      return NextResponse.json(
        {
          error:"Topic missing"
        },
        {
          status:400
        }
      );

    }



    const completion =
    await openai.chat.completions.create({

      model:"gpt-4.1-mini",

      messages:[

        {
          role:"system",
          content:
          "Create 5 MCQ questions with options and answers for students."
        },

        {
          role:"user",
          content:`Create quiz about ${topic}`
        }

      ]

    });



    const quiz =
    completion.choices[0]
    .message
    .content;



    console.log("QUIZ GENERATED:",quiz);



    return NextResponse.json({
      quiz
    });



  }

  catch(error:any){


    console.log(
      "QUIZ ERROR:",
      error
    );


    return NextResponse.json({

      error:error.message

    },{
      status:500
    });


  }

}