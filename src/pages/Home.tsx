import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Hammer, 
  Coins, 
  Globe, 
  Shield, 
  Leaf, 
  TrendingUp,
  Users,
  Zap,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Hammer,
      title: 'LST Builder',
      description: 'Create custom LSTs with tailored reward mechanisms and tokenomics for your app',
      color: 'text-orange-400'
    },
    {
      icon: Globe,
      title: 'Cross-Chain Staking',
      description: 'Support for Ethereum, Polygon, Solana and more blockchains',
      color: 'text-blue-400'
    },
    {
      icon: Coins,
      title: 'Automated Rewards',
      description: 'Smart contract-based reward distribution with customizable rules',
      color: 'text-yellow-400'
    },
    {
      icon: Users,
      title: 'Governance Portal',
      description: 'Community-driven decisions through token holder voting',
      color: 'text-purple-400'
    },
    {
      icon: Leaf,
      title: 'Green Staking',
      description: 'Carbon-neutral LST tier powered by renewable energy partnerships',
      color: 'text-green-400'
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'Audited smart contracts with full on-chain transparency',
      color: 'text-red-400'
    }
  ];

  const stats = [
    { label: 'Total Value Locked', value: '$12.5M', change: '+23%' },
    { label: 'Active LSTs', value: '47', change: '+12%' },
    { label: 'Unique Stakers', value: '2,834', change: '+18%' },
    { label: 'Rewards Distributed', value: '$890K', change: '+31%' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                <span className="text-gradient">Forge</span> Your Own
                <br />
                Liquid Staking Tokens
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Enable your app to create custom LSTs that drive user engagement, 
                loyalty, and sustainable tokenomics across multiple blockchains.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/create" className="btn-primary inline-flex items-center space-x-2">
                  <Hammer className="h-5 w-5" />
                  <span>Start Building</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/stake" className="btn-secondary inline-flex items-center space-x-2">
                  <Coins className="h-5 w-5" />
                  <span>Explore LSTs</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Animation Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-16 h-16 bg-primary-500/20 rounded-full blur-xl"></div>
        </div>
        <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 bg-blue-500/20 rounded-full blur-xl"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-dark-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 mb-1">{stat.label}</div>
                <div className="text-green-400 text-sm font-medium">{stat.change}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Powerful Features for <span className="text-gradient">Modern DeFi</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to create, manage, and optimize liquid staking tokens for your application.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card hover:border-primary-500 transition-all duration-300 group"
                >
                  <div className={`${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="card glow-effect"
          >
            <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Ready to Start Forging?</h2>
            <p className="text-gray-300 mb-8">
              Join the future of liquid staking and create tokens that power your ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create" className="btn-primary">
                Create Your First LST
              </Link>
              <Link to="/dashboard" className="btn-secondary">
                View Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;