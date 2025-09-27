export default function Docs() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Documentation</h1>
        <div className="glass-morphism rounded-xl p-8">
          <p className="text-gray-400 text-lg mb-6">
            Comprehensive guides, API references, and tutorials to help you get the most out of Spotter.ai.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Quick Start Guide</h3>
              <p className="text-gray-400 text-sm">Get up and running in 5 minutes</p>
            </div>
            <div className="border border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold mb-2">API Reference</h3>
              <p className="text-gray-400 text-sm">Complete API documentation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
