import React from 'react'
import Link from 'next/link'
import { Building2, Users, Code, Heart, ArrowRight, CheckCircle } from 'lucide-react'

const SolutionsPage = () => {
  const solutions = [
    {
      icon: <Building2 className="h-12 w-12 text-blue-600" />,
      name: "Enterprise",
      href: "/solutions/enterprise",
      description: "Comprehensive AI analytics for large-scale organizations with enterprise-grade security and support.",
      features: [
        "Unlimited data processing",
        "Advanced security & compliance",
        "24/7 dedicated support",
        "Custom integrations",
        "On-premise deployment options"
      ],
      tag: "Most Popular"
    },
    {
      icon: <Users className="h-12 w-12 text-green-600" />,
      name: "Small Business",
      href: "/solutions/small-business",
      description: "Affordable AI analytics tailored for growing businesses and startups.",
      features: [
        "Easy setup & onboarding",
        "Cost-effective pricing",
        "Essential analytics features",
        "Email & chat support",
        "Cloud-based deployment"
      ],
      tag: "Best Value"
    },
    {
      icon: <Code className="h-12 w-12 text-purple-600" />,
      name: "Developers",
      href: "/solutions/developers",
      description: "Powerful APIs and tools for developers building AI-powered applications.",
      features: [
        "RESTful APIs & SDKs",
        "Comprehensive documentation",
        "Developer sandbox",
        "Community support",
        "Flexible deployment options"
      ],
      tag: "Developer Friendly"
    },
    {
      icon: <Heart className="h-12 w-12 text-red-600" />,
      name: "Healthcare",
      href: "/solutions/healthcare",
      description: "HIPAA-compliant AI analytics designed specifically for healthcare organizations.",
      features: [
        "HIPAA compliance",
        "Medical data processing",
        "Patient analytics",
        "Healthcare integrations",
        "Secure data handling"
      ],
      tag: "Industry Specific"
    }
  ]

  const industries = [
    { name: "Financial Services", count: "150+" },
    { name: "Healthcare", count: "120+" },
    { name: "Retail & E-commerce", count: "200+" },
    { name: "Manufacturing", count: "80+" },
    { name: "Technology", count: "250+" },
    { name: "Education", count: "90+" }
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
            Solutions for Every Need
          </h1>
          <p className="text-xl text-primary-100 max-w-4xl mx-auto leading-8">
            Whether you're a startup, enterprise, or industry-specific organization, 
            we have the perfect AI analytics solution tailored to your unique requirements.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From small teams to large enterprises, we have solutions designed 
              to meet your specific needs and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl border border-gray-200/50 hover:border-primary-200 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full">
                    {solution.tag}
                  </span>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-center w-20 h-20 bg-gray-100 rounded-xl mb-6 group-hover:bg-primary-50 transition-colors duration-300">
                    {solution.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {solution.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {solution.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={solution.href}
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

      {/* Industries Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted Across Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Organizations across every major industry rely on Spotter.ai 
              for their critical analytics needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl border border-gray-200/50 hover:border-primary-200 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {industry.count}
                </div>
                <div className="text-sm font-medium text-gray-700">
                  {industry.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
            </div>
            
            <div className="relative">
              <h2 className="text-4xl font-bold mb-6">
                Success Stories
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                See how organizations like yours have transformed their operations 
                with AI-powered analytics.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div>
                  <div className="text-4xl font-bold text-white mb-2">300%</div>
                  <div className="text-primary-100">Faster Insights</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">$2.5M</div>
                  <div className="text-primary-100">Cost Savings</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-2">95%</div>
                  <div className="text-primary-100">User Adoption</div>
                </div>
              </div>
              
              <Link
                href="/case-studies"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold text-primary-600 bg-white hover:bg-gray-50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Read Case Studies
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Find Your Perfect Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Let us help you choose the right AI analytics solution for your organization's 
            unique needs and goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-started"
              className="group inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 hover:border-primary-300 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Speak with Expert
            </Link>
          </div>
          
          <p className="text-sm text-gray-500 mt-6">
            Free consultation • Custom recommendations • No commitment required
          </p>
        </div>
      </section>
    </div>
  )
}

export default SolutionsPage