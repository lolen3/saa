export default function Enterprise() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            Enterprise Solutions
          </h1>
          <p className="text-xl text-gray-400">
            Enterprise-grade AI analytics with the security, compliance, and scalability your organization demands.
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Built for Enterprise Scale</h2>
            <p className="text-gray-400 text-lg">
              Handle petabytes of data with enterprise-grade security, compliance certifications, and 24/7 dedicated support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-primary-400">Security First</h3>
              <p className="text-gray-400">SOC 2, HIPAA, GDPR compliant with end-to-end encryption.</p>
            </div>
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-purple-400">Custom Deployment</h3>
              <p className="text-gray-400">On-premise, cloud, or hybrid deployments to meet your requirements.</p>
            </div>
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-green-400">Dedicated Support</h3>
              <p className="text-gray-400">24/7 dedicated support team with guaranteed SLAs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
