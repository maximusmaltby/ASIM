import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Search, Bell, ChevronDown, LayoutDashboard, AlertTriangle, FileText, Loader, AlertCircle, RefreshCw, TrendingUp, Shield, Building2, Gavel } from 'lucide-react';

// Backend server URL
const API_URL = 'http://localhost:3001/api/dashboard-data';

// UI Components

const Card = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ title, value, icon: Icon, trend, className = '' }) => (
  <div className={`bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 ${className}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        {trend && (
          <p className={`text-sm mt-1 ${trend.startsWith('+') ? 'text-green-600' : trend.startsWith('-') ? 'text-red-600' : 'text-gray-600'}`}>
            {trend}
          </p>
        )}
      </div>
      <Icon className="text-blue-600 dark:text-blue-400" size={32} />
    </div>
  </div>
);

const NotificationsDropdown = ({ alerts }) => (
    <div className="absolute top-14 right-0 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-10">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-800 dark:text-white">Notifications</h4>
        </div>
        <div className="max-h-96 overflow-y-auto">
            {alerts.length > 0 ? (
                alerts.map(alert => (
                    <div key={alert.id} className="p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-start space-x-3">
                        <AlertTriangle className={`mt-1 flex-shrink-0 ${
                            alert.severity === 'High' ? 'text-red-500' :
                            alert.severity === 'Medium' ? 'text-yellow-500' :
                            'text-blue-500'
                        }`} size={20} />
                        <div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{alert.description}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{alert.timestamp}</p>
                        </div>
                    </div>
                ))
            ) : (
                <p className="p-4 text-sm text-gray-500 dark:text-gray-400">No new notifications.</p>
            )}
        </div>
    </div>
);

const Header = ({ alerts }) => {
    const [isNotificationsOpen, setNotificationsOpen] = useState(false);
    const notificationRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setNotificationsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">ASIM Dashboard</h1>
            <div className="flex items-center space-x-4">
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-gray-100 dark:bg-gray-700 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="relative" ref={notificationRef}>
                    <button onClick={() => setNotificationsOpen(prev => !prev)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 relative">
                        <Bell className="text-gray-600 dark:text-gray-300" />
                        {alerts && alerts.length > 0 && (
                             <span className="absolute top-0 right-0 flex h-5 w-5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-xs items-center justify-center">{alerts.length}</span>
                            </span>
                        )}
                    </button>
                    {isNotificationsOpen && <NotificationsDropdown alerts={alerts} />}
                </div>
            </div>
        </header>
    );
};

const Sidebar = ({ activeView, setActiveView }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'reports', icon: FileText, label: 'Reports' },
        { id: 'alerts', icon: AlertTriangle, label: 'Alerts' },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-gray-800 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            <div className="h-16 flex items-center justify-center px-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">ASIM</h2>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        className={`flex items-center w-full px-4 py-2 rounded-lg text-left ${
                            activeView === item.id
                                ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                        <item.icon className="mr-3" />
                        {item.label}
                    </button>
                ))}
            </nav>
        </aside>
    );
};

const DashboardView = ({ data }) => {
    // Calculate key metrics
    const latestEconomic = data.economicImpact[data.economicImpact.length - 1];
    const latestInvestment = data.investmentTrends[data.investmentTrends.length - 1];
    const totalIncidents = data.safetyIncidents.reduce((sum, month) => sum + month.incidents, 0);
    const highAdoptionIndustries = data.industryAdoption.filter(ind => ind.adoptionRate > 50).length;

    // Colours for charts
    const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#F97316'];

    return (
        <div className="space-y-6">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Job Creation Rate"
                    value={`${latestEconomic?.jobCreation}M`}
                    icon={TrendingUp}
                    trend="+2.3% vs last year"
                />
                <StatCard
                    title="AI Investment"
                    value={`$${latestInvestment?.totalInvestment}B`}
                    icon={Building2}
                    trend="+17.1% this year"
                />
                <StatCard
                    title="Safety Incidents"
                    value={totalIncidents}
                    icon={Shield}
                    trend="6-month total"
                />
                <StatCard
                    title="High Adoption Industries"
                    value={highAdoptionIndustries}
                    icon={Gavel}
                    trend={`out of ${data.industryAdoption.length}`}
                />
            </div>

            {/* Main Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Economic Impact */}
                <Card className="col-span-1 lg:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Economic Impact: Job Market Trends (Millions)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data.economicImpact}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis dataKey="year" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend />
                            <Line type="monotone" dataKey="jobDisplacement" stroke="#EF4444" strokeWidth={2} name="Job Displacement" />
                            <Line type="monotone" dataKey="jobCreation" stroke="#22C55E" strokeWidth={2} name="Job Creation" />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                {/* Public Opinion */}
                <Card className="col-span-1">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Public Opinion by Sector (%)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.publicOpinion} layout="vertical" margin={{ top: 5, right: 20, left: 70, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis type="number" stroke="#9CA3AF" />
                            <YAxis type="category" dataKey="name" stroke="#9CA3AF" width={80} />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend />
                            <Bar dataKey="positive" stackId="a" fill="#22C55E" name="Positive" />
                            <Bar dataKey="neutral" stackId="a" fill="#6B7280" name="Neutral" />
                            <Bar dataKey="negative" stackId="a" fill="#EF4444" name="Negative" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Investment and Safety Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Investment Trends */}
                <Card>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">AI Investment Trends (Billions USD)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={data.investmentTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis dataKey="year" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend />
                            <Area type="monotone" dataKey="privateSector" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.8} name="Private Sector" />
                            <Area type="monotone" dataKey="publicSector" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.8} name="Public Sector" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                {/* Safety Incidents */}
                <Card>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">AI Safety Incidents (Last 6 Months)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.safetyIncidents}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis dataKey="month" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend />
                            <Bar dataKey="biasReports" stackId="a" fill="#F59E0B" name="Bias Reports" />
                            <Bar dataKey="privacyViolations" stackId="a" fill="#EF4444" name="Privacy Violations" />
                            <Bar dataKey="safetyFailures" stackId="a" fill="#8B5CF6" name="Safety Failures" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Industry Adoption and Regulatory */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Industry Adoption */}
                <Card>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">AI Adoption by Industry (%)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.industryAdoption} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis type="number" stroke="#9CA3AF" domain={[0, 100]} />
                            <YAxis type="category" dataKey="industry" stroke="#9CA3AF" width={80} />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Bar dataKey="adoptionRate" fill="#3B82F6" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Regulatory Developments */}
                <Card>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Regulatory Activity by Region</h3>
                    <div className="space-y-3">
                        {data.regulatoryDevelopments.map((reg, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-800 dark:text-gray-200">{reg.region}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{reg.activeRegulations} active regulations</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                                    reg.activityLevel === 'Very High' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                                    reg.activityLevel === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                                    reg.activityLevel === 'Moderate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                }`}>
                                    {reg.activityLevel}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Policy Frameworks Table */}
            <Card>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">International Policy Frameworks</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Country</th>
                                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Approach</th>
                                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Effectiveness</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.policyFrameworks.map((item) => (
                                <tr key={item.id} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="p-4 text-gray-800 dark:text-gray-200 flex items-center">
                                        <span className="mr-2 text-xl">{item.icon}</span> {item.country}
                                    </td>
                                    <td className="p-4 text-gray-600 dark:text-gray-300">{item.approach}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                            item.effectiveness === 'High' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                            item.effectiveness === 'Moderate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                        }`}>
                                            {item.effectiveness}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

const ReportsView = () => (
    <Card>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Generate Report</h3>
        <div className="space-y-4">
            <div>
                <label htmlFor="reportType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Report Type</label>
                <select id="reportType" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                    <option>Economic Impact Analysis</option>
                    <option>Public Opinion Summary</option>
                    <option>Policy Effectiveness Matrix</option>
                    <option>AI Investment Trends Report</option>
                    <option>Safety Incident Analysis</option>
                    <option>Industry Adoption Report</option>
                    <option>Regulatory Development Summary</option>
                </select>
            </div>
             <div>
                <label htmlFor="dateRange" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date Range</label>
                <input type="date" id="dateRange" className="mt-1 block w-full pl-3 pr-4 py-2 text-base border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md" />
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300">
                Generate
            </button>
        </div>
    </Card>
);

const AlertsView = ({ alerts }) => (
    <Card>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Real-time Alerts</h3>
        <div className="space-y-4">
            {alerts.map(alert => (
                <div key={alert.id} className={`p-4 rounded-lg flex items-start space-x-4 ${
                    alert.severity === 'High' ? 'bg-red-100 dark:bg-red-900/50' :
                    alert.severity === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/50' :
                    'bg-blue-100 dark:bg-blue-900/50'
                }`}>
                    <AlertTriangle className={`mt-1 ${
                        alert.severity === 'High' ? 'text-red-500' :
                        alert.severity === 'Medium' ? 'text-yellow-500' :
                        'text-blue-500'
                    }`} />
                    <div>
                        <p className={`font-semibold ${
                            alert.severity === 'High' ? 'text-red-800 dark:text-red-200' :
                            alert.severity === 'Medium' ? 'text-yellow-800 dark:text-yellow-200' :
                            'text-blue-800 dark:text-blue-200'
                        }`}>{alert.severity} Severity</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{alert.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{alert.timestamp}</p>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const LoadingSpinner = () => (
    <div className="flex items-center justify-center h-full">
        <Loader className="animate-spin text-blue-500" size={48} />
    </div>
);

const ErrorMessage = ({ message, details, onRetry }) => (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle className="text-red-500" size={48} />
        <p className="mt-4 text-lg font-semibold text-red-500">{message}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{details}</p>
        <button
            onClick={onRetry}
            className="mt-6 flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300"
        >
            <RefreshCw className="mr-2" size={16} />
            Retry
        </button>
    </div>
);

// Main
export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (e) {
      console.error("Failed to fetch data:", e);
      if (e instanceof TypeError && (e.message.includes('Failed to fetch') || e.message.includes('NetworkError'))) {
           setError({
              message: "Cannot Connect to Server",
              details: "Please ensure the Node.js backend server is running on port 3001."
          });
      } else {
          setError({ message: "An error occurred while fetching data.", details: e.message });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error.message} details={error.details} onRetry={fetchData} />;
    if (!data) return <ErrorMessage message="No Data Available" details="The server returned no data." onRetry={fetchData} />;

    switch (activeView) {
      case 'dashboard':
        return <DashboardView data={data} />;
      case 'reports':
        return <ReportsView />;
      case 'alerts':
        return <AlertsView alerts={data.alerts} />;
      default:
        return <DashboardView data={data} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans text-gray-900 dark:text-gray-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header alerts={data ? data.alerts : []} />
        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-900 p-8">
            <div className="w-full max-w-7xl mx-auto">
                 {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
}