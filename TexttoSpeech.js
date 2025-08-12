import React, { useState } from 'react'

function TexttoSpeech () {
  const [text, setText] = useState("");

  const speak = () => {
    if (text.trim() === "") {
      alert('Please enter some text to speak.');
      return;
    }

const utterance = new 
SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN'; // Set language to Hindi
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div style={{ textAlign: 'center',
     marginTop: '50px' }}>
      <h1>Text To Speech AI {}</h1> 
      <textarea
        rows="4"
        cols="50" 
        placeholder='Enter text here...'
        value={text}
        onChange={(e) => 
        setText(e.target.value)}
        />
      <br />
      <button onClick={speak}
       style={{ marginTop: '10px' }}>
        Speak
      </button>
    </div>
  )
}
export default TexttoSpeech