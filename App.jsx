import React from 'react';
import Navbar from './Componet/Navbar/Navbar';
import Hero from './Componet/Hero/Hero';
import About from './Componet/About/About';
import Service from './Componet/Services/Service';
import MyWork from './Componet/mywork/mywork';
import Connect from './Componet/Connect/Connect';
const App = () => {
  return (
      <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Service/>
      <MyWork/>
      <Connect/>
     
      </div>
     
    
  );
};

export default App;
