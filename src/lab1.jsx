import React, { useState } from "react";

function Lab1() {
  // Step 1: Create state variable
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      {/* Step 2: Display text dynamically */}
      <h1>{text ? text : "Type something below 👇"}</h1>

      {/* Step 3: Input field */}
      <input
        type="text"
        placeholder="Enter text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />

    </div>
  );
}

export default Lab1;
