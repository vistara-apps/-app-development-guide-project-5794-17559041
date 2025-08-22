'use client';

import { useState } from 'react';

interface StakingFormProps {
  icoId: string;
  tokenSymbol: string;
  requiredAmount: number;
  onStake: (amount: number) => Promise<void>;
  onClose: () => void;
}

export function StakingForm({
  icoId,
  tokenSymbol,
  requiredAmount,
  onStake,
  onClose,
}: StakingFormProps) {
  const [amount, setAmount] = useState(requiredAmount);
  const [isStaking, setIsStaking] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (amount < requiredAmount) return;
    
    setIsStaking(true);
    try {
      await onStake(amount);
      onClose();
    } finally {
      setIsStaking(false);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-white/10 rounded-lg p-6 w-full max-w-md shadow-modal">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-heading text-text-primary">Stake Tokens</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Amount to Stake
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                min={requiredAmount}
                step="0.01"
                className="input-field w-full pr-16"
                placeholder="Enter amount"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm">
                {tokenSymbol}
              </span>
            </div>
            {amount < requiredAmount && (
              <p className="text-red-400 text-xs mt-1">
                Minimum required: {requiredAmount} {tokenSymbol}
              </p>
            )}
          </div>
          
          <div className="bg-bg/50 border border-white/10 rounded-md p-4">
            <h3 className="text-sm font-medium text-text-primary mb-2">Staking Benefits</h3>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• Early access to ICO tokens</li>
              <li>• Potential bonus allocations</li>
              <li>• Priority in oversubscribed rounds</li>
              <li>• Liquidity pool rewards</li>
            </ul>
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-white/20 text-text-secondary rounded-md hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isStaking || amount < requiredAmount}
              className="flex-1 btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isStaking ? 'Staking...' : 'Stake Tokens'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
