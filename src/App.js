
import { useState } from "react";
function App() {
  const[text,setText]=useState("");
  return (
    <div style={{textAlign:"center",merginTop:"50px"}}>
      <input
      type="text"
      placeholder="Type something"
      value={text}
      onChange={(e)=>setText(e.target.value)}
      />
      <h1>{text}</h1>
    </div>
  )
}
export default App;
