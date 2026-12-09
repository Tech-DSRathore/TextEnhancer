import './App.css';
//import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const themes = {
  light:  { name: 'Light',  bg: '#fbf1f1', text: '#000000', navBg: '#f8f9fa', navText: '#000000', boxBg: '#ffffff', button: '#0d6efd' },
  red:    { name: 'Red',    bg: '#450a0a', text: '#fee2e2', navBg: '#7f1d1d', navText: '#fee2e2', boxBg: '#5c1414', button: '#ef4444' },
  green:  { name: 'Green',  bg: '#052e16', text: '#dcfce7', navBg: '#14532d', navText: '#dcfce7', boxBg: '#0f3d22', button: '#22c55e' },
  blue:   { name: 'Blue',   bg: '#0b2545', text: '#e0f2fe', navBg: '#13315c', navText: '#e0f2fe', boxBg: '#134074', button: '#38bdf8' },
  purple: { name: 'Purple', bg: '#2e1065', text: '#f3e8ff', navBg: '#4c1d95', navText: '#f3e8ff', boxBg: '#3b1580', button: '#c084fc' },
  pink:   { name: 'Pink',   bg: '#fdf2f8', text: '#831843', navBg: '#f9a8d4', navText: '#831843', boxBg: '#ffffff', button: '#db2777' },
  orange: { name: 'Orange', bg: '#fff7ed', text: '#7c2d12', navBg: '#fdba74', navText: '#7c2d12', boxBg: '#ffffff', button: '#ea580c' },
  black:  { name: 'Black',  bg: '#050505', text: '#ffffff', navBg: '#1a1a1a', navText: '#ffffff', boxBg: '#1e1e1e', button: '#6b7280' },
};

function App() {
  const [themeKey, setThemeKey] = useState('light');
  const [alert, setAlert] = useState(null);

  const theme = themes[themeKey];

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 2000);
  };

  const closeAlert = () => setAlert(null);

  const changeTheme = (key) => {
    setThemeKey(key);
    document.body.style.backgroundColor = themes[key].bg;
    document.body.style.color = themes[key].text;
    showAlert(`${themes[key].name} theme applied`, "success");
  };

  return (
    <>
      {/* <Router> */}
      <Navbar
        title="Dhruvrajsingh_minipro"
        theme={theme}
        themes={themes}
        changeTheme={changeTheme}
      />
      <Alert alert={alert} closeAlert={closeAlert} />
      <div className="container my-3">
        {/* <Routes>
          <Route path="/about" element={<About theme={theme} />} />
          <Route
            path="/"
            element={<TextForm heading="Type in the area below" theme={theme} showAlert={showAlert} />}
          />
        </Routes> */}

        <div id="home">
          <TextForm heading="Type in the area below" theme={theme} showAlert={showAlert} />
        </div>
        <div id="about">
          {/* <About theme={theme} /> */}
        </div>
      </div>
      {/* </Router> */}
    </>
  );
}

export default App;