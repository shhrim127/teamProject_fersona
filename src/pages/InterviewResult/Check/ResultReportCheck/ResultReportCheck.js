import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './ResultReportCheck.module.css';

export default function InterviewReport() {
  const [activeTab, setActiveTab] = useState('analysis1');
  const navigate = useNavigate();

  const pieData = [
    { name: '범례 1', value: 40, color: '#4A90E2' },
    { name: '범례 2', value: 30, color: '#7ED321' },
    { name: '범례 3', value: 20, color: '#F5A623' },
    { name: '범례 4', value: 10, color: '#D0021B' }
  ];

  const tableData = [
    { year: '2016', q1: '208,508', q2: '195,121', q3: '192,134', q4: '189,245' },
    { year: '2017', q1: '195,134', q2: '187,234', q3: '179,456', q4: '172,123' },
    { year: '2018', q1: '164,789', q2: '158,234', q3: '151,456', q4: '145,789' },
    { year: '2019', q1: '138,456', q2: '132,789', q3: '127,234', q4: '121,567' }
  ];

  const barData = [
    { name: 'JAN', value: 85 },
    { name: 'FEB', value: 75 },
    { name: 'MAR', value: 90 },
    { name: 'APR', value: 65 },
    { name: 'MAY', value: 80 },
    { name: 'JUN', value: 95 }
  ];

  const renderTabContent = () => {
    switch(activeTab) {
      case 'analysis1':
        return (
          <div className={styles.contentLayout}>
            <div className={styles.leftSection}>
              <div className={styles.chartPlaceholder}>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={150}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className={styles.rightSection}>
              <div className={styles.legendList}>
                {pieData.map((entry, index) => (
                  <div key={index} className={styles.legendRow}>
                    <div 
                      className={styles.legendCircle} 
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className={styles.legendText}>{entry.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'analysis2':
        return (
          <div className={styles.contentLayout}>
            <div className={styles.fullWidthContent}>
              <div className={styles.tableContainer}>
                <table className={styles.analysisTable}>
                  <thead>
                    <tr>
                      <th>항목</th>
                      <th>2016</th>
                      <th>2017</th>
                      <th>2018</th>
                      <th>2019</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, index) => (
                      <tr key={index}>
                        <td>{row.year}</td>
                        <td>{row.q1}</td>
                        <td>{row.q2}</td>
                        <td>{row.q3}</td>
                        <td>{row.q4}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
        
      case 'content':
        return (
          <div className={styles.contentLayout}>
            <div className={styles.fullWidthContent}>
              <div className={styles.chartContainer}>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#4A90E2" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className={styles.reportContainer}>
      <div className={styles.headerSection}>
      <div className={styles.reportMainButton}>
        <span>📊</span>
        면접 결과 리포트 확인하기
      </div>
    </div>

      <div className={styles.backSection}>
        <button
        className={styles.backButton}
        onClick={() => navigate("/report-menu")}
        >← 메뉴로 돌아가기
      </button>
</div>

      <div className={styles.tabSection}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'analysis1' ? styles.active : ''}`}
          onClick={() => setActiveTab('analysis1')}
        >
          원인분석 1
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'analysis2' ? styles.active : ''}`}
          onClick={() => setActiveTab('analysis2')}
        >
          원인분석 2
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'content' ? styles.active : ''}`}
          onClick={() => setActiveTab('content')}
        >
          분석 내용
        </button>
      </div>

      <div className={styles.mainContentArea}>
        {renderTabContent()}
      </div>
    </div>
  );
}