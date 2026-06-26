import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "firebase/auth";

import { auth } from "../services/firebase";

import "./login.css";


function Register() {


const navigate = useNavigate();


const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const [showRules,setShowRules] = useState(false);
const [success,setSuccess] = useState(false);



const rules = {

length: password.length >= 8,

upper: /[A-Z]/.test(password),

number: /[0-9]/.test(password),

special: /[!@#$%^&*]/.test(password)

};



const validPassword =
rules.length &&
rules.upper &&
rules.number &&
rules.special;



async function registerUser(){


try{


if(!validPassword){

alert("Create a strong password");

return;

}



const userCredential =
await createUserWithEmailAndPassword(

auth,

email,

password

);



await sendEmailVerification(
userCredential.user
);



setSuccess(true);



}

catch(error){

alert(error.message);

}



}





return (

<div className="login">


<h1>Create Account 🚀</h1>



<input

placeholder="Full Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>



<input

type="email"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>




<input

type="password"

placeholder="Create Password"


onFocus={()=>setShowRules(true)}

onBlur={()=>setShowRules(false)}


value={password}


onChange={(e)=>setPassword(e.target.value)}

/>



{

showRules &&

<div className="password-box">


<p className={rules.length?"valid":"invalid"}>
{rules.length?"✓":"○"} Minimum 8 characters
</p>


<p className={rules.upper?"valid":"invalid"}>
{rules.upper?"✓":"○"} Uppercase letter
</p>


<p className={rules.number?"valid":"invalid"}>
{rules.number?"✓":"○"} Number
</p>


<p className={rules.special?"valid":"invalid"}>
{rules.special?"✓":"○"} Special character
</p>



</div>

}




{

success ?


<div className="success-box">


<h3>
🎉 Account Created!
</h3>


<p>

Verification email sent to:

<br/>

<b>{email}</b>

<br/><br/>

Verify it before login.

</p>



<button
onClick={()=>navigate("/login")}
>

Go To Login

</button>



</div>



:


<button onClick={registerUser}>

Register

</button>


}



</div>

);


}



export default Register;