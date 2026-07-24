import { NextResponse } from "next/server";


export async function POST(req:Request){

try{


const {prompt}=await req.json();



const response = await fetch(
"https://integrate.api.nvidia.com/v1/chat/completions",
{

method:"POST",

headers:{

"Authorization":
`Bearer ${process.env.NVIDIA_API_KEY}`,

"Content-Type":
"application/json",

"Accept":
"application/json"

},


body:JSON.stringify({

messages:[

{
role:"user",
content:prompt
}

],


model:"google/gemma-4-31b-it",


chat_template_kwargs:{

enable_thinking:true

},


max_tokens:4096,


temperature:1,


top_p:0.95


})

}

);



const data =
await response.json();



return NextResponse.json({

answer:
data.choices?.[0]?.message?.content || "No response"

});


}

catch(error){


console.log(error);


return NextResponse.json(
{
error:"Gemma API failed"
},
{
status:500
}
);


}


}