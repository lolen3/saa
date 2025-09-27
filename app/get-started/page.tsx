import React from 'react'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Zap, Shield, Users, BarChart3 } from 'lucide-react'

const GetStartedPage = () => {
  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description: "Sign up in seconds with just your email address. No credit card required.",
      icon: <Users className="h-8 w-8 text-primary-600" />
    },
    {
      number: "02", 
      title: "Connect Your Data",
      description: "Easily connect your data sources using our pre-built integrations or APIs.",
      icon: <BarChart3 className="h-8 w-8 text-primary-600" />
    },
    {
      number: "03",
      title: "Start Analyzing",
      description: "Begin generating insights immediately with our AI-powered analytics platform.",
      icon: <Zap className="h-8 w-8 text-primary-600" />
    }
  ]

  const benefits = [
    "14-day free trial with full access",
    "No credit card required to start",
    "Setup completed in under 5 minutes",
    "24/7 customer support",
    "Cancel anytime, no commitment",
    "Access to all premium features"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                Start Your AI Analytics Journey
              </h1>
              <p className="text-xl text-primary-100 leading-8 mb-8">
                Join thousands of organizations already using Spotter.ai to make 
                smarter, data-driven decisions. Get started with our free trial today.
              </p>
              
              <ul className="space-y-3 mb-8">
                {benefits.slice(0, 3).map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-primary-100">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Sign Up Form */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Start Free Trial
                </h2>
                <p className="text-primary-100">
                  No credit card required • 14-day trial
                </p>
              </div>
              
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 text-white placeholder-white/70 focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    placeholder="Work Email"
                    className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 text-white placeholder-white/70 focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 text-white placeholder-white/70 focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200"
                  />
                </div>
                
                <div>
                  <select className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 text-white focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200">
                    <option value="" className="text-gray-900">Company Size</option>
                    <option value="1-10" className="text-gray-900">1-10 employees</option>
                    <option value="11-50" className="text-gray-900">11-50 employees</option>
                    <option value="51-200" className="text-gray-900">51-200 employees</option>
                    <option value="201-1000" className="text-gray-900">201-1000 employees</option>
                    <option value="1000+" className="text-gray-900">1000+ employees</option>
                  </select>
                </div>
                
                <div className="flex items-center">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-white/30 rounded bg-white/10"
                    required
                  />
                  <label htmlFor="terms" className="ml-2 block text-sm text-white/90">
                    I agree to the Terms of Service and Privacy Policy
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full group inline-flex items-center justify-center px-6 py-4 text-lg font-semibold text-primary-600 bg-white hover:bg-gray-50 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </form>
              
              <p className="text-center text-sm text-white/70 mt-4">
                Already have an account? 
                <Link href="/login" className="text-white hover:text-white/90 font-medium ml-1">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting started with Spotter.ai is simple. Follow these three easy steps 
              to begin transforming your data into insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-primary-300 transform translate-x-4 -translate-y-1/2"></div>
                )}
                
                <div className="group p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-gray-200/50 hover:border-primary-200 transition-all duration-300 text-center relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>
                  
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl mb-6 mx-auto group-hover:bg-primary-200 transition-colors duration-300 mt-4">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What You Get With Your Trial
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Full access to all Spotter.ai features during your 14-day free trial.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Everything You Need to Get Started
              </h3>
              
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="#signup"
                  className="inline-flex items-center px-6 py-3 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  Start Your Trial Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-400 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Trial Includes:</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Data Processing</span>
                    <span className="text-primary-600 font-bold">Up to 1M points</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Team Members</span>
                    <span className="text-primary-600 font-bold">Up to 25 users</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Dashboards</span>
                    <span className="text-primary-600 font-bold">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">API Calls</span>
                    <span className="text-primary-600 font-bold">100K/month</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Support</span>
                    <span className="text-primary-600 font-bold">Priority</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Need Help Getting Started?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Our team is here to help you succeed. Get personalized onboarding 
            and support throughout your trial.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50">
              <Shield className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Guided Setup
              </h3>
              <p className="text-gray-600">
                Step-by-step guidance to get your first dashboard up and running
              </p>
            </div>
            
            <div className="p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Personal Onboarding
              </h3>
              <p className="text-gray-600">
                One-on-one sessions with our customer success team
              </p>
            </div>
            
            <div className="p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50">
              <BarChart3 className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Best Practices
              </h3>
              <p className="text-gray-600">
                Learn industry best practices from our analytics experts
              </p>
            </div>
          </div>
          
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 hover:border-primary-300 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Contact Support Team
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default GetStartedPage