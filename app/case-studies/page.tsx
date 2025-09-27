export default function CaseStudies() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Case Studies</h1>
        <div className="space-y-8">
          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">TechCorp Increases Revenue by 40%</h2>
            <p className="text-gray-400 mb-4">
              Learn how TechCorp used Spotter.ai to optimize their pricing strategy and increase revenue.
            </p>
            <div className="flex space-x-4 text-sm text-gray-500">
              <span>Industry: Technology</span>
              <span>Size: 500+ employees</span>
              <span>Results: 40% revenue increase</span>
            </div>
          </div>

          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">RetailPlus Reduces Churn by 60%</h2>
            <p className="text-gray-400 mb-4">
              Discover how RetailPlus used predictive analytics to identify at-risk customers.
            </p>
            <div className="flex space-x-4 text-sm text-gray-500">
              <span>Industry: Retail</span>
              <span>Size: 1000+ employees</span>
              <span>Results: 60% churn reduction</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
