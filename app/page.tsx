'use client';

import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ICOCard } from './components/ICOCard';
import { StakingForm } from './components/StakingForm';
import { AlertNotification } from './components/AlertNotification';
import { DashboardTable } from './components/DashboardTable';

// Mock data
const mockICOs = [
  {
    id: '1',
    name: 'DeFi Protocol X',
    description: 'Revolutionary lending and borrowing platform with yield optimization and cross-chain compatibility.',
    tokenSymbol: 'DPX',
    tokenPrice: 0.25,
    stakingRequirement: 1000,
    status: 'active' as const,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    totalRaised: 2500000,
    target: 5000000,
    participants: 1247,
  },
  {
    id: '2',
    name: 'GameFi Universe',
    description: 'Next-generation gaming metaverse with NFT integration and play-to-earn mechanics.',
    tokenSymbol: 'GAME',
    tokenPrice: 0.50,
    stakingRequirement: 500,
    status: 'upcoming' as const,
    startDate: '2024-02-01',
    endDate: '2024-03-01',
    totalRaised: 0,
    target: 10000000,
    participants: 0,
  },
  {
    id: '3',
    name: 'Carbon Credits DAO',
    description: 'Decentralized carbon credit marketplace for environmental impact tokenization.',
    tokenSymbol: 'CARBON',
    tokenPrice: 1.00,
    stakingRequirement: 250,
    status: 'completed' as const,
    startDate: '2023-12-01',
    endDate: '2023-12-31',
    totalRaised: 8500000,
    target: 7500000,
    participants: 3421,
  },
];

const mockAlerts = [
  {
    id: '1',
    title: 'New ICO Available',
    message: 'GameFi Universe ICO starts in 3 days. Early staking now available.',
    type: 'new_ico' as const,
    timestamp: '2024-01-20T10:00:00Z',
    read: false,
  },
  {
    id: '2',
    title: 'Staking Deadline Approaching',
    message: 'DeFi Protocol X staking ends in 48 hours. Secure your allocation now.',
    type: 'deadline' as const,
    timestamp: '2024-01-19T15:30:00Z',
    read: false,
  },
  {
    id: '3',
    title: 'Milestone Reached',
    message: 'DeFi Protocol X has reached 50% of funding target with strong community support.',
    type: 'milestone' as const,
    timestamp: '2024-01-18T09:15:00Z',
    read: true,
  },
];

const mockStakes = [
  {
    id: '1',
    name: 'DeFi Protocol X',
    status: 'staked',
    amount: 1500,
    value: 375,
    date: '2024-01-10',
    tokenSymbol: 'DPX',
  },
  {
    id: '2',
    name: 'Carbon Credits DAO',
    status: 'completed',
    amount: 500,
    value: 650,
    date: '2023-12-01',
    tokenSymbol: 'CARBON',
  },
];

export default function ICOFlowApp() {
  const { setFrameReady, isFrameReady } = useMiniKit();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [stakingForm, setStakingForm] = useState<{
    icoId: string;
    tokenSymbol: string;
    requiredAmount: number;
  } | null>(null);
  const [alerts, setAlerts] = useState(mockAlerts);

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleStake = (icoId: string) => {
    const ico = mockICOs.find(i => i.id === icoId);
    if (ico) {
      setStakingForm({
        icoId,
        tokenSymbol: ico.tokenSymbol,
        requiredAmount: ico.stakingRequirement,
      });
    }
  };

  const handleStakeSubmit = async (amount: number) => {
    // Mock staking transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Staked', amount, 'tokens');
  };

  const handleMarkRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const stakesColumns = [
    { key: 'name', label: 'ICO Name' },
    { key: 'status', label: 'Status' },
    {
      key: 'amount',
      label: 'Staked Amount',
      render: (value: number, item: any) => `${value} ${item.tokenSymbol}`,
    },
    {
      key: 'value',
      label: 'Current Value',
      render: (value: number) => `$${value.toLocaleString()}`,
    },
    { key: 'date', label: 'Date' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-display text-text-primary mb-4">
                ICO Flow Dashboard
              </h1>
              <p className="text-body text-text-secondary max-w-2xl mx-auto">
                Discover promising ICOs, stake tokens for early access, and track your investments 
                with real-time insights and automated alerts.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockICOs.map((ico) => (
                <ICOCard
                  key={ico.id}
                  ico={ico}
                  onStake={handleStake}
                />
              ))}
            </div>
          </div>
        );
        
      case 'stakes':
        return (
          <DashboardTable
            title="My Stakes"
            data={mockStakes}
            columns={stakesColumns}
            variant="stakes"
          />
        );
        
      case 'alerts':
        return (
          <div className="space-y-4">
            <h2 className="text-heading text-text-primary">Alerts & Notifications</h2>
            {alerts.length === 0 ? (
              <div className="card text-center py-8">
                <div className="text-4xl mb-2">🔔</div>
                <p className="text-text-secondary">No alerts at the moment</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <AlertNotification
                  key={alert.id}
                  alert={alert}
                  onMarkRead={handleMarkRead}
                  onDismiss={handleDismissAlert}
                />
              ))
            )}
          </div>
        );
        
      case 'analytics':
        return (
          <div className="card text-center py-12">
            <div className="text-4xl mb-4">📈</div>
            <h2 className="text-heading text-text-primary mb-2">Analytics Coming Soon</h2>
            <p className="text-text-secondary">
              Advanced portfolio analytics and performance metrics will be available in the next update.
            </p>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
      
      {stakingForm && (
        <StakingForm
          icoId={stakingForm.icoId}
          tokenSymbol={stakingForm.tokenSymbol}
          requiredAmount={stakingForm.requiredAmount}
          onStake={handleStakeSubmit}
          onClose={() => setStakingForm(null)}
        />
      )}
    </div>
  );
}
