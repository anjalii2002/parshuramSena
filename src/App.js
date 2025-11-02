

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Features from './components/Features'
import Testimonial from "./components/Testimonial";
import Signup from "./components/Signup";
import Events from "./components/Events";
import NavAbout from "./components/NavAbout";
import NavEvents from './components/NavEvents';
// import SignIn from "./components/SignIn"; // New SignIn component
import SignIn from './components/Signin'; // Updated SignIn import
// import AdminPanel from "./components/AdminPanel"; // New AdminPanel component
import Admin from '../src/Admin/Admin'
import ProtectedRoute from "./components/ProtectedRoute"; // New ProtectedRoute component
import { AuthProvider } from "./components/AuthContext"; // New AuthContext
import UserTable from "./Admin/pages/UserTable"; // New UserTable component
import './App.css';



function App() {
  const [language, setLanguage] = useState("hindi");

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          {/* Navbar show only if NOT on /admin/users route */}
          {window.location.pathname !== "/admin/users" && (
            <Navbar language={language} setLanguage={setLanguage} />
          )}

          <Routes>
            {/* Homepage */}

            <Route
              path="/"
              element={
                <>
                  <Carousel language={language} />
                  {/* <Hero  language={language}/> */}
                  <Testimonial language={language} />
                  {/* <Events /> */}
                  <About language={language} />
                                    <Features language={language} />  

                  {/* <Services language={language} /> */}
                  <Footer language={language} />
                </>
              }
            />
            {/* Signup page */}
            <Route path="/signup" element={<Signup language={language} />} />
            {/* SignIn page */}
            <Route path="/signin" element={<SignIn language={language} />} />
            <Route path="/navevents" element={<NavEvents language={language} />} />

            {/* Admin Panel (Protected) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  {/* <AdminPanel language={language} /> */}
                                    <Admin />

                </ProtectedRoute>
              }
            />
                <Route path="/admin/users" element={<UserTable />} />
            <Route path="/navabout" element={<NavAbout language={language} />} />

          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}


export default App;