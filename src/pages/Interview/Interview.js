import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Interview.module.css";

export default function Interview() {
  const navigate = useNavigate();

  const [step, setStep] = useState("idle"); // idle | recording | paused | ended
  const [sec, setSec] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const mediaRef = useRef({ stream: null, recorder: null, chunks: [] });

  const isRecording = step === "recording";

  useEffect(() => {
    clearInterval(timerRef.current);
    if (step === "recording") {
      timerRef.current = setInterval(() => setSec((s) => s + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [step]);

  const toHHMMSS = (s) => new Date(s * 1000).toISOString().substring(11, 19);

  const ensureStream = async () => {
    if (!mediaRef.current.stream) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        mediaRef.current.stream = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Error accessing media devices.", err);
      }
    }
  };

  const startNewRecording = async () => {
    setSec(0);
    await ensureStream();
    if (!mediaRef.current.stream) return;

    const rec = new MediaRecorder(mediaRef.current.stream);
    mediaRef.current.recorder = rec;
    mediaRef.current.chunks = [];
    rec.ondataavailable = (e) => e.data && mediaRef.current.chunks.push(e.data);
    rec.start(1000);
    setStep("recording");
  };

  const handleStartClick = async () => {
    if (step === "paused") {
      setShowDecisionModal(true);
      return;
    }
    await startNewRecording();
  };

  const handlePauseClick = () => {
    if (step === "recording") {
      mediaRef.current.recorder?.pause?.();
      setStep("paused");
    }
  };

  const handleStopClick = () => {
    if (step === "recording" || step === "paused") {
      mediaRef.current.recorder?.stop?.();
      setStep("ended");
    }
  };

  const saveChunksAsFile = () => {
    const { chunks } = mediaRef.current;
    if (!chunks?.length) return;
    const blob = new Blob(chunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "recording.webm";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveThenNew = () => {
    if (!isLoggedIn) {
      setShowDecisionModal(false);
      setShowLoginPrompt(true);
      return;
    }
    saveChunksAsFile();
    setShowDecisionModal(false);
    startNewRecording();
  };

  const handleRestartFromScratch = async () => {
    mediaRef.current.recorder = null;
    mediaRef.current.chunks = [];
    setShowDecisionModal(false);
    await startNewRecording();
  };

  const handleContinueAnon = () => {
    if (mediaRef.current.recorder && step === "paused") {
      mediaRef.current.recorder.resume();
      setStep("recording");
    }
    setShowDecisionModal(false);
  };

  const doLoginDemo = () => {
    setIsLoggedIn(true);
    setShowLoginPrompt(false);
  };

  useEffect(() => {
    if (step !== "ended") return;
    const { stream } = mediaRef.current;
    stream?.getTracks()?.forEach((t) => t.stop());
    mediaRef.current.stream = null;
  }, [step]);

  return (
    <div className={styles.page}>
      <div className={styles.panel}>
        {/* 상단바 */}
        <div className={styles.topbar}>
          <div className={styles.chip}>
            <span className={styles.chipDot}></span>
            Persona check
          </div>
          <div className={`${styles.timer} ${isRecording ? styles.onair : ""}`}>
            {toHHMMSS(sec)}
          </div>
        </div>

        {/* 중앙 비디오 */}
        <div className={styles.center}>
          <video
            className={styles.videoBox}
            ref={videoRef}
            autoPlay
            muted
            playsInline
          />

          {/* 종료 후 비디오 위 버튼 */}
          {step === "ended" && (
            <button
              className={styles.reportBtn}
              onClick={() => navigate("/interview-result/interview-report")}
            >
              리포트 확인하기
            </button>
          )}
        </div>

        {/* 녹화 버튼 */}
        <div className={styles.btnRow}>
          <button
            className={`${styles.btn} ${styles.btnPrimary} ${styles.sizeLg}`}
            onClick={handleStartClick}
            disabled={isRecording}
          >
            녹화 시작하기
          </button>
          <button
            className={`${styles.btn} ${styles.btnGhost} ${styles.sizeLg}`}
            onClick={handlePauseClick}
            disabled={!isRecording}
          >
            일시 정지
          </button>
          <button
            className={`${styles.btn} ${styles.btnDanger} ${styles.sizeLg}`}
            onClick={handleStopClick}
            disabled={step === "idle" || step === "ended"}
          >
            녹화 종료하기
          </button>
        </div>
      </div>

      {/* 모달 */}
      {showDecisionModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modal}>
            <button
              className={styles.modalX}
              onClick={() => setShowDecisionModal(false)}
            >
              ×
            </button>
            <div className={styles.modalBody}>
              <div className={styles.modalTitle}>현재 녹화 진행 중 입니다.</div>
              <div className={`${styles.modalActions} ${styles.column}`}>
                <button
                  className={`${styles.btn} ${styles.btnPrimary} ${styles.modalBtn}`}
                  onClick={handleSaveThenNew}
                >
                  로그인하고 기록 저장 하기
                </button>
                <button
                  className={`${styles.btn} ${styles.btnPrimary} ${styles.modalBtn}`}
                  onClick={handleRestartFromScratch}
                >
                  처음부터 다시 녹화
                </button>
                <button
                  className={`${styles.btn} ${styles.btnPrimary} ${styles.modalBtn}`}
                  onClick={handleContinueAnon}
                >
                  비회원으로 이어서 녹화
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showLoginPrompt && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modal}>
            <button
              className={styles.modalX}
              onClick={() => setShowLoginPrompt(false)}
            >
              ×
            </button>
            <div className={styles.modalBody}>
              <div className={styles.modalTitle}>로그인이 필요합니다</div>
              <p className={styles.modalDesc}>
                저장 기능은 로그인 후 이용할 수 있습니다.
              </p>
              <div className={styles.modalActions}>
                <button
                  className={`${styles.btn} ${styles.btnGhost}`}
                  onClick={() => setShowLoginPrompt(false)}
                >
                  닫기
                </button>
                <button
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  onClick={doLoginDemo}
                >
                  (데모) 로그인하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
