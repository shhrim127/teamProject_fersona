import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import ReportMenu from "./pages/ReportMenu/ReportMenu";
import Header from "./components/Header/Header";
import './App.css';

// Header를 조건부로 렌더링하는 Wrapper 컴포넌트
function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  // 홈 화면(/)에서는 헤더를 렌더링하지 않음
  const shouldShowHeader = location.pathname !== '/';

  return (
    <>
      {shouldShowHeader && <Header isLoggedIn={isLoggedIn} toggleLogin={toggleLogin} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report-menu" element={<ReportMenu />} />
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
