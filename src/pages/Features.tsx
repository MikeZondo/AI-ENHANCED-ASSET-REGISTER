const features = [
  {
    title: "QR Code Integration",
    description: "Generate and scan QR codes for instant asset identification and tracking"
  },
  {
    title: "AI-Powered Analytics",
    description: "Intelligent insights and predictive maintenance recommendations"
  },
  {
    title: "Automated Depreciation",
    description: "Standards-compliant depreciation calculations with real-time updates"
  },
  {
    title: "Security & Compliance",
    description: "Role-based access control with comprehensive audit trails"
  },
  {
    title: "Centralized Management",
    description: "Complete asset lifecycle tracking from acquisition to disposal"
  },
  {
    title: "Real-time Updates",
    description: "Instant synchronization across departments and locations"
  }
];

const Features = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold mb-4">Powerful Features</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, idx) => (
        <div key={idx} className="p-4 rounded-lg shadow bg-white">
          <div className="font-bold text-lg mb-2">{feature.title}</div>
          <div className="text-gray-600">{feature.description}</div>
        </div>
      ))}
    </div>
  </div>
);

export default Features;
