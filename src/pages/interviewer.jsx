import { useState } from "react";
import { generateAIResponse } from "../services/geminiService";
import "./interviewer.css";


function Interviewer(){


const [role,setRole]=useState("");
const [level,setLevel]=useState("");

const [questions,setQuestions]=useState([]);
const [current,setCurrent]=useState(0);

const [answer,setAnswer]=useState("");
const [feedback,setFeedback]=useState(null);

const [started,setStarted]=useState(false);
const [loading,setLoading]=useState(false);

const [completed,setCompleted]=useState(false);
const [ratings,setRatings]=useState([]);





async function startInterview(){


if(!role){

alert("Enter your target role");

return;

}


setLoading(true);


const prompt = `

You are an AI placement interviewer.

Create 5 realistic interview questions.

Role:
${role}

Experience:
${level || "Fresher"}

Include:
Technical questions,
Project questions,
HR questions.

Return ONLY numbered questions.

`;



try{


const result = await generateAIResponse(prompt);



const list = result
.split(/\d+\./)
.filter(q=>q.trim())
.map(q=>q.trim());



setQuestions(list);

setStarted(true);

setCompleted(false);


}

catch(error){

alert(error.message);

}


setLoading(false);


}








async function submitAnswer(){


if(!answer){

alert("Write your answer first");

return;

}



setLoading(true);




const prompt = `


You are a strict but helpful interview evaluator.


Question:

${questions[current]}



Candidate Answer:

${answer}



Give SHORT feedback.


Return exactly:


STRENGTHS:
- point 1
- point 2


MISSED:
- point 1
- point 2


RATING:
(number out of 10 only)


`;





try{


const result =
await generateAIResponse(prompt);




const strengths =
result
.split("MISSED:")[0]
.replace("STRENGTHS:","")
.trim();




const missed =
result
.split("MISSED:")[1]
.split("RATING:")[0]
.trim();




const rating =
result
.split("RATING:")[1]
.trim();






setFeedback({

strengths,

missed,

rating

});




setRatings(prev=>[

...prev,

Number(rating.replace("/10",""))

]);




}

catch(error){

alert(error.message);

}



setLoading(false);


}









function nextQuestion(){


if(current === questions.length-1){


setCompleted(true);

return;


}



setCurrent(current+1);

setAnswer("");

setFeedback(null);


}






function nextLevel(){


setQuestions([]);

setCurrent(0);

setAnswer("");

setFeedback(null);

setRatings([]);

setCompleted(false);



alert("Next level interview starting 🚀");


startInterview();



}








return (


<div className="interviewer-page">


<div className="interviewer-container">





<h1>
AI Interview Coach 🤖
</h1>



<p className="subtitle">

Practice interviews and improve with AI feedback

</p>









{
!started &&


<div className="box">


<input

placeholder="Target Role (eg. Frontend Developer)"

value={role}

onChange={(e)=>setRole(e.target.value)}

/>





<select

value={level}

onChange={(e)=>setLevel(e.target.value)}

>


<option value="">
Select Experience
</option>


<option>
Fresher
</option>


<option>
Internship
</option>


<option>
Entry Level
</option>


</select>





<button onClick={startInterview}>


{
loading
?
"Preparing Interview..."
:
"Start Interview 🚀"

}


</button>




</div>

}









{
started &&
!completed &&
questions.length>0 &&




<div className="box">


<h2>

Question {current+1} / {questions.length}

</h2>




<h3>

{questions[current]}

</h3>






<textarea

placeholder="Type your answer here..."

value={answer}

onChange={(e)=>setAnswer(e.target.value)}

/>






<button onClick={submitAnswer}>


{
loading
?
"Checking Answer..."
:
"Submit Answer"

}


</button>




</div>


}









{
feedback && !completed &&



<div className="box feedback">



<h2>
AI Feedback 🤖
</h2>




<div className="strength">


<h3>
✅ Strengths
</h3>


<p>
{feedback.strengths}
</p>


</div>






<div className="missed">


<h3>
❌ Missing Points
</h3>


<p>
{feedback.missed}
</p>


</div>






<div className="rating">


<h3>
⭐ Question Rating
</h3>


<div className="score">

{feedback.rating}

</div>


</div>







<button onClick={nextQuestion}>

{
current===questions.length-1
?
"Finish Interview 🎉"
:
"Next Question →"

}

</button>






</div>


}









{
completed &&




<div className="box final-card">


<h1>
🎉 Interview Completed
</h1>



<h2>
Overall Interview Rating
</h2>




<div className="score">


{

(
ratings.reduce((a,b)=>a+b,0)
/ ratings.length

).toFixed(1)

}

/10


</div>





<p>

You completed all questions.
Would you like to challenge yourself again?

</p>






<button onClick={nextLevel}>

Next Level Interview 🚀

</button>






<button

onClick={()=>window.location.href="/dashboard"}

>

Exit To Dashboard

</button>






</div>


}








</div>

</div>


);


}


export default Interviewer;