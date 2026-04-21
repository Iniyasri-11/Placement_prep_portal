import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// Home Component
const Home = () => {
  return <h2 className="text-xl font-bold">Welcome to Home Page</h2>;
};
// About Component
const About = () => <h2 className="text-xl font-bold">About Us</h2>;
// Contact Component
const Contact = () => <h2 className="text-xl font-bold">Contact Us</h2>;
// Header Component
const Header = () => ( 
  <nav style={{ backgroundColor: "blue", padding: "10px" }}>
    <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
      <li>
        <Link to="/" style={{ color: "white" }}>Home</Link>
      </li>
      <li>
        <Link to="/about" style={{ color: "white" }}>About</Link>
      </li>
      <li>
        <Link to="/contact" style={{ color: "white" }}>Contact</Link>
      </li>
    </ul>
  </nav>
);
// App Component
const App = () => {
  return (
    <Router>
      <Header />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};
export default App;
