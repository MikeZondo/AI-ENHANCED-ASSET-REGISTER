import { ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Sidebar } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useNavigate, useLocation } from "react-router-dom";

interface AppLayoutProps {
  children: ReactNode;
  sidebarExtras?: ReactNode;
}

const navItems = [
  { label: "Asset Lifecycle", path: "/dashboard/assets" },
  { label: "QR Code Center", path: "/dashboard/qrcode" },
  { label: "Financial & Depreciation", path: "/dashboard/finance" },
  { label: "Security & Compliance", path: "/dashboard/security" },
  { label: "AI Insights", path: "/dashboard/ai" },
];

const AppLayout = ({ children, sidebarExtras }: AppLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = { name: localStorage.getItem('username') || 'User' };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-gradient-to-br from-background to-muted/20">
        {/* Sidebar */}
        <Sidebar className="w-64 bg-white border-r flex flex-col justify-between py-6 px-4">
          <div>
            {/* User Avatar & Dropdown */}
            <div className="flex items-center mb-8">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 focus:outline-none">
                    <Avatar>
                      <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="font-semibold text-gray-700">{user.name}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <div className="px-3 py-2 text-sm text-gray-700 font-semibold">{user.name}</div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* Sidebar Extras (Features, Asset Dashboard) */}
            {sidebarExtras}
            {/* Navigation Links */}
            <nav className="flex flex-col gap-2 mt-8">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-colors ${location.pathname === item.path ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </Sidebar>
        {/* Main Content */}
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;