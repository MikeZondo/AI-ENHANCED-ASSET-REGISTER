import DashboardStats from "./DashboardStats";
import AssetTable from "./AssetTable";
import QRCodeGenerator from "../QRCode/QRCodeGenerator";
import DepreciationChart from "./DepreciationChart";
import { useNavigate } from "react-router-dom";

const dashboardNav = [
  { label: "Asset Lifecycle", path: "/dashboard/assets" },
  { label: "Asset Overview", path: "/dashboard/overview" },
  { label: "QR Code Center", path: "/dashboard/qrcode" },
  { label: "Financial & Depreciation", path: "/dashboard/finance" },
  { label: "Security & Compliance", path: "/dashboard/security" },
  { label: "AI Insights", path: "/dashboard/ai" },
];

// DashboardNavCard component
const DashboardNavCard = ({ title, desc, onClick, color }: { title: string, desc: string, onClick: () => void, color: string }) => (
  <div
    className={`cursor-pointer rounded-xl p-6 shadow-lg bg-gradient-to-br ${color} text-white hover:scale-105 transition-transform duration-200`}
    onClick={onClick}
  >
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-sm opacity-90">{desc}</p>
  </div>
);

const MainDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700 transition font-semibold"
        >
          Log out
        </button>
      </div>
      {/* Dashboard Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {dashboardNav.map((item) => (
          <button
            key={item.path}
            className="rounded-xl p-6 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 text-blue-900 hover:scale-105 transition-transform duration-200 font-bold text-lg"
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {/* Stats Overview */}
      <DashboardStats />
      {/* Charts and Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <DepreciationChart />
        <QRCodeGenerator />
      </div>
      {/* Asset Table */}
      <AssetTable />
    </div>
  );
};

export default MainDashboard;