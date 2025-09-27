export default function About() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-500 bg-clip-text text-transparent">
            About Spotter.ai
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            We're revolutionizing how businesses leverage artificial intelligence for data analytics and decision making.
          </p>
        </div>

        <div className="space-y-12">
          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              At Spotter.ai, we believe that every business should have access to enterprise-grade AI analytics, 
              regardless of their size or technical expertise. Our mission is to democratize artificial intelligence 
              and make advanced data analytics accessible to everyone.
            </p>
          </div>

          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Founded in 2023 by a team of AI researchers and industry veterans, Spotter.ai emerged from the 
              recognition that traditional analytics tools were failing to keep pace with modern business needs. 
              We set out to create a platform that combines the power of machine learning with intuitive design.
            </p>
          </div>

          <div className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Why Choose Spotter.ai</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary-400">Advanced AI</h3>
                <p className="text-gray-400">
                  Our platform leverages cutting-edge machine learning algorithms to provide insights 
                  that traditional analytics tools simply can't match.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary-400">Easy to Use</h3>
                <p className="text-gray-400">
                  No technical expertise required. Our intuitive interface makes advanced analytics 
                  accessible to business users at all levels.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary-400">Scalable</h3>
                <p className="text-gray-400">
                  From startups to enterprise, our platform scales with your business needs and 
                  grows alongside your data requirements.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary-400">Secure</h3>
                <p className="text-gray-400">
                  Enterprise-grade security ensures your data is protected with industry-leading 
                  encryption and compliance standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
