import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { chefs } from '../data/mockData';

export default function ChefDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const chef = chefs.find((c) => c.id === parseInt(id));
  const [tokenAmount, setTokenAmount] = useState(1000);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  if (!chef) {
    return (
      <div className="container">
        <h1>셰프를 찾을 수 없습니다</h1>
        <button className="btn" onClick={() => navigate('/')}>
          홈으로 돌아가기
        </button>
      </div>
    );
  }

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

  const totalCost = tokenAmount * chef.tokenPrice;
  const fundingPercentage = (chef.soldTokens / chef.totalSupply) * 100;

  const handlePurchase = () => {
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    alert(`${formatNumber(tokenAmount)} ${chef.tokenSymbol} 토큰 구매가 완료되었습니다!`);
    setShowPurchaseModal(false);
    navigate('/portfolio');
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '완료';
      case 'in_progress': return '진행중';
      case 'pending': return '대기';
      default: return status;
    }
  };

  return (
    <div className="container">
      <div className="chef-detail">
        <div className="chef-detail-header">
          <img src={chef.image} alt={chef.name} className="chef-detail-image" />
          <div className="chef-detail-info">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <h1>{chef.name}</h1>
                <div className="chef-detail-specialty">{chef.specialty}</div>
              </div>
              <span className="trust-score" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                신뢰도 {chef.trustScore}
              </span>
            </div>
            <p className="chef-detail-description">{chef.description}</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <div className="detail-meta-label">경력</div>
                <div className="detail-meta-value">{chef.experience}</div>
              </div>
              <div className="detail-meta-item">
                <div className="detail-meta-label">위치</div>
                <div className="detail-meta-value">{chef.location}</div>
              </div>
              <div className="detail-meta-item">
                <div className="detail-meta-label">오픈 예정</div>
                <div className="detail-meta-value">{chef.openDate}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>토큰 구매</h2>
          <div className="token-purchase">
            <div className="token-price">
              {formatCurrency(chef.tokenPrice)} / {chef.tokenSymbol}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${fundingPercentage}%` }}
                />
              </div>
              <div className="funding-info">
                <span>
                  {formatNumber(chef.soldTokens)} / {formatNumber(chef.totalSupply)} 판매됨
                </span>
                <span>{fundingPercentage.toFixed(1)}%</span>
              </div>
            </div>

            <div className="purchase-input">
              <input
                type="number"
                value={tokenAmount}
                onChange={(e) => setTokenAmount(Math.max(1, parseInt(e.target.value) || 0))}
                min="1"
                step="100"
                placeholder="토큰 수량"
              />
            </div>

            <div className="purchase-summary">
              <div className="summary-row">
                <span>토큰 수량</span>
                <span>{formatNumber(tokenAmount)} {chef.tokenSymbol}</span>
              </div>
              <div className="summary-row">
                <span>토큰 가격</span>
                <span>{formatCurrency(chef.tokenPrice)}</span>
              </div>
              <div className="summary-row">
                <span>수수료 (5%)</span>
                <span>{formatCurrency(totalCost * 0.05)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>총 결제금액</span>
                <span>{formatCurrency(totalCost * 1.05)}</span>
              </div>
            </div>

            <button className="btn" onClick={handlePurchase}>
              토큰 구매하기
            </button>
          </div>
        </div>

        <div className="section">
          <h2>토큰 교환 옵션</h2>
          <div className="exchange-rates">
            {chef.exchangeRates.map((rate, index) => (
              <div key={index} className="exchange-card">
                <div className="exchange-tokens">{formatNumber(rate.tokens)} {chef.tokenSymbol}</div>
                <div className="exchange-meal">{rate.meal}</div>
                <div className="exchange-description">{rate.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h2>자금 사용 계획</h2>
          <div className="milestones">
            {chef.milestones.map((milestone, index) => (
              <div key={index} className={`milestone ${milestone.status}`}>
                <div className="milestone-header">
                  <div className="milestone-title">{milestone.stage}</div>
                  <span className={`milestone-status ${milestone.status}`}>
                    {getStatusText(milestone.status)}
                  </span>
                </div>
                <div className="milestone-percentage">
                  목표 금액의 {milestone.percentage}%
                </div>
                <div className="milestone-description">{milestone.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPurchaseModal && (
        <div className="modal-overlay" onClick={() => setShowPurchaseModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">토큰 구매 확인</h2>
              <button className="modal-close" onClick={() => setShowPurchaseModal(false)}>
                ×
              </button>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>셰프:</strong> {chef.name}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>토큰:</strong> {formatNumber(tokenAmount)} {chef.tokenSymbol}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>총 결제금액:</strong> {formatCurrency(totalCost * 1.05)}
              </div>
              <div
                style={{
                  padding: '1rem',
                  background: '#fff3cd',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  lineHeight: '1.6'
                }}
              >
                <strong>주의사항:</strong>
                <ul style={{ marginTop: '0.5rem', marginLeft: '1.5rem' }}>
                  <li>토큰은 투자 상품이 아닌 식사 교환권입니다</li>
                  <li>토큰 가격 상승이나 수익을 보장하지 않습니다</li>
                  <li>셰프의 사정으로 서비스가 중단될 수 있습니다</li>
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowPurchaseModal(false)}>
                취소
              </button>
              <button className="btn" onClick={confirmPurchase}>
                구매 확정
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
