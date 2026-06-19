import { auth } from "../firebase";
import {
GoogleAuthProvider,
signInWithPopup
} from "firebase/auth";

import { useNavigate } from "react-router-dom";

function Login(){

const navigate=useNavigate();

const login=()=>{

const provider=new GoogleAuthProvider();

signInWithPopup(auth,provider)

.then(()=>{

navigate("/home");

})

.catch(console.log);

}

return(

<div>

<h1>Login</h1>

<button onClick={login}>

Login with Google

</button>

</div>

)

}

export default Login;