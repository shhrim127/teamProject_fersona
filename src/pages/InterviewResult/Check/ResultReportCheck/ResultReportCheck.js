import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ResultReportCheck.module.css';

export default function InterviewReport() {
  const [activeTab, setActiveTab] = useState('analysis1');
  const navigate = useNavigate();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'analysis1': 
        return <div>원인분석 1의 내용이 여기에 표시됩니다. (예: 파이차트)</div>;
      case 'analysis2': 
        return <div>원인분석 2의 내용이 여기에 표시됩니다. (예: 테이블)</div>;
      case 'content': 
        return <div>분석 내용이 여기에 표시됩니다. (예: 막대그래프)</div>;
      default: 
        return null;
    }
  };

  return (
    <div className={styles.reportContainer}>
      <div className={styles.reportNav}>
        <div className={styles.topLeftNav}>
          <button className={styles.reportBackButton} onClick={() => navigate(-1)}>← 돌아가기</button>
        </div>
        
        <div className={styles.centerControls}>
          <div className={styles.reportMainButton}>
            <span>📊</span>
            면접 결과 리포트 확인하기
          </div>
          <div className={styles.reportTabs}>
            <button 
              className={`${styles.reportTabBtn} ${activeTab === 'analysis1' ? styles.active : ''}`} 
              onClick={() => setActiveTab('analysis1')}
            >
              원인분석 1
            </button>
            <button 
              className={`${styles.reportTabBtn} ${activeTab === 'analysis2' ? styles.active : ''}`} 
              onClick={() => setActiveTab('analysis2')}
            >
              원인분석 2
            </button>
            <button 
              className={`${styles.reportTabBtn} ${activeTab === 'content' ? styles.active : ''}`} 
              onClick={() => setActiveTab('content')}
            >
              분석 내용
            </button>
          </div>
        </div>

        <div className={styles.navPlaceholder}></div>
      </div>

      <main className={styles.contentBgGray}>
        <div className={styles.contentBgWhite}>
          <div className={styles.contentBgBlue}>
            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
}