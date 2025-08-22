'use client';

import { useState } from 'react';

interface ICO {
  id: string;
  name: string;
  description: string;
  tokenSymbol: string;
  tokenPrice: number;
  stakingRequirement: number;
  status: 'upcoming' | 'active' | 'completed';
  startDate: string;
  endDate: string;
  totalRaised: number;
  target: number;
  participants: number;
}

interface ICOCardProps {
  ico: ICO;
  onStake?: (icoId: string) => void;
}

export function ICOCard({ ico, onStake }: ICOCardProps) {
  const [isStaking, setIsStaking] = useState(false);
  
  const progress = Math.min((ico.totalRaised / ico.target) * 100, 100);
  
  const getCardClassName = () => {
    switch (ico.status) {
      case 'active':
        return 'ico-card-active';
      case 'upcoming':
        return 'ico-card-upcoming';
      case 'completed':
        return 'ico-card-completed';
      default:
        return 'ico-card';
    }
  };
  
  const getStatusBadge = () => {
    const baseClasses = 'px-2 py-1 rounded-sm text-xs font-medium';
    switch (ico.status) {
      case 'active':
        return `${baseClasses} bg-accent/20 text-accent`;
      case 'upcoming':
        return `${baseClasses} bg-primary/20 text-primary`;
      case 'completed':
        return `${baseClasses} bg-white/20 text-white/70`;
    }
  };
  
  const handleStake = async () => {
    if (!onStake) return;
    setIsStaking(true);
    try {
      await onStake(ico.id);
    } finally {
      setIsStaking(false);
    }
  };
  
  return (
    <div className={getCardClassName()}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">{ico.name}</h3>
          <span className={getStatusBadge()}>
            {ico.status.toUpperCase()}
          </span>
        </div>
        <div className="text-right">
          <div className="text-sm text-text-secondary">Token Price</div>
          <div className="text-lg font-bold text-accent">${ico.tokenPrice}</div>
        </div>
      </div>
      
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {ico.description}
      </p>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Progress</span>
          <span className="text-text-primary">{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-surface border border-white/10 rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-text-secondary">
          <span>${ico.totalRaised.toLocaleString()} raised</span>
          <span>${ico.target.toLocaleString()} target</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <div className="text-text-secondary">Staking Required</div>
          <div className="text-text-primary font-medium">{ico.stakingRequirement} {ico.tokenSymbol}</div>
        </div>
        <div>
          <div className="text-text-secondary">Participants</div>
          <div className="text-text-primary font-medium">{ico.participants}</div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="text-xs text-text-secondary">
          {ico.status === 'upcoming' && `Starts ${new Date(ico.startDate).toLocaleDateString()}`}
          {ico.status === 'active' && `Ends ${new Date(ico.endDate).toLocaleDateString()}`}
          {ico.status === 'completed' && `Ended ${new Date(ico.endDate).toLocaleDateString()}`}
        </div>
        
        {ico.status !== 'completed' && (
          <button
            onClick={handleStake}
            disabled={isStaking}
            className="btn-accent text-sm px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isStaking ? 'Staking...' : 'Stake Now'}
          </button>
        )}
      </div>
    </div>
  );
}
