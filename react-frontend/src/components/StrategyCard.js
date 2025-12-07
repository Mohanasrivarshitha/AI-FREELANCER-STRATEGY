import React from 'react';
import './StrategyCard.css';

const StrategyCard = ({ strategy }) => {
  return (
    <div className="strategy-card">
      <div className="strategy-header">
        <h3 className="strategy-title">{strategy.title}</h3>
        <div className="strategy-actions">
          <button className="strategy-action-button" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <button className="strategy-action-button" aria-label="Play">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="strategy-meta">
        <span className="posts-count">{strategy.postsCount || 0} Posts relevant</span>
      </div>

      <div className="strategy-details">
        <div className="strategy-detail-item">
          <span className="detail-label">Opportunity:</span>
          <span className="detail-value">{strategy.opportunity}</span>
        </div>
        <div className="strategy-detail-item">
          <span className="detail-label">Organic Traffic:</span>
          <span className="detail-value">{strategy.organicTraffic}</span>
        </div>
      </div>

      <button className="engage-button">
        Engage now
      </button>
    </div>
  );
};

export default StrategyCard;

