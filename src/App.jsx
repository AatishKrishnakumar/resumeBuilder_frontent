import { Route, Routes } from "react-router-dom";
import "./App.css";
import ResumeGenerator from "./pages/ResumeGenerator";
import MainPage from "./pages/MainPage";
import AllDownloads from "./pages/AllDownloads";
import AllResumes from "./pages/AllResumes";
import Homeone from "./pages/Homeone";
import SingleResume from "./pages/SingleResume";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify/unstyled";
import { Slide } from "react-toastify";
import { useState } from "react";

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Homeone />} />
        <Route path="/generate" element={<ResumeGenerator />} />
        <Route path="/form" element={<MainPage />} />
        <Route path="/downloads" element={<AllDownloads />} />
        <Route path="/resumes" element={<AllResumes />} />
        {/* singleresume path is different  */}
        <Route path=":id/resume" element={<SingleResume />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Slide}
      />
    </>
  );
}

export default App;
