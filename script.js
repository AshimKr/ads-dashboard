const { useState, useEffect, useRef, useMemo } = React;
        const { Provider, useDispatch, useSelector } = ReactRedux;
        const { configureStore, createSlice } = RTK;

        // Mock Data
        const mockData = {
            summary: [
                { label: "Conversions ROAS", value: "0.00%", change: "0%", color: "gray" },
                { label: "Conversions ROAS", value: "$6,109.89", change: "+27.42%", color: "green" },
                { label: "Conversions ROAS", value: "0.00%", change: "0%", color: "gray" },
                { label: "Conversions ROAS", value: "$2,101", change: "0%", color: "gray" },
                { label: "Conversions ROAS", value: "$2.91", change: "0%", color: "gray" },
                { label: "Conversions ROAS", value: "0", change: "0%", color: "gray" },
                { label: "Conversions ROAS", value: "$0.00", change: "0%", color: "gray" }
            ],
            storefronts: [
                { region: "India", spend: 61090, color: "#ff6b00" },
                { region: "US", spend: 45000, color: "#ffd4a3" },
                { region: "UK", spend: 35000, color: "#ffd4a3" },
                { region: "Canada", spend: 28000, color: "#ffd4a3" },
                { region: "Australia", spend: 22000, color: "#ffd4a3" }
            ],
            trends: [
                { date: "5 July", spend: 27420 },
                { date: "5 July", spend: 29500 },
                { date: "5 July", spend: 31200 },
                { date: "5 July", spend: 33400 },
                { date: "5 July", spend: 35600 },
                { date: "5 July", spend: 37420 },
                { date: "5 July", spend: 39800 },
                { date: "5 July", spend: 37420 },
                { date: "5 July", spend: 35200 },
                { date: "5 July", spend: 33100 },
                { date: "5 July", spend: 31500 },
                { date: "5 July", spend: 30800 },
                { date: "5 July", spend: 32400 },
                { date: "5 July", spend: 34100 },
                { date: "5 July", spend: 35900 }
            ],
            topList: [
                { id: 1, campaign: "Discovery (LOC)", location: "India", spend: "$6,109.89", change: "+27.42%", installs: "$44", installsChange: "+27.42%", conversions: "0.00%", convChange: "0%" },
                { id: 2, campaign: "Competitor (LOC)", location: "India", spend: "$6,109.89", change: "+27.42%", installs: "$121", installsChange: "+27.42%", conversions: "0.00%", convChange: "0%" },
                { id: 3, campaign: "Today tab (LOC)", location: "India", spend: "$6,109.89", change: "+27.42%", installs: "$44", installsChange: "+27.42%", conversions: "0.00%", convChange: "0%" },
                { id: 4, campaign: "Branding (LOC)", location: "India", spend: "$6,109.89", change: "+27.42%", installs: "$44", installsChange: "+27.42%", conversions: "0.00%", convChange: "0%" }
            ],
            biggestChanges: [
                { id: 1, campaign: "Discovery (LOC)", location: "India", spend: "$6,109.89", change: 27.42, color: "#ff6b00" },
                { id: 2, campaign: "Competitor (LOC)", location: "India", spend: "$6,109.89", change: 22.42, color: "#ff6b00" },
                { id: 3, campaign: "Today tab (LOC)", location: "India", spend: "$6,109.89", change: 15.00, color: "#ffc107" },
                { id: 4, campaign: "Branding (LOC)", location: "India", spend: "$6,109.89", change: 5.00, color: "#ffc107" }
            ]
        };

        // Redux Slices
        const metricsSlice = createSlice({
            name: 'metrics',
            initialState: {
                summary: mockData.summary,
                storefronts: mockData.storefronts,
                trends: mockData.trends,
                topList: mockData.topList,
                biggestChanges: mockData.biggestChanges,
                loading: false
            },
            reducers: {
                setLoading: (state, action) => {
                    state.loading = action.payload;
                },
                updateMetrics: (state, action) => {
                    return { ...state, ...action.payload };
                }
            }
        });

        const filtersSlice = createSlice({
            name: 'filters',
            initialState: {
                dateRange: { start: 'Jul 5', end: 'Jul 11, 2025' },
                selectedCampaign: 'All',
                selectedTab: 'Campaigns'
            },
            reducers: {
                setDateRange: (state, action) => {
                    state.dateRange = action.payload;
                },
                setSelectedCampaign: (state, action) => {
                    state.selectedCampaign = action.payload;
                },
                setSelectedTab: (state, action) => {
                    state.selectedTab = action.payload;
                }
            }
        });

        const { setLoading, updateMetrics } = metricsSlice.actions;
        const { setDateRange, setSelectedCampaign, setSelectedTab } = filtersSlice.actions;

        // Store configuration
        const store = configureStore({
            reducer: {
                metrics: metricsSlice.reducer,
                filters: filtersSlice.reducer
            }
        });

        // Sidebar Component
        const Sidebar = () => {
            const [activeItem, setActiveItem] = useState('dashboard');
            
            const menuItems = [
                { id: 'logo', icon: 'fa-circle', color: 'text-orange-500', size: 'text-2xl' },
                { id: 'dashboard', icon: 'fa-th-large', color: 'text-gray-400' },
                { id: 'grid', icon: 'fa-grip', color: 'text-gray-400' },
                { id: 'reports', icon: 'fa-chart-bar', color: 'text-gray-400' },
                { id: 'search', icon: 'fa-search', color: 'text-gray-400' },
                { id: 'bolt', icon: 'fa-bolt', color: 'text-gray-400' },
                { id: 'clock', icon: 'fa-clock', color: 'text-gray-400' },
                { id: 'settings', icon: 'fa-cog', color: 'text-gray-400' },
                { id: 'help', icon: 'fa-question-circle', color: 'text-gray-400' },
                { id: 'user', icon: 'fa-user-circle', color: 'text-gray-400' }
            ];

            return (
                <div className="w-12 bg-orange-500 h-screen flex flex-col items-center py-4 fixed left-0 top-0">
                    {menuItems.map((item, index) => (
                        <div key={item.id} className={`mb-6 ${index > 7 && 'mt-auto'}`}>
                            <button 
                                onClick={() => setActiveItem(item.id)}
                                className={`${item.id === 'logo' ? 'bg-white rounded-full p-2' : ''} 
                                    ${activeItem === item.id && item.id !== 'logo' ? 'text-white' : item.color} 
                                    hover:text-white transition-colors`}
                            >
                                <i className={`fas ${item.icon} ${item.size || 'text-lg'}`}></i>
                            </button>
                        </div>
                    ))}
                </div>
            );
        };

        // Summary Card Component
        const SummaryCard = ({ label, value, change, index }) => {
            const isPositive = change && change.includes('+');
            const isNeutral = change === "0%";
            
            return (
                <div className="bg-white rounded-lg p-4 shadow-sm animate-slideIn" 
                     style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="text-xs text-gray-500 mb-2">{label}:</div>
                    <div className="text-2xl font-semibold mb-1">{value}</div>
                    <div className={`text-xs ${isPositive ? 'text-green-500' : isNeutral ? 'text-gray-400' : 'text-red-500'}`}>
                        {change}
                    </div>
                </div>
            );
        };

        // Storefronts Map Component
        const StorefrontsMap = () => {
            const storefronts = useSelector(state => state.metrics.storefronts);
            const maxSpend = Math.max(...storefronts.map(s => s.spend));
            
            return (
                <div className="bg-white rounded-lg p-6 shadow-sm animate-fadeIn">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">Storefronts</h3>
                        <div className="text-sm text-gray-500">Spend</div>
                    </div>
                    
                    <div className="relative h-64 bg-orange-50 rounded-lg p-4 mb-4">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg width="100%" height="100%" viewBox="0 0 800 400" className="max-w-full">
                                {/* Simple world map representation */}
                                <rect x="50" y="100" width="120" height="80" fill="#ffd4a3" rx="5" />
                                <rect x="200" y="80" width="150" height="100" fill="#ffd4a3" rx="5" />
                                <rect x="380" y="120" width="100" height="60" fill="#ff6b00" rx="5" />
                                <rect x="500" y="90" width="130" height="90" fill="#ffd4a3" rx="5" />
                                <rect x="650" y="110" width="100" height="70" fill="#ffd4a3" rx="5" />
                                
                                <text x="430" y="155" textAnchor="middle" className="fill-white text-sm font-semibold">
                                    India
                                </text>
                            </svg>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-500">$6.11k</div>
                        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-orange-500" style={{ width: '60%' }}></div>
                        </div>
                        <div className="text-sm text-gray-500">$6.11k</div>
                    </div>
                </div>
            );
        };

        // Trends Chart Component
        const TrendsChart = () => {
            const chartRef = useRef(null);
            const chartInstance = useRef(null);
            const trends = useSelector(state => state.metrics.trends);

            useEffect(() => {
                if (chartRef.current) {
                    const ctx = chartRef.current.getContext('2d');
                    
                    if (chartInstance.current) {
                        chartInstance.current.destroy();
                    }

                    chartInstance.current = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: trends.map((_, i) => `5 July`),
                            datasets: [{
                                label: 'Spend',
                                data: trends.map(t => t.spend),
                                borderColor: '#ff6b00',
                                backgroundColor: 'rgba(255, 107, 0, 0.1)',
                                tension: 0.4,
                                fill: true,
                                pointRadius: 0,
                                borderWidth: 2
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    display: false
                                },
                                tooltip: {
                                    mode: 'index',
                                    intersect: false,
                                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                    padding: 10,
                                    displayColors: false,
                                    callbacks: {
                                        label: function(context) {
                                            return `$${context.parsed.y.toLocaleString()}`;
                                        }
                                    }
                                }
                            },
                            scales: {
                                y: {
                                    beginAtZero: false,
                                    grid: {
                                        color: 'rgba(0, 0, 0, 0.05)'
                                    },
                                    ticks: {
                                        callback: function(value) {
                                            return `$${(value/1000).toFixed(1)}k`;
                                        },
                                        color: '#999'
                                    }
                                },
                                x: {
                                    grid: {
                                        display: false
                                    },
                                    ticks: {
                                        maxRotation: 0,
                                        color: '#999'
                                    }
                                }
                            }
                        }
                    });
                }

                return () => {
                    if (chartInstance.current) {
                        chartInstance.current.destroy();
                    }
                };
            }, [trends]);

            return (
                <div className="bg-white rounded-lg p-6 shadow-sm animate-fadeIn">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">Trends</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                                <span className="text-sm">Spend</span>
                            </div>
                            <span className="text-sm text-gray-500">India</span>
                        </div>
                    </div>
                    <div className="h-64">
                        <canvas ref={chartRef}></canvas>
                    </div>
                </div>
            );
        };

        // Top List Table Component
        const TopListTable = () => {
            const topList = useSelector(state => state.metrics.topList);
            const dispatch = useDispatch();
            const selectedTab = useSelector(state => state.filters.selectedTab);
            
            const tabs = ['Campaigns', 'Ad Groups', 'Keywords', 'Ads'];

            return (
                <div className="bg-white rounded-lg p-6 shadow-sm animate-slideIn">
                    <h3 className="text-lg font-semibold mb-4">Top List</h3>
                    
                    <div className="flex gap-4 mb-4 border-b">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => dispatch(setSelectedTab(tab))}
                                className={`pb-2 px-2 text-sm font-medium transition-colors relative
                                    ${selectedTab === tab ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {tab}
                                {selectedTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-4 mb-4">
                        <select className="text-sm border rounded-lg px-3 py-1.5 text-gray-600">
                            <option>Spend ↓</option>
                            <option>Installs</option>
                            <option>Conversions</option>
                        </select>
                        <select className="text-sm border rounded-lg px-3 py-1.5 text-gray-600">
                            <option>Installs</option>
                            <option>Spend</option>
                            <option>Conversions</option>
                        </select>
                        <select className="text-sm border rounded-lg px-3 py-1.5 text-gray-600">
                            <option>Conver...</option>
                            <option>Spend</option>
                            <option>Installs</option>
                        </select>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <tbody>
                                {topList.map((item, index) => (
                                    <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="py-3 pr-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <div>
                                                    <div className="text-sm font-medium">{item.campaign}</div>
                                                    <div className="text-xs text-gray-500">{item.location}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="bg-orange-100 rounded px-2 py-1 inline-block">
                                                <div className="text-sm font-medium">{item.spend}</div>
                                                <div className="text-xs text-green-500">{item.change}</div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="text-sm">{item.installs}</div>
                                            <div className="text-xs text-green-500">{item.installsChange}</div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="text-sm">{item.conversions}</div>
                                            <div className="text-xs text-gray-400">{item.convChange}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        };

        // Biggest Changes Table Component
        const BiggestChangesTable = () => {
            const biggestChanges = useSelector(state => state.metrics.biggestChanges);
            const dispatch = useDispatch();
            const selectedTab = useSelector(state => state.filters.selectedTab);
            
            const tabs = ['Campaigns', 'Ad Groups', 'Keywords', 'Ads'];

            return (
                <div className="bg-white rounded-lg p-6 shadow-sm animate-slideIn">
                    <h3 className="text-lg font-semibold mb-4">Biggest Changes</h3>
                    
                    <div className="flex gap-4 mb-4 border-b">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => dispatch(setSelectedTab(tab))}
                                className={`pb-2 px-2 text-sm font-medium transition-colors relative
                                    ${selectedTab === tab ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {tab}
                                {selectedTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="mb-4">
                        <select className="text-sm border rounded-lg px-3 py-1.5 text-gray-600">
                            <option>Spend ↓</option>
                            <option>Installs</option>
                            <option>Conversions</option>
                        </select>
                    </div>

                    <div className="space-y-3">
                        {biggestChanges.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full"></div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <div>
                                            <div className="text-sm font-medium">{item.campaign}</div>
                                            <div className="text-xs text-gray-500">{item.location}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">{item.spend}</div>
                                            <div className="text-xs text-green-500">+{item.change}%</div>
                                        </div>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                                        <div 
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{ 
                                                width: `${Math.min(item.change * 3, 100)}%`,
                                                backgroundColor: item.color 
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
        };

        // Header Component
        const Header = () => {
            const filters = useSelector(state => state.filters);
            const dispatch = useDispatch();

            return (
                <div className="bg-white border-b px-6 py-4">
                    <div className="flex justify-between items-center mb-2">
                        <div>
                            <h1 className="text-2xl font-semibold mb-1">Overview dashboard</h1>
                            <p className="text-sm text-gray-500">A consolidated view of your app efficiency by storefronts and key metrics.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 border rounded-lg px-4 py-2">
                                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white text-sm font-bold">
                                    Pd
                                </div>
                                <select className="text-sm border-0 outline-none">
                                    <option>Pdf Name</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-2 border rounded-lg px-4 py-2">
                                <i className="far fa-calendar text-gray-400"></i>
                                <span className="text-sm">Last 7 Days</span>
                                <span className="text-sm font-medium">{filters.dateRange.start} - {filters.dateRange.end}</span>
                            </div>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <i className="fas fa-filter text-gray-600"></i>
                            </button>
                        </div>
                    </div>
                </div>
            );
        };

        // Main Dashboard Component
        const Dashboard = () => {
            const metrics = useSelector(state => state.metrics);
            const dispatch = useDispatch();

            useEffect(() => {
                dispatch(setLoading(true));
                setTimeout(() => {
                    dispatch(setLoading(false));
                }, 1000);
            }, [dispatch]);

            return (
                <div className="flex h-screen bg-gray-50">
                    <Sidebar />
                    <div className="flex-1 ml-12 overflow-auto">
                        <Header />
                        <div className="p-6">
                            {/* Total Summary Section */}
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold mb-4">Total Summary</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                    {metrics.summary.map((item, index) => (
                                        <SummaryCard key={index} {...item} index={index} />
                                    ))}
                                </div>
                            </div>

                            {/* Charts Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                                <StorefrontsMap />
                                <TrendsChart />
                            </div>

                            {/* Tables Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <TopListTable />
                                <BiggestChangesTable />
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        // App Component
        const App = () => {
            return (
                <Provider store={store}>
                    <Dashboard />
                </Provider>
            );
        };

        // Render the app
        ReactDOM.render(<App />, document.getElementById('root'));