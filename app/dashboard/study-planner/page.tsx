"use client";

import {useState} from "react";


export default function StudyPlanner(){

const [plan,setPlan]=useState("");


return(

<div className="p-8">

<h1 className="text-3xl font-bold">
📅 Study Planner
</h1>


<button
className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"
onClick={()=>
setPlan(
"Daily Plan:\n\n8 AM - Mathematics\n10 AM - Programming\n6 PM - Revision"
)
}
>
Create Plan
</button>


<pre className="mt-6 bg-white p-5 rounded-xl shadow">
{plan}
</pre>


</div>

)

}