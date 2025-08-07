import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Vote,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Plus,
  MessageSquare
} from 'lucide-react';

const Governance = () => {
  const [selectedTab, setSelectedTab] = useState('active');

  const proposals = [
    {
      id: 1,
      title: 'Reduce Platform Fee from 2.5% to 2.0%',
      description: 'Proposal to make LST Forge more competitive by reducing the platform fee charged on staking rewards.',
      proposer: '0x1234...5678',
      status: 'active',
      votesFor: 12450,
      votesAgainst: 3210,
      totalVotes: 15660,
      quorum: 10000,
      endTime: '2024-01-15T18:00:00Z',
      category: 'Fee Adjustment',
      requiredQuorum: 10000
    },
    {
      id: 2,
      title: 'Add Solana Chain Support',
      description: 'Integrate Solana blockchain to expand LST creation and staking opportunities for Solana-based applications.',
      proposer: '0xabcd...efgh',
      status: 'active',
      votesFor: 8920,
      votesAgainst: 2150,
      totalVotes: 11070,
      quorum: 10000,
      endTime: '2024-01-18T12:00:00Z',
      category: 'Integration',
      requiredQuorum: 10000
    },
    {
      id: 3,
      title: 'Implement Carbon Credit Rewards',
      description: 'Introduce carbon credit rewards for Green Tier LSTs to incentivize environmentally conscious staking.',
      proposer: '0x9876...5432',
      status: 'passed',
      votesFor: 18750,
      votesAgainst: 4320,
      totalVotes: 23070,
      quorum: 10000,
      endTime: '2024-01-08T15:30:00Z',
      category: 'Green Initiative',
      requiredQuorum: 10000
    },
    {
      id: 4,
      title: 'Increase Green Tier Premium to 1.5%',
      description: 'Raise the Green Tier premium from 1% to 1.5% to fund additional renewable energy partnerships.',
      proposer: '0xfedc...ba98',
      status: 'rejected',
      votesFor: 5240,
      votesAgainst: 14680,
      totalVotes: 19920,
      quorum: 10000,
      endTime: '2024-01-05T20:00:00Z',
      category: 'Fee Adjustment',
      requiredQuorum: 10000
    }
  ];

  const userStats = {
    votingPower: 1250,
    proposalsVoted: 8,
    proposalsCreated: 2,
    delegatedTo: null
  };

  const tabs = [
    { id: 'active', name: 'Active Proposals', count: proposals.filter(p => p.status === 'active').length },
    { id: 'passed', name: 'Passed', count: proposals.filter(p => p.status === 'passed').length },
    { id: 'rejected', name: 'Rejected', count: proposals.filter(p => p.status === 'rejected').length },
    { id: 'all', name: 'All Proposals', count: proposals.length }
  ];

  const filteredProposals = selectedTab === 'all' 
    ? proposals 
    : proposals.filter(p => p.status === selectedTab);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="h-5 w-5 text-yellow-400" />;
      case 'passed':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-400" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'passed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const calculateTimeLeft = (endTime: string) => {
    const end = new Date(endTime);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Governance Portal</h1>
          <p className="text-gray-400">Shape the future of LST Forge through community governance</p>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="stat-card text-center">
            <Vote className="h-6 w-6 text-blue-400 mx-auto mb-2" />
            <div className="text-xl font-bold text-white mb-1">{userStats.votingPower}</div>
            <div className="text-gray-400 text-sm">Voting Power</div>
          </div>
          <div className="stat-card text-center">
            <CheckCircle className="h-6 w-6 text-green-400 mx-auto mb-2" />
            <div className="text-xl font-bold text-white mb-1">{userStats.proposalsVoted}</div>
            <div className="text-gray-400 text-sm">Proposals Voted</div>
          </div>
          <div className="stat-card text-center">
            <Plus className="h-6 w-6 text-purple-400 mx-auto mb-2" />
            <div className="text-xl font-bold text-white mb-1">{userStats.proposalsCreated}</div>
            <div className="text-gray-400 text-sm">Proposals Created</div>
          </div>
          <div className="stat-card text-center">
            <Users className="h-6 w-6 text-orange-400 mx-auto mb-2" />
            <div className="text-xl font-bold text-white mb-1">Self</div>
            <div className="text-gray-400 text-sm">Delegation</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Proposal</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Manage Delegation</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-dark-300 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedTab === tab.id
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-dark-400'
              }`}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </div>

        {/* Proposals List */}
        <div className="space-y-6">
          {filteredProposals.map((proposal, index) => (
            <motion.div
              key={proposal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card hover:border-primary-500 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    {getStatusIcon(proposal.status)}
                    <h3 className="text-xl font-semibold text-white">{proposal.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(proposal.status)}`}>
                      {proposal.status.toUpperCase()}
                    </span>
                    <span className="text-xs px-2 py-1 bg-dark-400 rounded text-gray-300">
                      {proposal.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{proposal.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <span className="text-gray-400">Proposer:</span>
                      <span className="ml-2 font-mono text-white">{proposal.proposer}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Total Votes:</span>
                      <span className="ml-2 font-semibold text-white">{proposal.totalVotes.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Quorum:</span>
                      <span className={`ml-2 font-semibold ${proposal.totalVotes >= proposal.quorum ? 'text-green-400' : 'text-red-400'}`}>
                        {((proposal.totalVotes / proposal.requiredQuorum) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Voting Progress */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">For: {proposal.votesFor.toLocaleString()}</span>
                      <span className="text-red-400">Against: {proposal.votesAgainst.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-dark-400 rounded-full h-2">
                      <div className="flex h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-green-500" 
                          style={{ width: `${(proposal.votesFor / proposal.totalVotes) * 100}%` }}
                        ></div>
                        <div 
                          className="bg-red-500" 
                          style={{ width: `${(proposal.votesAgainst / proposal.totalVotes) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {proposal.status === 'active' && (
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-yellow-400" />
                        <span className="text-gray-400">{calculateTimeLeft(proposal.endTime)}</span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col space-y-3 mt-6 lg:mt-0 lg:ml-6 lg:w-48">
                  {proposal.status === 'active' && (
                    <>
                      <button className="btn-primary w-full">
                        Vote For
                      </button>
                      <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 w-full">
                        Vote Against
                      </button>
                    </>
                  )}
                  <button className="btn-secondary w-full flex items-center justify-center space-x-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>Discuss</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProposals.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">No proposals found in this category</div>
            <button className="btn-secondary">
              View All Proposals
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Governance;