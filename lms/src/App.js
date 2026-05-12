import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import UserNavbar from "./components/UserNavbar";
import Footer from "./components/Footer";
import LearnCourse from "./pages/LearnCourse";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ExploreCourses from "./pages/ExploreCourses";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CourseDetails from "./pages/CourseDetails";
import ViewProgram from "./pages/ViewProgram";
import Section from "./components/Section";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  return (
    <Router>
      {isLoggedIn ? (
        <UserNavbar setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <Navbar />
      )}



      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<ExploreCourses />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/course/:courseName" element={<CourseDetails />} />
<Route path="/program/:courseName" element={<ViewProgram />} />
<Route path="/learn/:courseName" element={<LearnCourse />} />

      </Routes>
<Section/>
      <Footer />
    </Router>
  );
}

export default App;
