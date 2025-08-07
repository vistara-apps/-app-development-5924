import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Hammer, 
  Settings, 
  Coins, 
  TrendingUp, 
  Leaf,
  Info,
  ChevronRight,
  CheckCircle
} from 'lucide-react';

const CreateLST = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    appName: '',
    appDescription: '',
    tokenName: '',
    tokenSymbol: '',
    chain: 'ethereum',
    rewardType: 'yield',
    apy: '',
    stakingDuration: '30',
    distributionRules: {
      stakers: 50,
      burn: 20,
      development: 30
    },
    isGreenTier: false,
    maxSupply: '',
    minStakeAmount: ''
  });

  const steps = [
    { id: 1, name: 'App Details', icon: Settings },
    { id: 2, name: 'Token Configuration', icon: Coins },
    { id: 3, name: 'Reward Setup', icon: TrendingUp },
    { id: 4, name: 'Deploy', icon: Hammer }
  ];

  const chains = [
    { id: 'ethereum', name: 'Ethereum', fee: '2.5%' },
    { id: 'polygon', name: 'Polygon', fee: '2.0%' },
    { id: 'arbitrum', name: 'Arbitrum', fee: '2.2%' },
    { id: 'base', name: 'Base', fee: '2.1%' },
    { id: 'optimism', name: 'Optimism', fee: '2.3%' }
  ];

  const rewardTypes = [
    { id: 'yield', name: 'Yield Rewards', description: 'Traditional staking yields' },
    { id: 'assets', name: 'In-Game Assets', description: 'NFTs, items, or currency' },
    { id: 'discounts', name: 'Discounts', description: 'Platform fee reductions' },
    { id: 'access', name: 'Premium Access', description: 'Exclusive features or content' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDistributionChange = (field: string, value: number) => {
    const newRules = { ...formData.distributionRules, [field]: value };
    const total = Object.values(newRules).reduce((sum, val) => sum + val, 0);
    
    if (total <= 100) {
      setFormData(prev => ({
        ...prev,
        distributionRules: newRules
      }));
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                App Name
              </label>
              <input
                type="text"
                value={formData.appName}
                onChange={(e) => handleInputChange('appName', e.target.value)}
                className="input-field w-full"
                placeholder="Enter your app name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                App Description
              </label>
              <textarea
                value={formData.appDescription}
                onChange={(e) => handleInputChange('appDescription', e.target.value)}
                className="input-field w-full h-24 resize-none"
                placeholder="Describe your app and its purpose"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Blockchain Network
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {chains.map((chain) => (
                  <div
                    key={chain.id}
                    onClick={() => handleInputChange('chain', chain.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      formData.chain === chain.id
                        ? 'border-primary-500 bg-primary-500/10'
                        : 'border-dark-400 hover:border-dark-300'
                    }`}
                  >
                    <div className="font-medium text-white">{chain.name}</div>
                    <div className="text-sm text-gray-400">Fee: {chain.fee}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Token Name
                </label>
                <input
                  type="text"
                  value={formData.tokenName}
                  onChange={(e) => handleInputChange('tokenName', e.target.value)}
                  className="input-field w-full"
                  placeholder="e.g., GameFi Rewards"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Token Symbol
                </label>
                <input
                  type="text"
                  value={formData.tokenSymbol}
                  onChange={(e) => handleInputChange('tokenSymbol', e.target.value.toUpperCase())}
                  className="input-field w-full"
                  placeholder="e.g., GFR"
                  maxLength={5}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Max Supply
                </label>
                <input
                  type="number"
                  value={formData.maxSupply}
                  onChange={(e) => handleInputChange('maxSupply', e.target.value)}
                  className="input-field w-full"
                  placeholder="e.g., 1000000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Minimum Stake Amount
                </label>
                <input
                  type="number"
                  value={formData.minStakeAmount}
                  onChange={(e) => handleInputChange('minStakeAmount', e.target.value)}
                  className="input-field w-full"
                  placeholder="e.g., 100"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
              <Leaf className="h-5 w-5 text-green-400 flex-shrink-0" />
              <div className="flex-1">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isGreenTier}
                    onChange={(e) => handleInputChange('isGreenTier', e.target.checked)}
                    className="rounded border-green-500 text-green-500 focus:ring-green-500"
                  />
                  <span className="text-green-400 font-medium">Enable Green Staking Tier</span>
                </label>
                <p className="text-sm text-green-300 mt-1">
                  Carbon-neutral option with 1% premium fee
                </p>
              </div>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Reward Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {rewardTypes.map((type) => (
                  <div
                    key={type.id}
                    onClick={() => handleInputChange('rewardType', type.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      formData.rewardType === type.id
                        ? 'border-primary-500 bg-primary-500/10'
                        : 'border-dark-400 hover:border-dark-300'
                    }`}
                  >
                    <div className="font-medium text-white">{type.name}</div>
                    <div className="text-sm text-gray-400">{type.description}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Target APY (%)
                </label>
                <input
                  type="number"
                  value={formData.apy}
                  onChange={(e) => handleInputChange('apy', e.target.value)}
                  className="input-field w-full"
                  placeholder="e.g., 12.5"
                  step="0.1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Minimum Staking Duration (days)
                </label>
                <select
                  value={formData.stakingDuration}
                  onChange={(e) => handleInputChange('stakingDuration', e.target.value)}
                  className="input-field w-full"
                >
                  <option value="7">7 days</option>
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                  <option value="180">180 days</option>
                  <option value="365">365 days</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-4">
                Reward Distribution Rules
              </label>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Stakers</span>
                    <span>{formData.distributionRules.stakers}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.distributionRules.stakers}
                    onChange={(e) => handleDistributionChange('stakers', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Token Burn</span>
                    <span>{formData.distributionRules.burn}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.distributionRules.burn}
                    onChange={(e) => handleDistributionChange('burn', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Development</span>
                    <span>{formData.distributionRules.development}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.distributionRules.development}
                    onChange={(e) => handleDistributionChange('development', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div className="text-sm text-gray-400">
                  Total: {Object.values(formData.distributionRules).reduce((sum, val) => sum + val, 0)}%
                </div>
              </div>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Ready to Deploy</h3>
              <p className="text-gray-400">Review your LST configuration before deployment</p>
            </div>
            
            <div className="card">
              <h4 className="font-semibold text-white mb-4">LST Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">App:</span>
                  <span className="ml-2 text-white">{formData.appName}</span>
                </div>
                <div>
                  <span className="text-gray-400">Token:</span>
                  <span className="ml-2 text-white">{formData.tokenName} ({formData.tokenSymbol})</span>
                </div>
                <div>
                  <span className="text-gray-400">Chain:</span>
                  <span className="ml-2 text-white capitalize">{formData.chain}</span>
                </div>
                <div>
                  <span className="text-gray-400">Target APY:</span>
                  <span className="ml-2 text-green-400">{formData.apy}%</span>
                </div>
                <div>
                  <span className="text-gray-400">Reward Type:</span>
                  <span className="ml-2 text-white capitalize">{formData.rewardType}</span>
                </div>
                <div>
                  <span className="text-gray-400">Green Tier:</span>
                  <span className="ml-2 text-white">{formData.isGreenTier ? 'Enabled' : 'Disabled'}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-medium text-yellow-400 mb-1">Deployment Fees</h5>
                  <ul className="text-sm text-yellow-300 space-y-1">
                    <li>• Contract deployment: ~$50-200 (gas fees)</li>
                    <li>• Platform fee: 2.5% on staking rewards</li>
                    {formData.isGreenTier && <li>• Green tier premium: +1%</li>}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Your LST</h1>
          <p className="text-gray-400">Build a custom Liquid Staking Token for your app</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <React.Fragment key={step.id}>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                  isActive 
                    ? 'bg-primary-500 text-white' 
                    : isCompleted 
                    ? 'bg-green-500 text-white'
                    : 'bg-dark-300 text-gray-400'
                }`}>
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Form Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="card mb-8"
        >
          {renderStepContent()}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`btn-secondary ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Previous
          </button>
          
          <button
            onClick={currentStep === 4 ? () => console.log('Deploy LST', formData) : nextStep}
            className="btn-primary"
          >
            {currentStep === 4 ? 'Deploy LST' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateLST;