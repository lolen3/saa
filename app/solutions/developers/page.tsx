export default function Developers() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Developer Tools
          </h1>
          <p className="text-xl text-gray-400">
            Powerful APIs and SDKs for developers. Integrate AI analytics into any application with ease.
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Developer-First Approach</h2>
            <p className="text-gray-400 text-lg">
              RESTful APIs, GraphQL, webhooks, and comprehensive SDKs for Python, JavaScript, Java, and more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-primary-400">Complete APIs</h3>
              <p className="text-gray-400">Full-featured REST and GraphQL APIs with real-time capabilities.</p>
            </div>
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-purple-400">Rich Documentation</h3>
              <p className="text-gray-400">Comprehensive docs, code examples, and interactive API explorer.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
