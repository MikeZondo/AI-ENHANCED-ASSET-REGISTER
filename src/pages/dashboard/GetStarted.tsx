import { useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Asset Lifecycle', path: '/dashboard/assets', color: 'from-blue-400 to-blue-600' },
  { label: 'QR Code Center', path: '/dashboard/qrcode', color: 'from-green-400 to-green-600' },
  { label: 'Financial & Depreciation', path: '/dashboard/finance', color: 'from-yellow-400 to-yellow-600' },
  { label: 'Security & Compliance', path: '/dashboard/security', color: 'from-red-400 to-red-600' },
  { label: 'AI Insights', path: '/dashboard/ai', color: 'from-purple-400 to-purple-600' },
];

export default function GetStarted() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Choose a Module</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-4xl">
        {navItems.map((item) => (
          <div
            key={item.path}
            className={`cursor-pointer rounded-2xl p-10 shadow-xl bg-gradient-to-br ${item.color} text-white text-2xl font-semibold flex items-center justify-center hover:scale-105 hover:shadow-2xl transition-transform duration-200`}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
