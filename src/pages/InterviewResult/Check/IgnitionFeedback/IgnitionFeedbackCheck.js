import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './IgnitionFeedbackCheck.module.css';

export default function FeedbackReport() {
  const navigate = useNavigate();

  return (
    <div className={styles.reportContainer}>
      <div className={styles.reportNav}>
        <div className={styles.topLeftNav}>
          <button className={styles.reportBackButton} onClick={() => navigate(-1)}>← 메뉴로 돌아가기</button>
        </div>
        
        <div className={styles.centerControls}>
          <div className={styles.reportMainButton}>
            <span>🔊</span>
            발화 속도 피드백 확인하기
          </div>
        </div>

        <div className={styles.navPlaceholder}></div>
      </div>

      <main className={styles.contentBgGray}>
        <div className={styles.contentBgWhite}>
          <div className={styles.contentBgBlue}>
            <div className={styles.feedbackContentArea}>
              피드백 내용이 여기에 표시됩니다.
            </div>
            <div className={styles.feedbackLabel}>
              피드백내용
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}