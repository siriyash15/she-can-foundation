import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginWithEmail = async () => {

    try {

      await signInWithEmailAndPassword(auth, email, password);

      navigate("/home");

    } catch (error) {

      alert(error.message);

    }

  };

  const googleLogin = async () => {

    const provider = new GoogleAuthProvider();

    try {

      await signInWithPopup(auth, provider);

      navigate("/home");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>🌸 She Can Foundation</h1>

        <p>Empowering Women Through Education</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br /><br />

        <button onClick={loginWithEmail}>
          Login
        </button>

        <br /><br />

        <p>──────── OR ────────</p>

        <br />

        <button onClick={googleLogin}>
          Continue with Google
        </button>
        <p>

Don't have an account?

<span
style={{
color:"#7C3AED",
cursor:"pointer",
marginLeft:"5px"
}}
onClick={()=>navigate("/signup")}
>

Sign Up

</span>

</p>
      </div>

    </div>

  );

}

export default Login;