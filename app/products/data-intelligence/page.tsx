import Link from 'next/link'
import { Database, Search, Filter, Layers } from 'lucide-react'

export default function DataIntelligence() {
  return (
    <div className="pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Data Intelligence
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transform complex data into clear insights with our intelligent data processing engine. 
            Connect, clean, and analyze data from any source.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="glass-morphism rounded-xl p-8">
            <Database className="w-12 h-12 text-primary-400 mb-6" />
            <h3 className="text-xl font-semibold mb-4">Data Integration</h3>
            <p className="text-gray-400 mb-4">
              Connect to 100+ data sources including databases, APIs, files, and cloud services.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Real-time data sync</li>
              <li>• Batch processing</li>
              <li>• Schema mapping</li>
            </ul>
          </div>

          <div className="glass-morphism rounded-xl p-8">
            <Filter className="w-12 h-12 text-purple-400 mb-6" />
            <h3 className="text-xl font-semibold mb-4">Data Cleaning</h3>
            <p className="text-gray-400 mb-4">
              Automated data quality checks and cleaning processes to ensure accurate analysis.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Duplicate detection</li>
              <li>• Missing value handling</li>
              <li>• Outlier identification</li>
            </ul>
          </div>

          <div className="glass-morphism rounded-xl p-8">
            <Search className="w-12 h-12 text-green-400 mb-6" />
            <h3 className="text-xl font-semibold mb-4">Smart Discovery</h3>
            <p className="text-gray-400 mb-4">
              AI-powered pattern recognition to discover hidden insights in your data.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Correlation analysis</li>
              <li>• Trend identification</li>
              <li>• Anomaly detection</li>
            </ul>
          </div>
        </div>

        <div className="glass-morphism rounded-xl p-8 mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Enterprise Ready</h2>
              <p className="text-gray-400 mb-6">
                Built for scale with enterprise-grade security, compliance, and performance.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <Layers className="w-5 h-5 text-primary-400 mr-3" />
                  Multi-tenant architecture
                </li>
                <li className="flex items-center text-gray-300">
                  <Database className="w-5 h-5 text-primary-400 mr-3" />
                  Petabyte-scale processing
                </li>
                <li className="flex items-center text-gray-300">
                  <Search className="w-5 h-5 text-primary-400 mr-3" />
                  Advanced search capabilities
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary-400">99.9%</div>
                  <div className="text-sm text-gray-400">Uptime SLA</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">&lt;100ms</div>
                  <div className="text-sm text-gray-400">Query Response</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">10PB+</div>
                  <div className="text-sm text-gray-400">Data Processed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-400">24/7</div>
                  <div className="text-sm text-gray-400">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium rounded-lg hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Get Started with Data Intelligence
          </Link>
        </div>
      </div>
    </div>
  )
}
