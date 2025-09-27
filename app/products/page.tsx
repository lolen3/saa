import React from 'react'
import Link from 'next/link'
import { BarChart3, Brain, Monitor, Zap, ArrowRight, CheckCircle } from 'lucide-react'

const ProductsPage = () => {
  const products = [
    {
      icon: <BarChart3 className="h-12 w-12 text-blue-600" />,
      name: "AI Analytics",
      href: "/products/analytics",
      description: "Advanced AI-powered analytics platform for real-time data insights",
      features: [
        "Real-time data processing",
        "Machine learning algorithms",
        "Interactive dashboards",
        "Custom visualizations"
      ],
      tag: "Core Platform"
    },
    {
      icon: <Brain className="h-12 w-12 text-purple-600" />,
      name: "Data Intelligence",
      href: "/products/intelligence",
      description: "Smart data processing and automated insights generation",
      features: [
        "Automated pattern recognition",
        "Anomaly detection",
        "Trend analysis",
        "Smart recommendations"
      ],
      tag: "AI-Powered"
    },
    {
      icon: <Zap className="h-12 w-12 text-green-600" />,
      name: "Predictive Models",
      href: "/products/predictions",
      description: "Machine learning prediction tools for future trend analysis",
      features: [
        "Forecast modeling",
        "Risk assessment",
        "Scenario planning",
        "Confidence intervals"
      ],
      tag: "Advanced ML"
    },
    {
      icon: <Monitor className="h-12 w-12 text-orange-600" />,
      name: "Real-time Monitoring",
      href: "/products/monitoring",
      description: "Live data monitoring dashboard with intelligent alerts",
      features: [
        "Live data streams",
        "Custom alerts",
        "Performance metrics",
        "System health monitoring"
      ],
      tag: "Real-time"
    }
  ]

  const capabilities = [
    "Process 10M+ data points per second",
    "99.9% uptime SLA with enterprise-grade reliability",
    "Advanced machine learning algorithms",
    "Real-time streaming analytics",
    "Custom model training and deployment",
    "Multi-cloud deployment options"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Powerful AI Products
          </h1>
          <p className="text-xl text-primary-100 max-w-4xl mx-auto leading-8">
            Comprehensive suite of AI-powered analytics tools designed to transform 
            how you understand and act on your data.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Product Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each product is designed to work seamlessly together, providing a complete 
              analytics ecosystem for your organization.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-gray-200/50 hover:border-primary-200 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full">
                    {product.tag}
                  </span>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-center w-20 h-20 bg-gray-100 rounded-xl mb-6">
                    {product.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={product.href}
                    className="group/link inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/link:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Enterprise-Grade Platform
              </h2>
              <p className="text-xl text-gray-600 leading-8 mb-8">
                Built for scale, security, and performance. Our platform handles the most 
                demanding analytics workloads while maintaining the simplicity your team needs.
              </p>

              <ul className="space-y-4">
                {capabilities.map((capability, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 leading-relaxed">{capability}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/get-started"
                  className="inline-flex items-center px-6 py-3 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-400 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Processing Speed</span>
                    <span className="text-primary-600 font-bold">10M+ ops/sec</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-600 to-purple-600 h-2 rounded-full w-full"></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Uptime</span>
                    <span className="text-green-600 font-bold">99.9%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full w-11/12"></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Accuracy</span>
                    <span className="text-blue-600 font-bold">98.7%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-600 h-2 rounded-full w-10/12"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Seamless Integrations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Connect with your existing tools and platforms. Our APIs and pre-built 
            integrations make setup fast and easy.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[
              'Salesforce', 'AWS', 'Google Cloud', 'Microsoft', 'Snowflake', 'Tableau',
              'PowerBI', 'Slack', 'Jira', 'GitHub', 'Docker', 'Kubernetes'
            ].map((integration, index) => (
              <div key={index} className="h-12 bg-gray-300 rounded-lg flex items-center justify-center">
                <span className="font-semibold text-gray-600 text-sm">{integration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Analytics?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Experience the power of AI-driven analytics. Start your free trial today 
            and see the difference our products can make.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-started"
              className="group inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            
            <Link
              href="/demo"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 hover:border-primary-300 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductsPage