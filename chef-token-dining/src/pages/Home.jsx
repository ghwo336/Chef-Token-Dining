import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { chefs, platformStats } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ko-KR').format(num);
  };

  return (
    <div className="app">
      <div className="hero">
        <h1>미래의 식사를 지금 토큰으로</h1>
        <p>재능 있는 요리사를 지원하고, 특별한 식사 경험을 예약하세요</p>
      </div>

      <div className="container">
        <div className="stats">
          <div className="stat-card">
            <div className="stat-value">{platformStats.totalChefs}명</div>
            <div className="stat-label">등록된 셰프</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatNumber(platformStats.totalTokensSold)}</div>
            <div className="stat-label">판매된 토큰</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatCurrency(platformStats.totalRaised)}</div>
            <div className="stat-label">총 모금액</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{platformStats.activeReservations}</div>
            <div className="stat-label">활성 예약</div>
          </div>
        </div>

        <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>셰프 둘러보기</h2>

        <div className="chef-grid">
          {chefs.map((chef) => {
            const fundingPercentage = (chef.soldTokens / chef.totalSupply) * 100;

            return (
              <div
                key={chef.id}
                className="chef-card"
                onClick={() => navigate(`/chef/${chef.id}`)}
              >
                <img src={chef.image} alt={chef.name} className="chef-image" />
                <div className="chef-content">
                  <div className="chef-header">
                    <h3 className="chef-name">{chef.name}</h3>
                    <span className="trust-score">{chef.trustScore}</span>
                  </div>
                  <div className="chef-specialty">{chef.specialty}</div>
                  <p className="chef-description">{chef.description}</p>

                  <div className="chef-meta">
                    <span>경력: {chef.experience}</span>
                    <span>위치: {chef.location}</span>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${fundingPercentage}%` }}
                      />
                    </div>
                    <div className="funding-info">
                      <span>{fundingPercentage.toFixed(1)}% 달성</span>
                      <span>{formatCurrency(chef.raisedAmount)}</span>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '1rem' }}>
                    <div>토큰 가격: {formatCurrency(chef.tokenPrice)}</div>
                    <div>오픈 예정: {chef.openDate}</div>
                  </div>

                  <button className="btn">토큰 구매하기</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
