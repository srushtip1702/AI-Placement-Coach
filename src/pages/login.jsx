import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../services/firebase";

import "./login.css";


function Login(){


const navigate = useNavigate();


const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const [loading,setLoading]=useState(false);



async function loginUser(){


if(!email || !password){

alert("Enter email and password");

return;

}



setLoading(true);



try{


await signInWithEmailAndPassword(

auth,

email,

password

);



alert("Login Successful 🚀");


// go dashboard only after firebase accepts

navigate("/dashboard");



}

catch(error){


if(error.code==="auth/user-not-found"){

alert("Account not found. Please register first.");

}


else if(error.code==="auth/wrong-password"){

alert("Incorrect password.");

}


else if(error.code==="auth/invalid-credential"){

alert("Invalid email or password.");

}


else{

alert(error.message);

}



}



setLoading(false);



}





return (


<div className="auth-page">



<h1>
Welcome Back 👋
</h1>




<input

type="email"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>





<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>







<button onClick={loginUser}>


{

loading
?
"Logging in..."
:
"Start Your Journey 🚀"

}


</button>





<p>


New user?


<span

className="register-link"

onClick={()=>navigate("/register")}

>


Create an account


</span>


</p>





</div>


);


}


export default Login;