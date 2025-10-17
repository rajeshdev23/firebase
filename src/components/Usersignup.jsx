import React, { useState } from 'react'
import { getAuth , createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '../firebase';

const auth = getAuth(app);

const Usersignup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const createUser = ()=>{
        createUserWithEmailAndPassword(auth, email , password).then((value)=> alert("success"))
    }
  return (
    <>
    <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} />
    <input type="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
    <input type="button" value={"create"} onClick={createUser} />
    </>
  )
}

export default Usersignup