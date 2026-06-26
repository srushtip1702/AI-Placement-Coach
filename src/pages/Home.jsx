import "./home.css";
import { useNavigate } from "react-router-dom";


function Home(){

const navigate = useNavigate();


return (

<div className="home-page">


<nav>

<h2>AI Placement Coach</h2>

<button onClick={()=>navigate("/login")}>
Start Your Journey
</button>

</nav>



<section className="hero">


<div className="hero-text">

<h1>
Crack Your Placement
<br/>
With <span>AI</span>
</h1>


<p>
Your personal AI career assistant.
Prepare for interviews, improve resumes,
and build your confidence.
</p>


</div>



<div className="ai-card">


<h2>🤖 AI Assistant</h2>


<div>
✔ Mock Interviews
</div>

<div>
✔ Resume Analysis
</div>

<div>
✔ Coding Practice
</div>

<div>
✔ Placement Roadmap
</div>


</div>


</section>




<section className="features">


<div className="feature">

<h2>🎯</h2>
<h3>AI Interview</h3>
<p>
Practice real company style questions.
</p>

</div>



<div className="feature">

<h2>📄</h2>
<h3>Resume AI</h3>

<p>
Improve your ATS score.
</p>

</div>



<div className="feature">

<h2>🚀</h2>
<h3>Career Roadmap</h3>

<p>
Personalized preparation plan.
</p>

</div>



</section>


</div>

)

}


export default Home;