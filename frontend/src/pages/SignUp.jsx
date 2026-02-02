import { useState } from "react";


function SignUp(){
const [userData,setUserData] = useState({
    name: "",
    email: "",
    password: ""
  })

  async function handleSubmit(){
    let data = await fetch("http://localhost:3000/users/", {
      method: "POST",
      body: JSON.stringify(userData),
      headers : {
        "Content-Type" : "application/json",
      }
    });
    let res = await data.json();
    console.log(res);
  }
  return (
    <>
        <div>
            <h1>Sign Up</h1>
            <input onChange={(e)=> setUserData(prev => ({...prev,name:e.target.value}))} type="text" placeholder='name' name='' id='' />
            <br /> <br />
            <input onChange={(e)=> setUserData(prev => ({...prev,email:e.target.value}))} type="email" placeholder='email' name='' id='' />
            <br /> <br />
            <input onChange={(e)=> setUserData(prev => ({...prev,password:e.target.value}))} type="text" placeholder='password' name='' id='' />
        </div>
        <br />
        <button onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default SignUp;