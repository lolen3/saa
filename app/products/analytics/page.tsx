import Link from 'next/link'
import { BarChart3, TrendingUp, Zap, Shield } from 'lucide-react'

export default function Analytics() {
  return (
    <div className="pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            AI Analytics
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transform raw data into actionable insights with our advanced AI-powered analytics platform. 
            Make data-driven decisions faster and more accurately than ever before.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Advanced Analytics Engine</h2>
            <p className="text-gray-400 text-lg mb-6">
              Our AI analytics platform processes millions of data points in real-time, 
              uncovering patterns and trends that traditional analytics tools miss.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-300">
                <TrendingUp className="w-5 h-5 text-primary-400 mr-3" />
                Real-time trend analysis and forecasting
              </li>
              <li className="flex items-center text-gray-300">
                <Zap className="w-5 h-5 text-primary-400 mr-3" />
                Automated anomaly detection
              </li>
              <li className="flex items-center text-gray-300">
                <Shield className="w-5 h-5 text-primary-400 mr-3" />
                Enterprise-grade security and compliance
              </li>
            </ul>
          </div>
          <div className="glass-morphism rounded-xl p-8">
            <BarChart3 className="w-16 h-16 text-primary-400 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Key Features</h3>
            <ul className="space-y-3 text-gray-400">
              <li>• Predictive Analytics & Forecasting</li>
              <li>• Interactive Dashboards</li>
              <li>• Custom Report Generation</li>
              <li>• API Integration</li>
              <li>• Multi-source Data Connections</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium rounded-lg hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Start Your Free Trial
          </Link>
        </div>
      </div>
    </div>
  )
}
