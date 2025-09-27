import Link from 'next/link'
import { Check, Star } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: 29,
      description: "Perfect for small teams getting started",
      features: [
        "Basic AI Analytics",
        "10GB Data Storage",
        "Email Support",
        "5 Team Members",
        "Basic Integrations"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: 99,
      description: "Ideal for growing businesses",
      features: [
        "Advanced AI Analytics", 
        "100GB Data Storage",
        "Priority Support",
        "Unlimited Team Members",
        "Custom Integrations",
        "Advanced Reporting",
        "API Access"
      ],
      popular: true
    },
    {
      name: "Enterprise", 
      price: 299,
      description: "For large organizations with complex needs",
      features: [
        "Full AI Suite",
        "Unlimited Storage", 
        "24/7 Dedicated Support",
        "Custom Development",
        "On-premise Deployment",
        "Advanced Security",
        "Training & Onboarding",
        "SLA Guarantee"
      ],
      popular: false
    }
  ]

  return (
    <div className="pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the plan that fits your needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`glass-morphism rounded-xl p-8 relative ${
                plan.popular ? 'border-2 border-primary-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-2" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="text-4xl font-bold mb-2">
                  ${plan.price}
                  <span className="text-lg text-gray-400 font-normal">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-primary-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`block w-full text-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white hover:from-primary-600 hover:to-purple-700 transform hover:scale-105'
                    : 'border border-gray-600 text-gray-300 hover:bg-white/5 hover:border-gray-500'
                }`}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex justify-center space-x-8 text-sm text-gray-500">
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
            <span>✓ 99.9% uptime SLA</span>
          </div>
        </div>
      </div>
    </div>
  )
}
