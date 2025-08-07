import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Hammer, Home, BarChart3, Plus, Coins, Vote } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Create LST', href: '/create', icon: Plus },
    { name: 'Stake', href: '/stake', icon: Coins },
    { name: 'Governance', href: '/governance', icon: Vote },
  ];

  return (
    <header className="border-b border-dark-300 bg-dark-100/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Hammer className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-gradient">LST Forge</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-dark-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;