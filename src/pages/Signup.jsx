import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Signup() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account Created Successfully!");

      navigate("/home");

    }

    catch(error){

      alert(error.message);

    }

  };

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>🌸 Create Account</h1>

        <p>Join She Can Foundation</p>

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

        <button onClick={signup}>

          Sign Up

        </button>

        <br /><br />

        <p>

          Already have an account?

          <span
          style={{
            color:"#7C3AED",
            cursor:"pointer",
            marginLeft:"5px"
          }}
          onClick={()=>navigate("/login")}
          >

          Login

          </span>

        </p>

      </div>

    </div>

  );

}

export default Signup;