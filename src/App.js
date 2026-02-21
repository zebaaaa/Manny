import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './index.css';
import { Intro, Home, Second, Third } from './Components';


function App() {
  const [categories, setCategories] = useState([]);
  const [salary, setSalary] = useState('');

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route 
            path="/Home" 
            element={
              <Home 
                categories={categories} 
                setCategories={setCategories} 
                salary={salary} 
                setSalary={setSalary} 
              />
            } 
          />
          <Route 
            path="/second" 
            element={
              <Second 
                categories={categories}  
                salary={salary} 
              />
            } 
          />
          <Route path="/charts" element={<Third />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
