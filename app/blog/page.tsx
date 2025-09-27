export default function Blog() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Blog</h1>
        <div className="space-y-8">
          <article className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">The Future of AI Analytics</h2>
            <p className="text-gray-400 mb-4">Published on December 15, 2024</p>
            <p className="text-gray-400">
              Exploring the latest trends and innovations in artificial intelligence and data analytics...
            </p>
          </article>

          <article className="glass-morphism rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Getting Started with Machine Learning</h2>
            <p className="text-gray-400 mb-4">Published on December 10, 2024</p>
            <p className="text-gray-400">
              A comprehensive guide to implementing machine learning in your business workflow...
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
