import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import './App.css';
import React, { useState } from 'react';
import Alert from './components/Alert';
import About from './components/About';
import {BrowserRouter as Router,
  Switch,
  Route
}from "react-router-dom";

function App() {
  const[mode, setMode] = useState('dark');
  const[alert,setAlert] = useState(null)
  const showAlert=(message,type)=>{
    setAlert({
      msg : message,
      type : type
  })
  setTimeout(()=>{
    showAlert(null);
  },3000)
  }
  const toggleMode = () => {
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = 'grey';
      showAlert("Dark mode","sucess");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode","sucess");
    }
  };

  return (
    <>
    <Router>
      <Navbar Title="TextUtils" AboutText="About Us" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert}/>
      <div className="container my-3">
        <Switch>
          <Route exact path="/about">
          <About/>
          </Route>
         <Route exact path="/"> 
        <TextForm  showAlert={showAlert} heading="Enter the text to analyze"/>
        </Route>
        </Switch>
      </div>
      </Router>
    </>
  );
}

export default App;
