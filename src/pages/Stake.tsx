import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  Users, 
  Leaf,
  ExternalLink,
  Star,
  Coins
} from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Stake = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('apy');
  const { createSession } = usePaymentContext();

  const lsts = [
    {
      id: 1,
      name: 'GameFi Rewards LST',
      symbol: 'GFR',
      description: 'Stake to earn in-game rewards and exclusive NFTs',
      apy: '12.5%',
      tvl: '$1.2M',
      stakers: 234,
      chain: 'Ethereum',
      rewardType: 'In-Game Assets',
      isGreen: false,
      featured: true,
      minStake: '100 GFR',
      lockPeriod: '30 days'
    },
    {
      id: 2,
      name: 'DeFi Protocol LST',
      symbol: 'DPL',
      description: 'Traditional yield staking with compound rewards',
      apy: '15.7%',
      tvl: '$3.4M',
      stakers: 567,
      chain: 'Arbitrum',
      rewardType: 'Yield',
      isGreen: true,
      featured: false,
      minStake: '50 DPL',
      lockPeriod: '90 days'
    },
    {
      id: 3,
      name: 'Social Media LST',
      symbol: 'SOC',
      description: 'Earn platform credits and premium features',
      apy: '8.3%',
      tvl: '$680K',
      stakers: 156,
      chain: 'Polygon',
      rewardType: 'Platform Credits',
      isGreen: false,
      featured: false,
      minStake: '200 SOC',
      lockPeriod: '14 days'
    },
    {
      id: 4,
      name: 'NFT Marketplace LST',
      symbol: 'NML',
      description: 'Reduced fees and early access to drops',
      apy: '9.8%',
      tvl: '$2.1M',
      stakers: 445,
      chain: 'Base',
      rewardType: 'Fee Discounts',
      isGreen: true,
      featured: true,
      minStake: '75 NML',
      lockPeriod: '60 days'
    },
    {
      id: 5,
      name: 'Renewable Energy LST',
      symbol: 'REN',
      description: 'Carbon-negative staking with environmental impact',
      apy: '11.2%',
      tvl: '$890K',
      stakers: 123,
      chain: 'Optimism',
      rewardType: 'Green Credits',
      isGreen: true,
      featured: false,
      minStake: '150 REN',
      lockPeriod: '180 days'
    }
  ];

  const filters = [
    { id: 'all', name: 'All LSTs' },
    { id: 'green', name: 'Green Tier' },
    { id: 'featured', name: 'Featured' },
    { id: 'high-yield', name: 'High Yield (>10%)' }
  ];

  const filteredLSTs = lsts.filter(lst => {
    const matchesSearch = lst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lst.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' ||
                         (selectedFilter === 'green' && lst.isGreen) ||
                         (selectedFilter === 'featured' && lst.featured) ||
                         (selectedFilter === 'high-yield' && parseFloat(lst.apy) > 10);
    
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'apy':
        return parseFloat(b.apy) - parseFloat(a.apy);
      case 'tvl':
        return parseFloat(b.tvl.replace(/[\$MK,]/g, '')) - parseFloat(a.tvl.replace(/[\$MK,]/g, ''));
      case 'stakers':
        return b.stakers - a.stakers;
      default:
        return 0;
    }
  });

  const handleStake = async (lst: any) => {
    try {
      await createSession();
      console.log(`Staking in ${lst.name}`);
      // Handle successful payment and staking logic here
    } catch (error) {
      console.error('Staking failed:', error);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Stake in LSTs</h1>
          <p className="text-gray-400">Discover and stake in liquid staking tokens across multiple chains</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search LSTs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10"
            />
          </div>
          
          <div className="flex gap-4">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="input-field"
            >
              {filters.map(filter => (
                <option key={filter.id} value={filter.id}>{filter.name}</option>
              ))}
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="apy">Sort by APY</option>
              <option value="tvl">Sort by TVL</option>
              <option value="stakers">Sort by Stakers</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="stat-card text-center">
            <div className="text-2xl font-bold text-white mb-1">$8.2M</div>
            <div className="text-gray-400">Total TVL</div>
          </div>
          <div className="stat-card text-center">
            <div className="text-2xl font-bold text-white mb-1">1,525</div>
            <div className="text-gray-400">Active Stakers</div>
          </div>
          <div className="stat-card text-center">
            <div className="text-2xl font-bold text-white mb-1">12.3%</div>
            <div className="text-gray-400">Avg APY</div>
          </div>
          <div className="stat-card text-center">
            <div className="text-2xl font-bold text-white mb-1">5</div>
            <div className="text-gray-400">Chains</div>
          </div>
        </div>

        {/* LST Grid */}
        <div className="grid gap-6">
          {filteredLSTs.map((lst, index) => (
            <motion.div
              key={lst.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card hover:border-primary-500 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-semibold text-white">{lst.name}</h3>
                      <span className="text-gray-400">({lst.symbol})</span>
                      {lst.featured && <Star className="h-4 w-4 text-yellow-400" />}
                      {lst.isGreen && <Leaf className="h-4 w-4 text-green-400" />}
                    </div>
                    <span className="text-xs px-2 py-1 bg-dark-400 rounded text-gray-300">
                      {lst.chain}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{lst.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">APY:</span>
                      <span className="ml-2 font-semibold text-green-400">{lst.apy}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">TVL:</span>
                      <span className="ml-2 font-semibold text-white">{lst.tvl}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Stakers:</span>
                      <span className="ml-2 font-semibold text-white">{lst.stakers}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Min Stake:</span>
                      <span className="ml-2 font-semibold text-white">{lst.minStake}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Coins className="h-4 w-4 text-blue-400" />
                      <span className="text-gray-400">Rewards: {lst.rewardType}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-purple-400" />
                      <span className="text-gray-400">Lock: {lst.lockPeriod}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-3 mt-6 lg:mt-0 lg:ml-6 lg:w-48">
                  <button
                    onClick={() => handleStake(lst)}
                    className="btn-primary w-full"
                  >
                    Stake Now
                  </button>
                  <button className="btn-secondary w-full flex items-center justify-center space-x-2">
                    <span>View Details</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredLSTs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">No LSTs found matching your criteria</div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedFilter('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stake;