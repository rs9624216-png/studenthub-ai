import { NextRequest, NextResponse } from "next/server";
import { PdfReader } from "pdfreader";

export const runtime = "nodejs";


function extractPDFText(buffer: Buffer): Promise<string> {

  return new Promise((resolve, reject) => {

    let text = "";

    new PdfReader().parseBuffer(buffer, (err, item) => {


      if (err) {

        reject(err);
        return;

      }


      if (!item) {

        resolve(text);
        return;

      }


      if (item.text) {

        text += item.text + " ";

      }


    });


  });

}



export async function POST(req: NextRequest) {

  try {


    const formData = await req.formData();


    const file = formData.get("file");


    if (!(file instanceof File)) {

      return NextResponse.json(
        {
          error:"No PDF uploaded"
        },
        {
          status:400
        }
      );

    }



    const buffer = Buffer.from(
      await file.arrayBuffer()
    );



    console.log("Extracting PDF text...");



    const pdfText = await extractPDFText(buffer);



    console.log(
      "PDF TEXT LENGTH:",
      pdfText.length
    );



    if(!pdfText){

      return NextResponse.json(
        {
          error:"Could not extract text from PDF"
        },
        {
          status:400
        }
      );

    }



    const aiResponse = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {

        method:"POST",

        headers:{

          Authorization:
          `Bearer ${process.env.NVIDIA_API_KEY}`,

          "Content-Type":"application/json"

        },


        body:JSON.stringify({

          model:"google/gemma-4-31b-it",


          messages:[

            {
              role:"system",

              content:
              `
              You are an AI tutor.
              Analyze the PDF content.
              Give:
              1. Summary
              2. Important points
              3. Questions and answers
              `
            },


            {
              role:"user",

              content:
              pdfText.substring(0,12000)

            }

          ],


          temperature:0.3,

          max_tokens:1500

        })

      }

    );



    const aiData = await aiResponse.json();



    if(!aiResponse.ok){

      return NextResponse.json(
        {
          error:
          aiData.detail || "AI API ERROR"
        },
        {
          status:500
        }
      );

    }



    return NextResponse.json({

      success:true,

      analysis:
      aiData.choices[0].message.content

    });



  }

  catch(error:any){

    console.error(
      "PDF ERROR:",
      error
    );


    return NextResponse.json(
      {
        error:error.message
      },
      {
        status:500
      }
    );


  }

}