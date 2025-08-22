'use client';

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from '@coinbase/onchainkit/identity';

export function Header() {
  return (
    <header className="flex justify-between items-center p-4 border-b border-white/10">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <span className="text-black font-bold text-lg">I</span>
        </div>
        <h1 className="text-heading text-text-primary">ICO Flow</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#dashboard" className="text-text-secondary hover:text-accent transition-colors">
            Dashboard
          </a>
          <a href="#stakes" className="text-text-secondary hover:text-accent transition-colors">
            My Stakes
          </a>
          <a href="#alerts" className="text-text-secondary hover:text-accent transition-colors">
            Alerts
          </a>
        </nav>
        
        <Wallet>
          <ConnectWallet className="btn-accent">
            <Avatar className="h-6 w-6" />
            <Name />
          </ConnectWallet>
          <WalletDropdown>
            <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
              <Avatar />
              <Name />
              <Address />
              <EthBalance />
            </Identity>
            <WalletDropdownDisconnect />
          </WalletDropdown>
        </Wallet>
      </div>
    </header>
  );
}
