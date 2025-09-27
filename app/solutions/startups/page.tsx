export default function Startups() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Solutions for Startups
          </h1>
          <p className="text-xl text-gray-400">
            Scale your startup with AI-powered analytics. Get enterprise-grade tools at startup-friendly prices.
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Grow Faster with Data</h2>
            <p className="text-gray-400 text-lg">
              Make data-driven decisions from day one. Our startup package includes everything you need to understand your customers, optimize your product, and scale efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-primary-400">Quick Setup</h3>
              <p className="text-gray-400">Get up and running in minutes, not weeks. No complex configurations required.</p>
            </div>
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-purple-400">Startup Pricing</h3>
              <p className="text-gray-400">Special rates for early-stage companies. Scale pricing as you grow.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
