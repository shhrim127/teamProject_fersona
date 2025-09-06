import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ReportMenu.module.css";
import { FaPlayCircle, FaChartBar, FaVolumeUp, FaSyncAlt } from "react-icons/fa";

export default function ReportMenu() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <ul className={styles.menuList}>
        <li className={styles.menuItem}>
          <button className={styles.menuButton}>
            <FaPlayCircle className={styles.icon} />
            <span className={styles.buttonText}>면접 영상 재생하기</span>
          </button>
        </li>
        <li className={styles.menuItem}>
          <button className={styles.menuButton}>
            <FaChartBar className={styles.icon} />
            <span className={styles.buttonText}>면접 결과 리포트 확인하기</span>
          </button>
        </li>
        <li className={styles.menuItem}>
          <button className={styles.menuButton}>
            <FaVolumeUp className={styles.icon} />
            <span className={styles.buttonText}>발화 속도 피드백 확인하기</span>
          </button>
        </li>
        <li className={styles.menuItem}>
          <button className={styles.menuButton}>
            <FaSyncAlt className={styles.icon} />
            <span className={styles.buttonText}>면접 다시하기</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
