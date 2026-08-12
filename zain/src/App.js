import React, { useState } from 'react';
import StudentCard from './StudentCard.js';
import './App.css';

function App() {
  const [isRed, setIsRed] = useState(false);
  const [isLargeFont, setIsLargeFont] = useState(false);
  const [isPopped, setIsPopped] = useState(false);

  // 2. Event handler functions
  function button_click_alert() {
    console.log("Button clicked!");
  }

  function mouse_over_colour_change() {
    setIsRed(!isRed);
  }

  function mouse_out_font_change() {
    setIsLargeFont(!isLargeFont);
  }

  function on_double_click() {
    setIsPopped(!isPopped);
  }
  function on_key_typed(event) {
    if(event.key === 'Enter') {
      //rotate the card 90 degrees on Enter key press
      setIsPopped(!isPopped);

        document.getElementById('student_card').style.transform = isPopped ? 'rotate(0deg)' : 'rotate(90deg)';  
    }
  }

  return (
    <div className="App">
      <h1>Event examples</h1>
      
      <button onClick={button_click_alert}>Click Me</button>
      
      <p 
        id="mouse_over" 
        onMouseOver={mouse_over_colour_change}
        style={{ color: isRed ? 'red' : 'black' }}
      >
        Hover over me!
      </p>
      
      <p 
        id="mouse_out" 
        onMouseOut={mouse_out_font_change}
        style={{ fontSize: isLargeFont ? '20px' : '16px' }}
      >
        Hover out of me!
      </p>

      <div 
        id="student_card" 
        onDoubleClick={on_double_click}
        style={{ 
          transform: isPopped ? 'scale(1.2)' : 'scale(1)',
          display: 'inline-block' /* Keeps the scale wrapper tight around the card */
        }}
      > 
        <StudentCard  
          name="John Doe"
          age={20}
          major="Computer Science"
          university="University of Example"
          email="john.doe@example.com"
        />  
        <input onChange={on_key_typed} />
      </div> 
    </div>
  );
}

export default App;
