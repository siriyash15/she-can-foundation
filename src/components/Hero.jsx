import { useNavigate } from "react-router-dom";
function Hero(){

const navigate=useNavigate();

return(

<section
className="hero"
style={{
backgroundImage:"url('/images/hero.jpg')",
backgroundSize:"cover",
    backgroundPosition: "center",
    height: "90vh"
}}
>

<h1>

Empowering Women,

Inspiring Change

</h1>

<p style={{ color: "#00FF00" }}>

When women rise,

communities thrive.

</p>

<button onClick={() => navigate("/volunteer")}>
    Join Us
</button>

</section>

)

}

export default Hero;