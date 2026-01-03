export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="container-wide py-20 sm:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            The Robotics Revolution is Here
          </div>

          {/* Heading */}
          <h1 className="heading-1 mb-6">
            The Definitive Hub for the{' '}
            <span className="text-gradient">Robotics Industry</span>
          </h1>

          {/* Description */}
          <p className="body-large text-dark-300 mb-8 max-w-2xl">
            Unifying news, community, commerce, and resources for robotics
            professionals, hobbyists, and enthusiasts building the future.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary px-6 py-3 text-base">
              Get Early Access
            </button>
            <button className="btn btn-secondary px-6 py-3 text-base">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container-wide py-16 border-t border-dark-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-500 mb-2">
              $38B
            </div>
            <div className="text-sm text-dark-400">
              Market Size by 2035
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-500 mb-2">
              1.4M
            </div>
            <div className="text-sm text-dark-400">
              Projected Robot Units
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-500 mb-2">
              +81.5%
            </div>
            <div className="text-sm text-dark-400">
              YoY Funding Growth
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-500 mb-2">
              2026
            </div>
            <div className="text-sm text-dark-400">
              Inflection Point
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="container-wide py-16">
        <h2 className="heading-2 text-center mb-12">
          Everything You Need in One Platform
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card hover:border-primary-500/50 transition-colors">
            <div className="text-primary-500 text-2xl mb-4">📰</div>
            <h3 className="text-xl font-semibold mb-2">News & Insights</h3>
            <p className="text-dark-400 text-sm">
              Curated robotics news, analysis, and industry coverage from
              experts.
            </p>
          </div>

          <div className="card hover:border-primary-500/50 transition-colors">
            <div className="text-primary-500 text-2xl mb-4">📚</div>
            <h3 className="text-xl font-semibold mb-2">Resources</h3>
            <p className="text-dark-400 text-sm">
              Tutorials, documentation, tools, and learning paths for all skill
              levels.
            </p>
          </div>

          <div className="card hover:border-primary-500/50 transition-colors">
            <div className="text-primary-500 text-2xl mb-4">🛒</div>
            <h3 className="text-xl font-semibold mb-2">Commerce</h3>
            <p className="text-dark-400 text-sm">
              Curated parts marketplace with compatibility info and expert
              recommendations.
            </p>
          </div>

          <div className="card hover:border-primary-500/50 transition-colors">
            <div className="text-primary-500 text-2xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">Community</h3>
            <p className="text-dark-400 text-sm">
              Connect with builders, share projects, and advance your robotics
              career.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container-wide py-12 border-t border-dark-800 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-dark-400 text-sm">
            © 2026 Xebotic. Building the robotics ecosystem.
          </div>
          <div className="flex gap-6 text-sm text-dark-400">
            <a href="#" className="hover:text-primary-500 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-primary-500 transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-primary-500 transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
