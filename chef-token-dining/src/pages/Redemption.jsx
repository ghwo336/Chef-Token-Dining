import { useState } from 'react';
import { redemptionHistory, userPortfolio, chefs } from '../data/mockData';

export default function Redemption() {
  const [showRedemptionModal, setShowRedemptionModal] = useState(false);
  const [selectedHolding, setSelectedHolding] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);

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

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '완료';
      case 'reserved': return '예약됨';
      case 'cancelled': return '취소됨';
      default: return status;
    }
  };

  const handleRedemption = (holding) => {
    const chef = chefs.find(c => c.id === holding.chefId);
    setSelectedHolding({ ...holding, chef });
    setShowRedemptionModal(true);
  };

  const confirmRedemption = () => {
    if (!selectedMeal) {
      alert('교환할 메뉴를 선택해주세요');
      return;
    }

    alert(`${selectedMeal.meal} 예약이 완료되었습니다!\n사용된 토큰: ${formatNumber(selectedMeal.tokens)} ${selectedHolding.tokenSymbol}`);
    setShowRedemptionModal(false);
    setSelectedHolding(null);
    setSelectedMeal(null);
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>식사 교환</h1>

      <div className="section">
        <h2>토큰으로 교환 가능한 식사</h2>
        <div className="holdings-list">
          {userPortfolio.holdings.map((holding) => {
            const chef = chefs.find(c => c.id === holding.chefId);
            return (
              <div key={holding.chefId} className="holding-card">
                <div className="holding-header">
                  <div>
                    <div className="holding-chef">{holding.chefName}</div>
                    <div style={{ color: '#6c757d', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                      {chef?.specialty}
                    </div>
                  </div>
                  <div className="holding-symbol">
                    {formatNumber(holding.amount)} {holding.tokenSymbol}
                  </div>
                </div>

                <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: '600', marginBottom: '0.75rem' }}>교환 가능한 메뉴:</div>
                  {chef?.exchangeRates.map((rate, index) => (
                    <div
                      key={index}
                      style={{
                        padding: '0.75rem',
                        background: holding.amount >= rate.tokens ? '#f8f9fa' : '#e9ecef',
                        borderRadius: '8px',
                        marginBottom: '0.5rem',
                        opacity: holding.amount >= rate.tokens ? 1 : 0.6
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: '600' }}>{rate.meal}</div>
                          <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                            {rate.description}
                          </div>
                        </div>
                        <div style={{ fontWeight: 'bold', color: '#ff6b35' }}>
                          {formatNumber(rate.tokens)} {holding.tokenSymbol}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  className="btn"
                  onClick={() => handleRedemption(holding)}
                  disabled={holding.amount < (chef?.exchangeRates[0]?.tokens || 0)}
                >
                  식사 예약하기
                </button>
              </div>
            );
          })}
        </div>

        {userPortfolio.holdings.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px' }}>
            <h3 style={{ color: '#6c757d', marginBottom: '1rem' }}>
              보유한 토큰이 없습니다
            </h3>
            <p style={{ color: '#6c757d' }}>
              토큰을 구매하여 특별한 식사를 예약해보세요
            </p>
          </div>
        )}
      </div>

      <div className="section">
        <h2>교환 내역</h2>
        <div className="redemption-list">
          {redemptionHistory.map((redemption) => (
            <div key={redemption.id} className="redemption-card">
              <div className="redemption-header">
                <div>
                  <div className="redemption-meal">{redemption.mealType}</div>
                  <div className="redemption-chef">{redemption.chefName}</div>
                </div>
                <span className={`redemption-status ${redemption.status}`}>
                  {getStatusText(redemption.status)}
                </span>
              </div>

              <div className="redemption-details">
                <div>
                  <div className="redemption-detail-label">교환일</div>
                  <div className="redemption-detail-value">{redemption.date}</div>
                </div>
                <div>
                  <div className="redemption-detail-label">예약일</div>
                  <div className="redemption-detail-value">{redemption.reservationDate}</div>
                </div>
                <div>
                  <div className="redemption-detail-label">사용 토큰</div>
                  <div className="redemption-detail-value">
                    {formatNumber(redemption.tokensUsed)}
                  </div>
                </div>
              </div>

              {redemption.review && (
                <div className="redemption-review">
                  <div className="rating">
                    {'★'.repeat(redemption.rating)}{'☆'.repeat(5 - redemption.rating)}
                  </div>
                  <div className="review-text">{redemption.review}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {redemptionHistory.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px' }}>
            <h3 style={{ color: '#6c757d' }}>
              아직 교환 내역이 없습니다
            </h3>
          </div>
        )}
      </div>

      {showRedemptionModal && selectedHolding && (
        <div className="modal-overlay" onClick={() => setShowRedemptionModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">식사 예약</h2>
              <button className="modal-close" onClick={() => setShowRedemptionModal(false)}>
                ×
              </button>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <strong style={{ fontSize: '1.1rem' }}>{selectedHolding.chefName}</strong>
                <div style={{ color: '#6c757d', marginTop: '0.25rem' }}>
                  {selectedHolding.chef?.specialty}
                </div>
              </div>

              <div style={{ marginBottom: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '0.25rem' }}>
                  보유 토큰
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {formatNumber(selectedHolding.amount)} {selectedHolding.tokenSymbol}
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <strong>메뉴 선택:</strong>
              </div>

              {selectedHolding.chef?.exchangeRates.map((rate, index) => (
                <div
                  key={index}
                  onClick={() => selectedHolding.amount >= rate.tokens && setSelectedMeal(rate)}
                  style={{
                    padding: '1rem',
                    border: `2px solid ${selectedMeal === rate ? '#ff6b35' : '#dee2e6'}`,
                    borderRadius: '8px',
                    marginBottom: '0.75rem',
                    cursor: selectedHolding.amount >= rate.tokens ? 'pointer' : 'not-allowed',
                    opacity: selectedHolding.amount >= rate.tokens ? 1 : 0.5,
                    background: selectedMeal === rate ? '#fff5f0' : 'white'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: '600' }}>{rate.meal}</div>
                    <div style={{ fontWeight: 'bold', color: '#ff6b35' }}>
                      {formatNumber(rate.tokens)} {selectedHolding.tokenSymbol}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                    {rate.description}
                  </div>
                  {selectedHolding.amount < rate.tokens && (
                    <div style={{ fontSize: '0.85rem', color: '#dc3545', marginTop: '0.5rem' }}>
                      토큰이 부족합니다 (필요: {formatNumber(rate.tokens - selectedHolding.amount)} 추가)
                    </div>
                  )}
                </div>
              ))}

              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  background: '#fff3cd',
                  borderRadius: '8px',
                  fontSize: '0.9rem'
                }}
              >
                <strong>안내사항:</strong>
                <ul style={{ marginTop: '0.5rem', marginLeft: '1.5rem', lineHeight: '1.6' }}>
                  <li>예약 후 날짜 변경은 3일 전까지 가능합니다</li>
                  <li>사용된 토큰은 소각되어 복구할 수 없습니다</li>
                  <li>예약 확정 후 별도로 연락드립니다</li>
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowRedemptionModal(false);
                  setSelectedMeal(null);
                }}
              >
                취소
              </button>
              <button
                className="btn"
                onClick={confirmRedemption}
                disabled={!selectedMeal}
              >
                예약 확정
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
