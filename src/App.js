import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import MainPage from "./pages/InterviewResult/MainPage";
import InterviewResult from "./pages/InterviewResult/InterviewResult";
import InterviewReport from "./pages/InterviewResult/Check/ResultReportCheck/ResultReportCheck";
import FeedbackReport from "./pages/InterviewResult/Check/IgnitionFeedback/IgnitionFeedbackCheck";
import VideoPlayerPage from "./pages/InterviewResult/Check/VideoPlayCheck/VideoPlayCheck";
import Connection from "./pages/Connection/Connection";  
import Interview from "./pages/Interview/Interview";
import Header from "./components/Header/Header";
import { Check } from "lucide-react";

function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const shouldShowHeader = location.pathname !== '/';

  return (
    <>
      {shouldShowHeader && <Header isLoggedIn={isLoggedIn} toggleLogin={toggleLogin} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report-menu" element={<MainPage />} />
        <Route path="/interview-result" element={<InterviewResult />} />
        <Route path="/interview-result/interview-report" element={<InterviewReport />} />
        <Route path="/interview-result/feedback-report" element={<FeedbackReport />} />
        <Route path="/interview-result/play-video" element={<VideoPlayerPage />} />
        <Route path="/connection" element={<Connection />} />  
        <Route path="/interview" element={<Interview />} />
        <Route path="/check" element={<Check />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;