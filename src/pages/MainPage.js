import React from 'react';
import './MainPage.css'; // 스타일 파일은 별도로 생성하거나 추가할 수 있습니다.

const MainPage = () => {
  // 예시 데이터 (나중에 상태 관리로 대체될 예정입니다)
  const ddayGoal = {
    title: "파이어족 달성",
    targetDate: new Date("2028-12-31"),
    daysLeft: 730, // 예시 값
  };

  const dailyRoutine = [
    { time: "07:00", activity: "기상 및 운동" },
    { time: "09:00", activity: "업무 시작" },
    { time: "18:00", activity: "퇴근 및 저녁 식사" },
    { time: "20:00", activity: "자기계발/학습" },
    { time: "23:00", activity: "취침" },
  ];

  return (
    <div className="main-page-container">
      <header className="main-header">
        <h1>✨ 꿈꾸는 어른이가 되자! ✨</h1>
        <p>당신의 목표를 향한 여정을 함께합니다.</p>
      </header>

      <main className="main-content">
        {/* 1. 주요 D-Day 목표 섹션 */}
        <section className="dday-goal-section">
          <h2>🎯 주요 목표 아젠다</h2>
          <div className="dday-card">
            <h3>{ddayGoal.title}</h3>
            <p>남은 기간: <strong>{ddayGoal.daysLeft}일</strong></p>
            <p>목표일: {ddayGoal.targetDate.toLocaleDateString()}</p>
            <button>상세 목표 설정</button>
          </div>
          {/* 여기에 다른 목표 (시험, 결혼 등)가 추가될 수 있습니다. */}
        </section>

        {/* 2. 하루 루틴 설정 섹션 */}
        <section className="routine-section">
          <h2>🗓️ 오늘의 루틴</h2>
          <div className="routine-list">
            {dailyRoutine.map((item, index) => (
              <div key={index} className="routine-item">
                <span className="routine-time">{item.time}</span>
                <span className="routine-activity">{item.activity}</span>
              </div>
            ))}
          </div>
          <button className="set-routine-btn">루틴 설정/편집하기</button>
        </section>

        {/* 3. 추가 기능 안내 (향후 확장 영역) */}
        <section className="future-features">
          <h3>🚀 향후 기능</h3>
          <ul>
            <li>맞춤형 루틴 분배 (직장인/학생/주부)</li>
            <li>학습 분배 및 진도 관리</li>
            <li>다양한 토픽 (자격증, 결혼, 재테크 등) 추가</li>
          </ul>
        </section>
      </main>

      <footer className="main-footer">
        <p>&copy; 꿈꾸는 어른이 프로젝트</p>
      </footer>
    </div>
  );
};

export default MainPage;