import { useState } from "react";

function About() {
  var[counter,setCounter]=useState(0)
  return (
    <>
     
      <p>This is the About page of the website.</p>
      <h2>count:{counter}</h2>
      <button onClick={()=>setCounter(counter+1)}>Increment</button>
        <button onClick={()=>setCounter(counter-1)}>Decrement</button>
        <button onClick={()=>setCounter(0)}>Reset</button>

    </>
  );
}

export default About;   // <-- important
