import React from 'react';
import './EngagementStrategies.css';
import StrategyCard from './StrategyCard';

const EngagementStrategies = ({ strategies, activeTab, onTabChange }) => {
  const tabs = ['Engage', 'Insights', 'Leads'];
  const totalPosts = strategies.reduce((sum, strategy) => sum + (strategy.postsCount || 0), 0);

  return (
    <div className="engagement-strategies">
      <div className="strategies-header">
        <h2 className="strategies-title">Engagement Strategies</h2>
        {strategies.length > 0 && (
          <p className="strategies-subtitle">
            Scout has identified {strategies.length} common engagement strategies across {totalPosts} posts.
          </p>
        )}
      </div>

      <div className="strategies-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`strategy-tab ${activeTab === tab.toLowerCase() ? 'active' : ''}`}
            onClick={() => onTabChange(tab.toLowerCase())}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="strategies-content">
        {activeTab === 'engage' && (
          <div className="strategies-list">
            {strategies.length === 0 ? (
              <div className="empty-state">
                <p>Start a conversation to discover engagement strategies.</p>
              </div>
            ) : (
              strategies.map((strategy, index) => (
                <StrategyCard key={index} strategy={strategy} />
              ))
            )}
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="insights-content">
            <p>Insights view coming soon...</p>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="leads-content">
            <p>Leads view coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EngagementStrategies;

