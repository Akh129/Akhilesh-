import ToolCard from "./ToolCard";

const networkTools = [
  {
    title: "Port Scanner",
    description: "Advanced network port scanning tool for identifying open ports and services running on target systems.",
    category: "Network Security"
  },
  {
    title: "Network Analyzer",
    description: "Real-time network traffic analysis and packet inspection for detecting anomalies and threats.",
    category: "Network Security"
  },
  {
    title: "DNS Lookup",
    description: "Comprehensive DNS query tool for domain information, records, and security analysis.",
    category: "Network Security"
  },
  {
    title: "IP Geolocation",
    description: "Track and analyze IP addresses with detailed geolocation data and threat intelligence.",
    category: "Network Security"
  }
];

const encryptionTools = [
  {
    title: "AES Encryption",
    description: "Military-grade AES-256 encryption for securing sensitive data and communications.",
    category: "Encryption"
  },
  {
    title: "Hash Generator",
    description: "Generate secure cryptographic hashes using SHA-256, SHA-512, and other algorithms.",
    category: "Encryption"
  },
  {
    title: "SSL/TLS Checker",
    description: "Verify SSL/TLS certificates, check expiration dates, and analyze security configurations.",
    category: "Encryption"
  },
  {
    title: "File Encryptor",
    description: "Secure file encryption and decryption with multiple encryption standards support.",
    category: "Encryption"
  }
];

const vulnerabilityTools = [
  {
    title: "Vulnerability Scanner",
    description: "Automated scanning for known vulnerabilities, misconfigurations, and security weaknesses.",
    category: "Vulnerability Assessment"
  },
  {
    title: "SQL Injection Tester",
    description: "Test web applications for SQL injection vulnerabilities and database security issues.",
    category: "Vulnerability Assessment"
  },
  {
    title: "XSS Detector",
    description: "Identify cross-site scripting vulnerabilities in web applications and APIs.",
    category: "Vulnerability Assessment"
  },
  {
    title: "Security Audit",
    description: "Comprehensive security audit tool for evaluating overall system security posture.",
    category: "Vulnerability Assessment"
  }
];

const passwordTools = [
  {
    title: "Password Generator",
    description: "Generate strong, cryptographically secure passwords with customizable complexity.",
    category: "Password Security"
  },
  {
    title: "Password Strength Checker",
    description: "Analyze password strength and get recommendations for improving security.",
    category: "Password Security"
  },
  {
    title: "Breach Checker",
    description: "Check if your credentials have been compromised in known data breaches.",
    category: "Password Security"
  },
  {
    title: "2FA Authenticator",
    description: "Two-factor authentication management and secure token generation.",
    category: "Password Security"
  }
];

export default function ToolsSection() {
  return (
    <section id="tools" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Security <span className="text-cyan-400">Tools</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive suite of professional cybersecurity tools for all your security needs
          </p>
        </div>

        {/* Network Security Tools */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-cyan-400 mr-4"></span>
            Network Security Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {networkTools.map((tool, index) => (
              <ToolCard key={index} {...tool} />
            ))}
          </div>
        </div>

        {/* Encryption & Privacy Tools */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-cyan-400 mr-4"></span>
            Encryption & Privacy Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {encryptionTools.map((tool, index) => (
              <ToolCard key={index} {...tool} />
            ))}
          </div>
        </div>

        {/* Vulnerability Assessment Tools */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-cyan-400 mr-4"></span>
            Vulnerability Assessment Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vulnerabilityTools.map((tool, index) => (
              <ToolCard key={index} {...tool} />
            ))}
          </div>
        </div>

        {/* Password & Authentication Tools */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-cyan-400 mr-4"></span>
            Password & Authentication Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {passwordTools.map((tool, index) => (
              <ToolCard key={index} {...tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
