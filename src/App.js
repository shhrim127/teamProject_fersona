import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import MainPage from "./pages/InterviewResult/MainPage";  // ReportMenu 대신 MainPage 사용
import InterviewResult from "./pages/InterviewResult/InterviewResult";
import InterviewReport from "./pages/InterviewResult/Check/ResultReportCheck/ResultReportCheck";
import FeedbackReport from "./pages/InterviewResult/Check/IgnitionFeedback/IgnitionFeedbackCheck";
import VideoPlayerPage from "./pages/InterviewResult/Check/VideoPlayCheck/VideoPlayCheck";
import Header from "./components/Header/Header";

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
        <Route path="/report-menu" element={<MainPage />} />  {/* MainPage 사용 */}
        <Route path="/interview-result" element={<InterviewResult />} />
        <Route path="/interview-result/interview-report" element={<InterviewReport />} />
        <Route path="/interview-result/feedback-report" element={<FeedbackReport />} />
        <Route path="/interview-result/play-video" element={<VideoPlayerPage />} />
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