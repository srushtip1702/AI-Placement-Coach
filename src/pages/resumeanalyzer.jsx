import {useState} from "react";
import "./resume.css";

import {analyzeResume} from "../services/resumeService";


function ResumeAnalyzer(){


const [file,setFile]=useState(null);

const [role,setRole]=useState("");

const [result,setResult]=useState("");

const [loading,setLoading]=useState(false);





async function analyze(){


if(!file || !role){

alert("Upload resume and enter role");

return;

}



setLoading(true);



const text =
await file.text();



try{


const data =
await analyzeResume(text,role);



setResult(data);



}

catch(e){

alert(e.message);

}



setLoading(false);


}







return (


<div className="resume-page">


<div className="resume-box">



<h1>
Resume ATS Analyzer 📄
</h1>




<input

placeholder="Target Role (eg. Data Analyst)"

value={role}

onChange={(e)=>setRole(e.target.value)}

/>





<input

type="file"

accept=".pdf,.txt"

onChange={(e)=>setFile(e.target.files[0])}

/>





<button onClick={analyze}>


{
loading
?
"Analyzing..."
:
"Check ATS Score 🚀"

}


</button>






{
result &&


<div className="report">


<h2>
AI Resume Report
</h2>


<pre>

{result}

</pre>


</div>


}





</div>



</div>


);


}


export default ResumeAnalyzer;