import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './VideoPlayCheck.module.css';

export default function VideoPlayerPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.videoPageContainer}>
      <div className={styles.videoHeader}>
        <h1>면접 영상 재생하기</h1>
        <button onClick={() => navigate(-1)}>← 메뉴로 돌아가기</button>
      </div>
      
      <div className={styles.videoPlaceholder}>
        <p>면접 영상이 여기에 표시됩니다.</p>
      </div>
    </div>
  );
}