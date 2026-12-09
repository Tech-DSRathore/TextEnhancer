import React, {useState} from 'react'



export default function TextForm(props) {
    const handleUpClick = () => {
        //console.log("Uppercase was clicked" + text );
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to Uppercase!", "success");
    }

    const btnStyle = { backgroundColor: props.theme.button, color: '#fff', border: 'none' };

        const handleLowClick = () => {
        //console.log("Lowercase was clicked" + text );
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to Lowercase!", "success");
    }

    const handleSampleClick = () => {
      //console.log("Lowercase was clicked" + text );
      let newText = "Mother Nature is trying to tell us something.  As the heat literally rises in so many ways, people have gathered in Poland for the United Nation’s latest Climate Summit, known as the COP24. As human behavior and choices destabilize the Earth’s climate and biosphere, policymakers will need to do more. The shared nature of the threat also shows the need for closer and more comprehensive international cooperation to preserve the habitat in which human life has thrived."
      setText(newText);
    }

//     const handleCopy = () => {
//     navigator.clipboard.writeText(text);
//       props.showAlert("Copied to clipboard!", "success");
// };

    const handleClearClick = () => {
      //console.log("Lowercase was clicked" + text );
        let newText = '';
        setText(newText);
        props.showAlert("Text cleared!", "success");
    }

        const handleOnChange = (event) => {
        //console.log("On change");
        setText(event.target.value);
    }

    const [text, setText] = useState('');
      let readingTime = 0.008 * text.split(" ").length;
return (
  <>
    <div className="container" style={{ color: props.theme.text }}>
      <h1 style={{ color: props.theme.text }}>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          rows="15"
          style={{
            backgroundColor: props.theme.boxBg,
            color: props.theme.text,
          }}
        ></textarea>
      </div>
      <button className="btn mx-1" style={btnStyle} onClick={handleUpClick}>Convert to Uppercase</button>
      <button className="btn mx-1" style={btnStyle} onClick={handleLowClick}>Convert to Lowercase</button>
      <button className="btn mx-1" style={btnStyle} onClick={handleClearClick}>Clear Text</button>
      <button className="btn mx-1" style={btnStyle} onClick={handleSampleClick}>Sample Text</button>
    </div>

    <div className="container my-5" style={{ color: props.theme.text }}>
      <h2 style={{ color: props.theme.text }}>Your Text Summary</h2>
      <p>{text.length} characters and {text.split(" ").length} words</p>
      <p>{readingTime} minutes to read</p>
      <h2 style={{ color: props.theme.text }}>Preview</h2>
      <p>{text.length > 0 ? text : "Preview will appear here"}</p>
    </div>
  </>
);
}
