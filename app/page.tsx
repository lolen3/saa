import Link from 'next/link'
import { ArrowRight, BarChart3, Brain, Database } from 'lucide-react'

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-purple-900/20" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
              AI-Powered Analytics Platform
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-4xl mx-auto leading-relaxed">
              Transform your data into actionable insights with our advanced machine learning tools and analytics platform. 
              Make data-driven decisions faster than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <button className="px-8 py-4 rounded-lg border border-gray-600 text-gray-300 hover:bg-white/5 hover:border-gray-500 transition-all duration-200">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for Modern Teams
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to turn raw data into strategic advantage
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-morphism rounded-xl p-8 hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Advanced Analytics</h3>
              <p className="text-gray-400">
                Dive deep into your data with sophisticated analytics tools that reveal hidden patterns and trends.
              </p>
            </div>

            <div className="glass-morphism rounded-xl p-8 hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Machine Learning</h3>
              <p className="text-gray-400">
                Leverage cutting-edge ML algorithms to predict trends and automate decision-making processes.
              </p>
            </div>

            <div className="glass-morphism rounded-xl p-8 hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center mb-6">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Data Intelligence</h3>
              <p className="text-gray-400">
                Connect, clean, and analyze data from multiple sources with our intelligent data processing engine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Data?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of companies already using Spotter.ai to make smarter decisions.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Get Started Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
