
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import "./App.css";
import About  from "./components/About";
import Skill from "./components/Skill"; 
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About/>
      <Skill/>
      <Projects/>
      <Education/>
      <Experience/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
