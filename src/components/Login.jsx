import { auth } from "../firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const login = async () => {

    const provider = new GoogleAuthProvider();

    try {

      const result = await signInWithPopup(auth, provider);

      alert("Welcome " + result.user.displayName);

      navigate("/home");

    } catch (error) {

      console.log(error);

      alert(error.message);

    }

  };

  return (

    <div className="login-page"
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#7C3AED,#EC4899)",
      }}
    >

      <div className="login-card"
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          textAlign: "center",
          width: "350px",
          boxShadow: "0px 0px 20px rgba(0,0,0,0.3)",
        }}
      >

        <h1>🌸 She Can Foundation</h1>

        <p>
          Empowering Women Through Education
          and Opportunities
        </p>

        <button
          onClick={login}
          style={{
            padding: "12px 20px",
            background: "#7C3AED",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Login with Google
        </button>

      </div>

    </div>

  );
}

export default Login;