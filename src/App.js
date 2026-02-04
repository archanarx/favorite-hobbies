import React from "react";
import "./App.css";

function App() {
  // Personal Information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Hobbies array
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Heading background color
  const headingColor = "lightblue";

  // Hobbies using for loop
  const hobbiesForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesForLoop.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  // Button click function
  const showEnthusiasm = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    document.getElementById("heading").style.backgroundColor =
      headingColor;
  };

  return (
    <div className="container mt-5 text-center">
      <h1 id="heading" className="p-2 mb-4">
        My Personal Information
      </h1>

      {/* Bootstrap Card */}
      <div className="card mx-auto mb-4" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">
            Student: {isStudent.toString()}
          </p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <h4>Hobbies (for loop)</h4>
      <ul className="list-style">
        {hobbiesForLoop}
      </ul>

      {/* Hobbies using map */}
      <h4>Hobbies (map)</h4>
      <ul className="list-style">
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      {/* Button */}
      <button
        className="btn btn-primary mt-3"
        onClick={showEnthusiasm}
      >
        Show Enthusiasm
      </button>

      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>
    </div>
  );
}

export default App;
