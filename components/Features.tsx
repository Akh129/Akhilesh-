export default function Features() {
  const features = [
    {
      title: "Real-Time Monitoring",
      description: "Continuous security monitoring with instant alerts for potential threats and vulnerabilities."
    },
    {
      title: "Advanced Analytics",
      description: "Deep insights into security metrics with comprehensive reporting and visualization tools."
    },
    {
      title: "Automated Scanning",
      description: "Schedule automated security scans and assessments to maintain continuous protection."
    },
    {
      title: "Compliance Ready",
      description: "Meet industry standards and regulatory requirements with built-in compliance tools."
    },
    {
      title: "API Integration",
      description: "Seamlessly integrate with your existing security infrastructure via RESTful APIs."
    },
    {
      title: "Expert Support",
      description: "24/7 access to cybersecurity experts for guidance and incident response."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-cyan-400">CyberSec Tools</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Enterprise-grade security features designed for modern threat landscapes
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-cyan-900/30 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              {/* Number Badge */}
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-6">
                <span className="text-cyan-400 font-bold text-xl">{index + 1}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Secure Your Infrastructure?
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of security professionals using CyberSec Tools to protect their digital assets
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              Get Started
            </a>
            <a
              href="#tools"
              className="px-8 py-4 bg-transparent border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-semibold rounded-lg transition-all duration-300"
            >
              View All Tools
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
