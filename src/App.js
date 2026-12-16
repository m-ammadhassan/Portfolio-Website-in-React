import React from 'react';
import About from './components/About';
import Home from './components/Home';
import NavigationBar from './components/NavigationBar';
import Skills from './components/Skills';
// import Work from './components/Work';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Journey from './components/Journey';

function App()
{
  return(
    <>
      <NavigationBar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Journey />
      {/* <Services /> */}
      <Contact />
    </>
  );
}

export default App;
