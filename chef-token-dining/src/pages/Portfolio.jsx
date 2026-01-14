import { useNavigate } from 'react-router-dom';
import { userPortfolio, chefs } from '../data/mockData';

export default function Portfolio() {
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

  const totalProfitLoss = userPortfolio.holdings.reduce(
    (sum, holding) => sum + holding.profitLoss,
    0
  );

  const totalProfitLossPercent = (totalProfitLoss / (userPortfolio.totalValue - totalProfitLoss)) * 100;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>내 토큰 포트폴리오</h1>

      <div className="portfolio-summary">
        <div className="portfolio-value">
          {formatCurrency(userPortfolio.totalValue)}
        </div>
        <div className="portfolio-tokens">
          총 {formatNumber(userPortfolio.totalTokens)} 토큰 보유
        </div>
        <div style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
          <span style={{ opacity: 0.9 }}>평가손익: </span>
          <span className={totalProfitLoss >= 0 ? 'profit-positive' : 'profit-negative'}>
            {formatCurrency(totalProfitLoss)} ({totalProfitLossPercent >= 0 ? '+' : ''}
            {totalProfitLossPercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>보유 토큰</h2>

      <div className="holdings-list">
        {userPortfolio.holdings.map((holding) => (
          <div key={holding.chefId} className="holding-card">
            <div className="holding-header">
              <div>
                <div className="holding-chef">{holding.chefName}</div>
                <div style={{ color: '#6c757d', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  {chefs.find(c => c.id === holding.chefId)?.specialty}
                </div>
              </div>
              <div className="holding-symbol">{holding.tokenSymbol}</div>
            </div>

            <div className="holding-details">
              <div className="holding-detail">
                <div className="holding-detail-label">보유 수량</div>
                <div className="holding-detail-value">{formatNumber(holding.amount)}</div>
              </div>
              <div className="holding-detail">
                <div className="holding-detail-label">평균 매수가</div>
                <div className="holding-detail-value">{formatCurrency(holding.purchasePrice)}</div>
              </div>
              <div className="holding-detail">
                <div className="holding-detail-label">현재가</div>
                <div className="holding-detail-value">{formatCurrency(holding.currentPrice)}</div>
              </div>
              <div className="holding-detail">
                <div className="holding-detail-label">평가금액</div>
                <div className="holding-detail-value">{formatCurrency(holding.totalValue)}</div>
              </div>
              <div className="holding-detail">
                <div className="holding-detail-label">수익률</div>
                <div className={`holding-detail-value ${holding.profitLoss >= 0 ? 'profit-positive' : 'profit-negative'}`}>
                  {holding.profitLossPercent >= 0 ? '+' : ''}{holding.profitLossPercent}%
                </div>
              </div>
              <div className="holding-detail">
                <div className="holding-detail-label">평가손익</div>
                <div className={`holding-detail-value ${holding.profitLoss >= 0 ? 'profit-positive' : 'profit-negative'}`}>
                  {formatCurrency(holding.profitLoss)}
                </div>
              </div>
            </div>

            <div className="holding-actions">
              <button
                className="btn"
                onClick={() => navigate(`/chef/${holding.chefId}`)}
              >
                셰프 정보 보기
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => alert('2차 거래 기능은 준비 중입니다')}
              >
                토큰 거래
              </button>
              <button
                className="btn"
                onClick={() => navigate('/redemption')}
              >
                식사로 교환
              </button>
            </div>
          </div>
        ))}
      </div>

      {userPortfolio.holdings.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3 style={{ color: '#6c757d', marginBottom: '1rem' }}>
            아직 보유한 토큰이 없습니다
          </h3>
          <button className="btn" onClick={() => navigate('/')}>
            셰프 둘러보기
          </button>
        </div>
      )}
    </div>
  );
}
