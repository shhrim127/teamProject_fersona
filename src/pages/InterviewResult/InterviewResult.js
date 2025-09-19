import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './MainPage';
import InterviewReport from './Check/ResultReportCheck/ResultReportCheck';
import FeedbackReport from './Check/IgnitionFeedback/IgnitionFeedbackCheck';
import VideoPlayerPage from './Check/VideoPlayCheck/VideoPlayCheck'; // 새로 추가

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/interview-report" element={<InterviewReport />} />
        <Route path="/feedback-report" element={<FeedbackReport />} />
        <Route path="/play-video" element={<VideoPlayerPage />} /> {/* 새로 추가 */}
      </Routes>
    </Router>
  );
}

export default App;