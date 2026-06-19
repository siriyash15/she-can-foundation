import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Navbar(){

const navigate=useNavigate();

const logout=()=>{

signOut(auth);

navigate("/login");

}

return(

<nav>

<h2>She Can Foundation</h2>

<div>

<button onClick={()=>navigate("/home")}>
Home
</button>

<button onClick={()=>navigate("/volunteer")}>
Volunteer
</button>

<button onClick={logout}>
Logout
</button>

</div>

</nav>

)

}

export default Navbar;