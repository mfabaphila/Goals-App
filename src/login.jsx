import {useState} from "react"
import "./login.css"

export default function Login({setIsLoggedIn}){

    const[name, setName]= useState("")
    const [email, setEmail] = useState("");
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const[loginWin, setLoginWin] = useState("")
const [loginNo,   setLoginNo] = useState("")

const loginUser = (e)=>{
e.preventDefault()
setLoginWin("");
    setLoginNo("");
if(password ==="1234" && username==="phila"){
    setLoginWin(`Welcome ${name} please wait`)
    setIsLoggedIn(true)
         setName("");
setEmail("");
setUsername("");
setPassword("");
}

else{
     setLoginNo(`Sorry ${name} wrong credentials`)
     
}

}

return(
    <>
    <h3>Check</h3>
    <div className="login">
        <div className="hero-img">
           <img src="/happy.jpg" alt="hero-image"/>
        </div>
        <div className="main"> 
        <form onSubmit={loginUser}> 
        <fieldset>
            <legend>Enter Login Details</legend>
            <label>Name</label>
            <input
            type="text"
            placeholder="Enter a name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
            />

            <label>Email</label>
<input
  type="email"
  placeholder="Enter an email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>

<label>Username</label>
<input
  type="text"
  placeholder="Enter a username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  required
/>

<label>Password</label>
<input
  type="password"
  placeholder="Enter a password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>
 </fieldset>
 <p style={{color:"red"}}>{loginNo}</p>
 <p style={{color:"green"}}>{loginWin}</p>
       
        <button>Login</button>
         </form>
    </div>
    </div>
    </>
)
}