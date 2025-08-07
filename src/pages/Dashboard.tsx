import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Coins, 
  Users, 
  DollarSign,
  BarChart3,
  Calendar,
  Filter,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const myLSTs = [
    {
      id: 1,
      name: 'GameFi Rewards',
      symbol: 'GFR',
      tvl: '$1.2M',
      apy: '12.5%',
      stakers: 234,
      rewards: '$15.2K',
      chain: 'Ethereum',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Social Token',
      symbol: 'SOC',
      tvl: '$680K',
      apy: '8.3%',
      stakers: 156,
      rewards: '$8.9K',
      chain: 'Polygon',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Green Energy LST',
      symbol: 'GRN',
      tvl: '$2.1M',
      apy: '15.7%',
      stakers: 445,
      rewards: '$32.1K',
      chain: 'Arbitrum',
      status: 'Green'
    }
  ];

  const stakingPositions = [
    {
      id: 1,
      lst: 'DeFi Protocol LST',
      amount: '1,250 DPL',
      value: '$3,750',
      rewards: '$156.23',
      apy: '11.2%'
    },
    {
      id: 2,
      lst: 'NFT Marketplace LST',
      amount: '850 NML',
      value: '$2,125',
      rewards: '$89.45',
      apy: '9.8%'
    }
  ];

  const metrics = [
    {
      label: 'Total Portfolio Value',
      value: '$8.4M',
      change: '+12.3%',
      icon: DollarSign,
      color: 'text-green-400'
    },
    {
      label: 'Active LSTs',
      value: '3',
      change: '+1',
      icon: Coins,
      color: 'text-blue-400'
    },
    {
      label: 'Total Stakers',
      value: '835',
      change: '+18.2%',
      icon: Users,
      color: 'text-purple-400'
    },
    {
      label: 'Rewards Earned',
      value: '$56.1K',
      change: '+24.1%',
      icon: TrendingUp,
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400 mt-1">Manage your LSTs and staking positions</p>
          </div>
          <div className="flex space-x-4">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input-field"
            >
              <option value="1d">1 Day</option>
              <option value="7d">7 Days</option>
              <option value="30d">30 Days</option>
              <option value="90d">90 Days</option>
            </select>
            <Link to="/create" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create LST</span>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                  <span className={`text-sm font-medium ${metric.color}`}>
                    {metric.change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-gray-400">{metric.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* My LSTs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">My LSTs</h2>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>

            <div className="space-y-4">
              {myLSTs.map((lst) => (
                <div key={lst.id} className="bg-dark-300 rounded-lg p-4 border border-dark-400">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-white">{lst.name}</h3>
                      <p className="text-sm text-gray-400">{lst.symbol} • {lst.chain}</p>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      lst.status === 'Green' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {lst.status}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">TVL:</span>
                      <span className="ml-2 font-medium text-white">{lst.tvl}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">APY:</span>
                      <span className="ml-2 font-medium text-green-400">{lst.apy}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Stakers:</span>
                      <span className="ml-2 font-medium text-white">{lst.stakers}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Rewards:</span>
                      <span className="ml-2 font-medium text-yellow-400">{lst.rewards}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Staking Positions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">My Staking Positions</h2>
              <Coins className="h-5 w-5 text-gray-400" />
            </div>

            <div className="space-y-4">
              {stakingPositions.map((position) => (
                <div key={position.id} className="bg-dark-300 rounded-lg p-4 border border-dark-400">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-white">{position.lst}</h3>
                    <span className="text-green-400 font-medium">{position.apy}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Staked:</span>
                      <span className="ml-2 font-medium text-white">{position.amount}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Value:</span>
                      <span className="ml-2 font-medium text-white">{position.value}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-400">Rewards Earned:</span>
                      <span className="ml-2 font-medium text-yellow-400">{position.rewards}</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <Link 
                to="/stake" 
                className="block w-full p-4 border-2 border-dashed border-dark-400 rounded-lg text-center text-gray-400 hover:border-primary-500 hover:text-primary-500 transition-colors"
              >
                <Plus className="h-6 w-6 mx-auto mb-2" />
                Find more LSTs to stake
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card mt-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-dark-400">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-white">Rewards distributed to GameFi Rewards LST</span>
              </div>
              <span className="text-gray-400 text-sm">2 hours ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-dark-400">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-white">New staker joined Social Token LST</span>
              </div>
              <span className="text-gray-400 text-sm">5 hours ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-white">Green Energy LST reached 400 stakers milestone</span>
              </div>
              <span className="text-gray-400 text-sm">1 day ago</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;