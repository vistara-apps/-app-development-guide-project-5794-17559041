'use client';

import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'stakes', label: 'My Stakes', icon: '💎' },
    { id: 'alerts', label: 'Alerts', icon: '🔔' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];
  
  return (
    <aside className={`bg-surface border-r border-white/10 transition-all duration-250 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="p-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-between text-text-secondary hover:text-text-primary transition-colors"
        >
          {!isCollapsed && <span className="text-sm font-medium">Navigation</span>}
          <span className="text-lg">{isCollapsed ? '→' : '←'}</span>
        </button>
      </div>
      
      <nav className="px-2">
        {navigation.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors mb-1 ${
              activeSection === item.id
                ? 'bg-accent/20 text-accent'
                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>
      
      {!isCollapsed && (
        <div className="p-4 mt-8">
          <div className="bg-bg/50 border border-white/10 rounded-lg p-4">
            <h3 className="text-sm font-medium text-text-primary mb-2">Subscription</h3>
            <p className="text-xs text-text-secondary mb-3">
              Upgrade to Pro for enhanced features and early access to exclusive ICOs.
            </p>
            <button className="btn-accent w-full text-xs py-1">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
