"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";


const quizDatabase:any = {


React:[

{
question:"What is React?",
options:[
"Database",
"JavaScript Library",
"Programming Language",
"Operating System"
],
answer:"JavaScript Library"
},


{
question:"Who developed React?",
options:[
"Google",
"Facebook",
"Microsoft",
"Amazon"
],
answer:"Facebook"
},


{
question:"React is mainly used for?",
options:[
"Building UI",
"Creating databases",
"Networking",
"Operating systems"
],
answer:"Building UI"
},


{
question:"Which language is used with React?",
options:[
"Python",
"JavaScript",
"Java",
"C++"
],
answer:"JavaScript"
},


{
question:"What is JSX?",
options:[
"Database",
"HTML-like syntax in JavaScript",
"CSS framework",
"Server"
],
answer:"HTML-like syntax in JavaScript"
},


{
question:"Which hook is used for state management?",
options:[
"useState",
"usePage",
"useData",
"useHTML"
],
answer:"useState"
},


{
question:"React components return?",
options:[
"SQL",
"JSX",
"CSS",
"JSON"
],
answer:"JSX"
},


{
question:"React follows which approach?",
options:[
"Component Based",
"Database Based",
"Server Only",
"File Based"
],
answer:"Component Based"
},


{
question:"React is maintained by?",
options:[
"Facebook",
"Google",
"Apple",
"Amazon"
],
answer:"Facebook"
},


{
question:"React is used for creating?",
options:[
"User Interfaces",
"Operating Systems",
"Databases",
"Networks"
],
answer:"User Interfaces"
}

],




Biology:[

{
question:"Powerhouse of cell is?",
options:[
"Nucleus",
"Mitochondria",
"Ribosome",
"DNA"
],
answer:"Mitochondria"
},


{
question:"DNA full form?",
options:[
"Deoxyribonucleic Acid",
"Digital Network Array",
"Dynamic Nuclear Acid",
"None"
],
answer:"Deoxyribonucleic Acid"
},


{
question:"Human heart has how many chambers?",
options:[
"2",
"3",
"4",
"5"
],
answer:"4"
},


{
question:"Blood is red because of?",
options:[
"Water",
"Hemoglobin",
"Calcium",
"Protein"
],
answer:"Hemoglobin"
},


{
question:"Basic unit of life is?",
options:[
"Cell",
"Atom",
"Tissue",
"Organ"
],
answer:"Cell"
}

],




Physics:[


{
question:"Unit of force?",
options:[
"Newton",
"Joule",
"Watt",
"Volt"
],
answer:"Newton"
},


{
question:"Speed formula is?",
options:[
"Distance / Time",
"Mass × Velocity",
"Force / Area",
"Energy"
],
answer:"Distance / Time"
},


{
question:"Unit of energy?",
options:[
"Joule",
"Newton",
"Meter",
"Second"
],
answer:"Joule"
}


]


};





export default function QuizGeneratorPage(){


const [subject,setSubject]=useState("");

const [questions,setQuestions]=useState<any[]>([]);

const [selected,setSelected]=useState<any>({});

const [score,setScore]=useState<number|null>(null);

const [saved,setSaved]=useState(false);





function generateQuiz(){


const quiz = quizDatabase[subject];


if(!quiz){

alert("Please select subject");

return;

}



setQuestions(
quiz.slice(0,10)
);


setSelected({});

setScore(null);

setSaved(false);


}






function chooseAnswer(
index:number,
answer:string
){


setSelected({

...selected,

[index]:answer

});


}






async function submitQuiz(){


let correct = 0;



questions.forEach(
(q,index)=>{


if(
selected[index] === q.answer
){

correct++;

}


});



setScore(correct);





const {
data:{
user
}

}=await supabase.auth.getUser();





if(user){



await supabase
.from("quiz_results")
.insert({

user_id:user.id,

subject:subject,

total_questions:questions.length,

correct_answers:correct,

score:
Math.round(
(correct/questions.length)*100
)


});



setSaved(true);



}



}







return(


<div className="min-h-screen bg-gray-50 p-8">


<div className="max-w-4xl mx-auto">



<div className="bg-white shadow-xl rounded-2xl p-8">



<h1 className="text-3xl font-bold text-gray-800">

📝 Quiz Generator

</h1>



<p className="text-gray-500 mt-2">

Select subject and practice questions

</p>






<select


value={subject}


onChange={
(e)=>setSubject(e.target.value)
}


className="
mt-6
w-full
border
rounded-xl
p-4
"


>


<option value="">

Select Subject

</option>


<option value="React">

React

</option>


<option value="Biology">

Biology

</option>


<option value="Physics">

Physics

</option>


</select>





<button


onClick={generateQuiz}


className="
mt-5
bg-blue-600
hover:bg-blue-700
text-white
px-8
py-3
rounded-xl
"


>


Generate Quiz


</button>









{
questions.map(
(q,index)=>(


<div

key={index}

className="
mt-8
border
rounded-xl
p-6
"


>


<h2 className="font-bold text-lg">

{index+1}. {q.question}

</h2>





{
q.options.map(
(option:string)=>(


<label

key={option}

className="
block
mt-3
cursor-pointer
"


>


<input

type="radio"

name={`question-${index}`}


onChange={
()=>chooseAnswer(index,option)
}


/>


<span className="ml-3">

{option}

</span>



</label>


)

)

}





{
score!==null &&


<p className="mt-4 text-green-600 font-semibold">

Correct Answer:
{q.answer}

</p>


}



</div>


)

)

}









{
questions.length>0 &&


<button


onClick={submitQuiz}


className="
mt-8
bg-green-600
hover:bg-green-700
text-white
px-8
py-3
rounded-xl
"


>


Submit Quiz


</button>



}







{
score!==null &&


<div className="
mt-6
bg-blue-50
p-5
rounded-xl
text-xl
font-bold
">


Your Score:

{score}/{questions.length}


<br/>


Percentage:

{
Math.round(
(score/questions.length)*100
)
}%




{
saved &&

<p className="text-green-600 text-base mt-3">

Marks saved successfully ✅

</p>

}



</div>



}




</div>


</div>


</div>



)


}