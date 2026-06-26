import "./dashboard.css";
import { useNavigate } from "react-router-dom";


function Dashboard(){


const navigate = useNavigate();


return (

<div className="dashboard">


<nav className="dash-nav">

<h2>
AI Placement Coach 🤖
</h2>


<button onClick={()=>navigate("/")}>
Logout
</button>


</nav>



<div className="welcome">


<h1>
Welcome To AI Placement Coach !
</h1>


<p>
Your personalized AI placement preparation space.
</p>


</div>




<div className="cards">



<div className="card">

<h2>🎤</h2>

<h3>
AI Interview Coach
</h3>

<p>
Practice real interview questions.
</p>


<button onClick={()=>navigate("/interviewer")}>
Start Interview Practice
</button>


</div>





<div className="card">

<h2>📄</h2>

<h3>
Resume Analyzer
</h3>

<p>
Improve your resume with AI.
</p>


<button>
Upload Resume
</button>


</div>





<div className="card">

<h2>💻</h2>

<h3>
DSA Practice
</h3>

<p>
Prepare coding problems.
</p>


<button>
Practice
</button>


</div>





<div className="card">

<h2>🚀</h2>

<h3>
Placement Roadmap
</h3>

<p>
Personalized preparation plan.
</p>


<button>
View Roadmap
</button>


</div>




</div>


</div>

)

}


export default Dashboard;