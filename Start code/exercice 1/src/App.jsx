import React, { useEffect, useState } from "react";
import { use } from "react";

export default function App() {
  const getScoreBarStyle = () => {
    // 1- Compute width
    let scoreWidth = `${score*10}%`;
    // 2- Compute color (optional)
    let scoreColor = `#f3bc47`;

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  const [score , setscore] = useState(0);

  const scoreChange= (num) =>{
    setscore(Number(num.target.value)) 
  }
  
  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>
        
        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" onChange={scoreChange} value={score}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
