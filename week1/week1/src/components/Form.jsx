import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  return (
    <div className="card">
      <h2>Contact Form</h2>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}</p>
    </div>
  );
}

export default Form;