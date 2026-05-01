import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");

  function checkCategory() {
    if (name.trim() === "" || age === "") {
      setMessage("Please enter both name and age");
      return;
    }
    const ageNumber = Number(age);
    if (ageNumber < 0) {
      setMessage("Age can't be negative.");
      return;
    }
    let category = "";

    if (ageNumber <= 12) {
      category = "kid";
    } else if (ageNumber <= 19) {
      category = "teen";
    } else if (ageNumber <= 59) {
      category = "Adult";
    } else {
      category = "Old";
    }
    setMessage(
      `Hello ${name}! Your age is ${ageNumber}, so you are ${category}.`,
    );
  }

  return (
    <main className="card">
      <h1>React Age Checker</h1>
      <p>
        Enter your name and age. The Page will tell whether the person is a
        kid,teen, adult or old{" "}
      </p>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        placeholder="Enter your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="age">Age</label>
      <input
        id="age"
        type="number"
        placeholder="Enter Your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button onClick={checkCategory}>Check Category</button>
      {message && <div className="result">{message}</div>}
    </main>
  );
}

export default App;
