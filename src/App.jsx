import React from 'react';
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';

import Home from './pages/Home.jsx';
import Employees from './pages/Employees.jsx';
import Contact from './pages/Contact.jsx';
import Image from './assets/emi.jpg'; 

const App =() =>{
  return(
    <Router>
      <div className="min-h-screen" style={{backgroundImage: `url(${Image})`, backgroundSize: 'cover'}}>
      <nav className=' p-4 text-black flex justify-center gap-10'>
        <Link to="/" className='hover:text-blue-600 font-serif font-semibold text-3xl'>Home</Link>
        <Link to="/employees" className='hover:text-blue-600 font-serif font-semibold text-3xl'>Employees</Link>
        <Link to="/contact" className='hover:text-blue-600 font-serif font-semibold text-3xl'>Contact</Link>
      </nav>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/employees" element={<Employees />} />
  <Route path="/contact" element={<Contact />} />
</Routes></div>
    </Router>
  );
};
export default App;