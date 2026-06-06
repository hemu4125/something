import logo from './logo.svg';
import './App.css';
import React,{useState,useEffect} from 'react'

function App() {
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  
  async function register() {
    const response = await fetch('http://127.0.0.1:5000/register',{
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify({name:name,email:email,password:password})
    })
    const data = await response.json()
    alert(data.message)
    setName('')
    setEmail('')
    setPassword('') 
  }
  
  return (
    <div className="App">
     <h1>Register Page</h1>
     <input type='text' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)} />
     <br></br>
     <input type='email' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} />
     <br></br>
     <input type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} />
     <br></br>
     <button onClick={()=>register()}>Register</button>
    </div>
  );
}

export default App;
