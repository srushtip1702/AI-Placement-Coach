import { useState } from "react";
import "./resume.css";

import { analyzeResume } from "../services/resumeService";
import { extractPDFText } from "../services/pdfServices";


function ResumeAnalyzer(){


const [file,setFile]=useState(null);

const [role,setRole]=useState("");

const [result,setResult]=useState("");

const [loading,setLoading]=useState(false);





async function analyze(){


if(!file){

alert("Please upload your resume");

return;

}


if(!role){

alert("Enter target role");

return;

}



setLoading(true);


try{


const resumeText = await extractPDFText(file);



if(!resumeText){

alert("Could not read resume");

setLoading(false);

return;

}



const response =
await analyzeResume(
resumeText,
role
);



setResult(response);



}

catch(error){

console.log(error);

alert("Something went wrong while analyzing");

}



setLoading(false);



}






return (


<div className="resume-page">


<div className="resume-box">



<h1>
Resume ATS Analyzer 📄
</h1>




<p className="resume-subtitle">

Check your resume score and improve your chances

</p>






<input

className="role-input"

placeholder="Target Role (eg. Frontend Developer)"

value={role}

onChange={(e)=>setRole(e.target.value)}

/>






<div className="upload-box">


<label htmlFor="resumeUpload">


📎 Upload Resume


</label>



<input

id="resumeUpload"

type="file"

accept=".pdf"

onChange={(e)=>{

setFile(e.target.files[0]);

}}


/>



</div>








{

file &&

<p className="file-name">

Selected:
{file.name}

</p>

}








<button onClick={analyze}>


{

loading

?

"Analyzing Resume..."

:

"Generate ATS Score 🚀"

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