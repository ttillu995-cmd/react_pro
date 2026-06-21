import React, { useState } from 'react';
export default function TextForm(props) {

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("upper case", "success");
  }

  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("lower case", "success");
  }

  const handlereverseClick = () => {
    let newText = text.split(" ").reverse().join(" ");
    setText(newText);
    props.showAlert("reverse case", "success");
  }

  const [text, setText] = useState('Enter text here');

  const words = text.trim().split(/\s+/).filter(word => word.length !== 0).length;

  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === 'dark' ? 'white' : 'black' }}
      >
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            rows="8"
            style={{
              backgroundColor: props.mode === 'dark' ? 'white' : 'grey'
            }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
        </div>

        <button className="btn btn-primary mx-3" onClick={handleUpClick}>
          Uppercase button
        </button>

        <button className="btn btn-primary mx-3" onClick={handleLowClick}>
          Lowercase button
        </button>

        <button className="btn btn-primary mx-3" onClick={handlereverseClick}>
          Reverse text
        </button>
      </div>

      <div
        className="container my-3"
        style={{ color: props.mode === 'dark' ? 'white' : 'black' }}
      >
        <h2>Your text summary</h2>

        <p>{words} words and {text.length} characters</p>

        <p>{(0.008 * words).toFixed(2)} Minutes read</p>

        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  );
}