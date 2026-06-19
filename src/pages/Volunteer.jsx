import { useState } from "react";

function Volunteer(){

const [submitted,setSubmitted]=useState(false);

const submit=()=>{

setSubmitted(true);

}

return(

<div className="volunteer" style={{textAlign:"center"}}>

<h1>

Volunteer Registration

</h1>

<input placeholder="Full Name"/>

<br/><br/>

<input placeholder="Email"/>

<br/><br/>

<input placeholder="Phone"/>

<br/><br/>

<textarea
placeholder="Why do you want to volunteer?"
>

</textarea>

<br/><br/>

<button onClick={submit}>

Submit

</button>

{submitted &&

<h2>

🎉 Thank you for joining us!

</h2>

}

</div>

)

}

export default Volunteer;