import Link from 'next/link'
import { Brain, Cpu, Database, Code } from 'lucide-react'

export default function MLTools() {
  return (
    <div className="pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Machine Learning Tools
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive machine learning toolkit designed for modern data scientists and developers. 
            Build, train, and deploy ML models with ease.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Brain className="w-12 h-12 text-primary-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Neural Networks</h3>
            <p className="text-gray-400 text-sm">Advanced deep learning capabilities</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Cpu className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">AutoML</h3>
            <p className="text-gray-400 text-sm">Automated model selection and tuning</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Database className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Data Pipeline</h3>
            <p className="text-gray-400 text-sm">Streamlined data processing workflows</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Code className="w-12 h-12 text-orange-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Model APIs</h3>
            <p className="text-gray-400 text-sm">Easy deployment and integration</p>
          </div>
        </div>

        <div className="glass-morphism rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Supported Algorithms</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-primary-400">Classification</h3>
              <ul className="text-gray-400 space-y-1">
                <li>• Random Forest</li>
                <li>• Support Vector Machines</li>
                <li>• Gradient Boosting</li>
                <li>• Neural Networks</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-purple-400">Regression</h3>
              <ul className="text-gray-400 space-y-1">
                <li>• Linear Regression</li>
                <li>• Polynomial Regression</li>
                <li>• Ridge & Lasso</li>
                <li>• XGBoost</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-green-400">Clustering</h3>
              <ul className="text-gray-400 space-y-1">
                <li>• K-Means</li>
                <li>• DBSCAN</li>
                <li>• Hierarchical</li>
                <li>• Gaussian Mixture</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium rounded-lg hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Explore ML Tools
          </Link>
        </div>
      </div>
    </div>
  )
}
