import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportPage() {
  const [activeTab, setActiveTab] = useState('analysis1');
  const navigate = useNavigate();

  // --- 데이터: 스크린샷 기반으로 정확하게 수정 ---
  const pieData = [
    { name: '메인 타이틀 01', value: 55, color: '#2C5E9E' },
    { name: '메인 타이틀 02', value: 25, color: '#84A7D3' },
    { name: '메인 타이틀 03', value: 20, color: '#BCCEE2' },
  ];

  const tableData = [
    { item: '원인 타이틀 01', y2016: '내용 입력', y2017: '내용 입력', y2018: '내용 입력', y2019: '내용 입력' },
    { item: '원인 타이틀 02', y2016: '내용 입력', y2017: '내용 입력', y2018: '내용 입력', y2019: '내용 입력' },
    { item: '원인 타이틀 03', y2016: '내용 입력', y2017: '내용 입력', y2018: '내용 입력', y2019: '내용 입력' },
    { item: '원인 타이틀 04', y2016: '내용 입력', y2017: '내용 입력', y2018: '내용 입력', y2019: '내용 입력' },
    { item: '원인 타이틀 05', y2016: '내용 입력', y2017: '내용 입력', y2018: '내용 입력', y2019: '내용 입력' },
    { item: '총계', y2016: '결과 입력', y2017: '결과 입력', y2018: '결과 입력', y2019: '결과 입력' },
  ];

  const barData = [
    { name: '1월', value: 85 }, { name: '2월', value: 75 },
    { name: '3월', value: 90 }, { name: '4월', value: 65 },
    { name: '5월', value: 80 }, { name: '준', value: 95 }, // '준'은 스크린샷 오타로 보이나 그대로 반영
    { name: '7월', value: 70 }, { name: '8월', value: 105 },
  ];

  const renderTabContent = () => {
    switch(activeTab) {
      case 'analysis1':
        return (
          <div className="report-slide-container">
            <header className="report-header">
              <p className="report-year">- 2020</p>
              <h1 className="report-title">원인 분석 01</h1>
            </header>
            <div className="content-layout-split">
              <div className="left-section">
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={90} outerRadius={140} dataKey="value" paddingAngle={3}>
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="right-section">
                {pieData.map((entry, index) => (
                  <div key={index} className="legend-item">
                    <h3>{entry.name}</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'analysis2':
        return (
          <div className="report-slide-container">
             <header className="report-header">
              <p className="report-year">- 2020</p>
              <h1 className="report-title">원인 분석 02</h1>
            </header>
            <div className="full-width-content">
              <table className="analysis-table">
                <thead>
                  <tr>
                    <th>항목</th><th>2016</th><th>2017</th><th>2018</th><th>2019</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => (
                    <tr key={index} className={row.item === '총계' ? 'total-row' : ''}>
                      <td>{row.item}</td><td>{row.y2016}</td><td>{row.y2017}</td><td>{row.y2018}</td><td>{row.y2019}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'content':
        return (
            <div className="report-slide-container-dark">
                <header className="report-header-dark">
                    <p className="report-year">- 2020</p>
                    <h1 className="report-title">분석 내용 01</h1>
                </header>
                <div className="chart-wrapper">
                     <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEAEA" />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#666', fontSize: 14 }} />
                            <YAxis domain={[0, 120]} ticks={[0, 30, 60, 90, 120]} tickLine={false} axisLine={false} tick={{ fill: '#666', fontSize: 14 }}/>
                            <Tooltip cursor={{fill: 'rgba(240, 240, 240, 0.5)'}}/>
                            <Bar dataKey="value" fill="#2C5E9E" barSize={30} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="chart-description">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <div className="report-page-nav">
        <button className="back-button" onClick={() => navigate(-1)}>← 돌아가기</button>
        <div className="tab-section">
          <button className={`tab-btn ${activeTab === 'analysis1' ? 'active' : ''}`} onClick={() => setActiveTab('analysis1')}>원인분석 1</button>
          <button className={`tab-btn ${activeTab === 'analysis2' ? 'active' : ''}`} onClick={() => setActiveTab('analysis2')}>원인분석 2</button>
          <button className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`} onClick={() => setActiveTab('content')}>분석 내용</button>
        </div>
      </div>
      <div className="main-content-area">
        {renderTabContent()}
      </div>
    </div>
  );
}