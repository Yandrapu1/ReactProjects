import { useState } from "react";

function Contact() {
  var[userName,setUsername]=useState(" ")
  return (
    <div>
     
      <p>This is the About page of the website.</p>
      <input type="text" onChange={(e)=>setUsername(e.target.value)}value={userName}/>
      <p>entered data:{userName}</p>
    </div>
  );
}

export default Contact;   // <-- important
