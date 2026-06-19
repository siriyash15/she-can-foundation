import { useNavigate } from "react-router-dom";

function Landing() {

  const navigate = useNavigate();

  return (

    <div className="landing"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg,#7C3AED,#EC4899)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >

      <h1 style={{fontSize:"55px"}}>

         She Can Foundation
        <img src="/images/home.jpg" width="350" style={{ display: "block", margin: "0 auto" }} />
      </h1>

      <h2>

        Empowering Women Through Education

      </h2>

      <button
      onClick={()=>navigate("/login")}
      style={{
        padding:"15px 30px",
        borderRadius:"10px",
        border:"none",
        cursor:"pointer",
        marginTop:"20px"
      }}
      >

        Get Started

      </button>

    </div>

  );

}

export default Landing;