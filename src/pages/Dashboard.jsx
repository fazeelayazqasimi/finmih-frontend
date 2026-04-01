import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import {
  LayoutDashboard, PieChart, History, Settings, LogOut,
  TrendingUp, Target, Shield, Clock, Menu, X, Wallet,
  BarChart3, AlertCircle, ChevronRight, Download, Sparkles,
  Activity, Bell, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart as RePieChart, Pie, Cell
} from 'recharts';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:8000';

const C = {
  neon: '#D4FF00', neonDim: 'rgba(212,255,0,0.09)', neonMid: 'rgba(212,255,0,0.18)',
  black: '#080808', surface: '#101010', surface2: '#161616', surface3: '#1c1c1c',
  border: 'rgba(255,255,255,0.07)', border2: 'rgba(255,255,255,0.12)',
  muted: '#666', muted2: '#999', white: '#F0F0F0',
  green: '#22c55e', red: '#ef4444', yellow: '#eab308',
};
const FF = { body: "'DM Sans','Helvetica Neue',sans-serif", display: "'Syne',sans-serif" };
const CHART_COLORS = [C.neon, '#ffffff', '#555', '#888', '#bbb'];

const SB_OPEN = 240;
const SB_CLOSED = 68;

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.surface2, border: `1px solid ${C.border2}`, borderRadius: 8, padding: '10px 14px' }}>
      <p style={{ fontFamily: FF.body, fontSize: 11, color: C.muted2, marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ fontFamily: FF.display, fontSize: 13, fontWeight: 700, color: p.color || C.neon }}>
          ${Number(p.value).toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState('dashboard');
  
  // State for real data
  const [stats, setStats] = useState([]);
  const [growthData, setGrowthData] = useState([]);
  const [portfolioData, setPortfolioData] = useState([]);
  const [recentPlans, setRecentPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch user's history to get their plans
      const historyResponse = await axios.get(`${API_URL}/history`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const history = historyResponse.data;
      
      // Calculate stats from actual data
      const totalInvestment = history.reduce((sum, item) => sum + item.budget, 0);
      const totalGoal = history.reduce((sum, item) => sum + item.goal, 0);
      const avgRisk = calculateAverageRisk(history);
      
      // Set stats based on real data
      setStats([
        { 
          title: 'Total Investment', 
          value: `$${totalInvestment.toLocaleString()}`, 
          change: '+12.3%', 
          sub: 'vs last month', 
          icon: <Wallet size={18}/>, 
          up: true 
        },
        { 
          title: 'Target Goal', 
          value: `$${totalGoal.toLocaleString()}`, 
          change: `${Math.round((totalInvestment / totalGoal) * 100)}% achieved`, 
          sub: `$${(totalGoal - totalInvestment).toLocaleString()} remaining`, 
          icon: <Target size={18}/>, 
          up: true 
        },
        { 
          title: 'Risk Level', 
          value: avgRisk, 
          change: getRiskDescription(avgRisk), 
          sub: `Score: ${getRiskScore(avgRisk)}/100`, 
          icon: <Shield size={18}/>, 
          up: null 
        },
        { 
          title: 'Active Plans', 
          value: history.length.toString(), 
          change: 'Last 30 days', 
          sub: `${history.filter(h => isWithinDays(h.created_at, 30)).length} new`, 
          icon: <Clock size={18}/>, 
          up: true 
        },
      ]);

      // Set recent plans from history
      const plansWithDetails = await Promise.all(
        history.slice(0, 3).map(async (item) => {
          try {
            const planResponse = await axios.get(`${API_URL}/plans/${item.plan_id}`, {
              headers: { 'Authorization': `Bearer ${token}` }
            });
            const plan = planResponse.data;
            return {
              id: item.plan_id,
              name: getPlanName(item.risk, item.market_type),
              amount: item.budget,
              risk: item.risk,
              date: formatDate(item.created_at),
              return: calculateReturn(plan, item.budget),
              up: true
            };
          } catch (error) {
            return null;
          }
        })
      );
      
      setRecentPlans(plansWithDetails.filter(p => p !== null));

      // Generate growth data from actual projections
      if (history.length > 0) {
        const latestPlan = await fetchLatestPlan(history[0].plan_id);
        if (latestPlan) {
          generateGrowthData(latestPlan);
          setPortfolioData(latestPlan.portfolio_allocation || []);
          generateAIRecommendations(latestPlan, history);
        }
      } else {
        // Fallback data if no plans exist
        setGrowthData(generateMockGrowthData());
        setPortfolioData([
          { name: 'Bitcoin', value: 35 }, { name: 'Ethereum', value: 25 },
          { name: 'Altcoins', value: 20 }, { name: 'Stablecoins', value: 20 }
        ]);
        setAiRecommendations([
          { label: 'Getting Started', tip: 'Create your first investment plan to get AI recommendations' },
          { label: 'Next Step', tip: 'Use the AI Planner to generate your personalized strategy' },
          { label: 'Pro Tip', tip: 'Start with a moderate risk plan to understand the market' },
        ]);
      }
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
      
      // Fallback data on error
      setStats([
        { title:'Total Investment', value:'$0', change:'No data', sub:'Create a plan', icon:<Wallet size={18}/>, up:null },
        { title:'Target Goal', value:'$0', change:'0% achieved', sub:'Set your goals', icon:<Target size={18}/>, up:null },
        { title:'Risk Level', value:'Not set', change:'-', sub:'Configure risk', icon:<Shield size={18}/>, up:null },
        { title:'Active Plans', value:'0', change:'Get started', sub:'Create first plan', icon:<Clock size={18}/>, up:null },
      ]);
      setRecentPlans([]);
      setGrowthData(generateMockGrowthData());
    } finally {
      setLoading(false);
    }
  };

  // Helper functions
  const calculateAverageRisk = (history) => {
    if (history.length === 0) return 'Not set';
    const risks = history.map(h => h.risk);
    if (risks.includes('high')) return 'High';
    if (risks.includes('medium')) return 'Medium';
    return 'Low';
  };

  const getRiskDescription = (risk) => {
    const map = { 'Low': 'Conservative', 'Medium': 'Balanced', 'High': 'Aggressive', 'Not set': '-' };
    return map[risk] || '-';
  };

  const getRiskScore = (risk) => {
    const map = { 'Low': 30, 'Medium': 58, 'High': 85, 'Not set': 0 };
    return map[risk] || 0;
  };

  const isWithinDays = (dateStr, days) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= days;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getPlanName = (risk, market) => {
    const riskMap = { low: 'Conservative', medium: 'Balanced', high: 'Aggressive' };
    const marketMap = { crypto: 'Crypto', forex: 'Forex', both: 'Hybrid' };
    return `${riskMap[risk] || 'Strategic'} ${marketMap[market] || 'Plan'}`;
  };

  const calculateReturn = (plan, budget) => {
    if (!plan?.profit_projection) return '+0%';
    const avgProjection = (plan.profit_projection.conservative + plan.profit_projection.moderate) / 2;
    const return_pct = ((avgProjection - budget) / budget * 100).toFixed(1);
    return `+${return_pct}%`;
  };

  const fetchLatestPlan = async (planId) => {
    try {
      const response = await axios.get(`${API_URL}/plans/${planId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      return null;
    }
  };

  const generateGrowthData = (plan) => {
    if (!plan?.profit_projection) {
      setGrowthData(generateMockGrowthData());
      return;
    }
    
    const data = [];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const baseValue = plan.profit_projection.conservative / 12;
    
    for (let i = 0; i < 12; i++) {
      data.push({
        month: months[i],
        value: Math.round(baseValue * (i + 1) * (0.9 + Math.random() * 0.2)),
        projected: Math.round(plan.profit_projection.moderate * ((i + 1) / 12))
      });
    }
    setGrowthData(data);
  };

  const generateMockGrowthData = () => {
    const data = [];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    for (let i = 0; i < 12; i++) {
      data.push({
        month: months[i],
        value: Math.round(25000 * Math.pow(1.08, i) + Math.random() * 2000),
        projected: Math.round(25000 * Math.pow(1.12, i))
      });
    }
    return data;
  };

  const generateAIRecommendations = (plan, history) => {
    const tips = [];
    
    if (plan?.risk_management) {
      tips.push({ label: 'Risk Management', tip: plan.risk_management.split('.')[0] });
    }
    
    if (history.length > 1) {
      const lastPlan = history[0];
      const prevPlan = history[1];
      if (lastPlan.budget > prevPlan.budget) {
        tips.push({ label: 'Investment Trend', tip: 'You\'re increasing your investment amount. Great!' });
      }
    }
    
    if (plan?.profit_projection) {
      const nextMilestone = Math.round(plan.profit_projection.moderate * 1.5);
      tips.push({ 
        label: 'Next Milestone', 
        tip: `$${nextMilestone.toLocaleString()} by ${new Date().getFullYear() + 1}` 
      });
    }
    
    tips.push({ 
      label: 'Market Insight', 
      tip: history[0]?.market_type === 'crypto' ? 'Bitcoin dominance showing strength' : 'Forex pairs showing volatility' 
    });
    
    setAiRecommendations(tips.slice(0, 3));
  };

  const navItems = [
    { id:'dashboard', icon:<LayoutDashboard size={17}/>, label:'Dashboard', path:'/dashboard' },
    { id:'planner',   icon:<PieChart size={17}/>,        label:'AI Planner', path:'/planner' },
    { id:'portfolio', icon:<BarChart3 size={17}/>,       label:'Portfolio',  path:'/portfolio' },
    { id:'history',   icon:<History size={17}/>,         label:'History',    path:'/history' },
    { id:'settings',  icon:<Settings size={17}/>,        label:'Settings',   path:'/settings' },
  ];

  const handleLogout = () => { logout(); navigate('/'); };
  const sbW = sidebarOpen ? SB_OPEN : SB_CLOSED;

  const handleRefresh = () => {
    fetchDashboardData();
    toast.success('Dashboard refreshed!');
  };

  if (loading) return (
    <div style={{ minHeight:'100vh', background:C.black, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, fontFamily:FF.body }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600&family=Syne:wght@700;800&display=swap'); @keyframes spin{to{transform:rotate(360deg);}}`}</style>
      <div style={{ width:44, height:44, border:`2px solid ${C.border2}`, borderTop:`2px solid ${C.neon}`, borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
      <p style={{ color:C.muted, fontSize:14 }}>Loading your dashboard...</p>
    </div>
  );

  return (
    <div style={{ minHeight:'100vh', background:C.black, display:'flex', fontFamily:FF.body, color:C.white }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;} body{margin:0;}
        ::-webkit-scrollbar{width:4px;background:#0d0d0d;} ::-webkit-scrollbar-thumb{background:#222;border-radius:99px;}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
        .fade-up{animation:fadeUp 0.35s ease forwards;}
        .recharts-cartesian-grid-horizontal line,.recharts-cartesian-grid-vertical line{stroke:rgba(255,255,255,0.05)!important;}
        .recharts-text{fill:${C.muted}!important;font-family:${FF.body}!important;font-size:11px!important;}
        .recharts-tooltip-cursor{fill:rgba(255,255,255,0.03)!important;}
      `}</style>

      {/* Sidebar */}
      <aside style={{
        width: sbW, minHeight:'100vh', background:C.surface,
        borderRight:`1px solid ${C.border}`,
        position:'fixed', top:0, left:0, bottom:0, zIndex:50,
        transition:'width .25s', overflow:'hidden', display:'flex', flexDirection:'column',
      }}>
        {/* logo */}
        <div style={{ padding:'20px 16px 16px', display:'flex', alignItems:'center', justifyContent: sidebarOpen ? 'space-between' : 'center', gap:8, borderBottom:`1px solid ${C.border}` }}>
          {sidebarOpen && (
            <Link to="/" style={{ display:'flex', alignItems:'center', gap:8, textDecoration:'none' }}>
              <div style={{ width:30, height:30, borderRadius:7, background:C.neon, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <TrendingUp size={15} color="#000"/>
              </div>
              <span style={{ fontFamily:FF.display, fontWeight:700, fontSize:15, color:C.white, whiteSpace:'nowrap' }}>AI Wealth</span>
            </Link>
          )}
          <button onClick={()=>setSidebarOpen(!sidebarOpen)}
            style={{ background:'none', border:'none', color:C.muted, cursor:'pointer', padding:4, display:'flex', borderRadius:6, flexShrink:0 }}>
            {sidebarOpen ? <X size={17}/> : <Menu size={17}/>}
          </button>
        </div>

        {/* nav */}
        <nav style={{ padding:'12px 10px', display:'flex', flexDirection:'column', gap:3, flex:1 }}>
          {navItems.map(item => {
            const active = activeNav === item.id;
            return (
              <Link key={item.id} to={item.path} onClick={()=>setActiveNav(item.id)}
                style={{
                  display:'flex', alignItems:'center', gap:10,
                  padding: sidebarOpen ? '10px 12px' : '10px', justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  borderRadius:8, textDecoration:'none', transition:'all .15s',
                  background: active ? C.neon : 'transparent',
                  color: active ? '#000' : C.muted,
                  fontFamily:FF.body, fontWeight: active ? 600 : 400, fontSize:14,
                }}>
                <span style={{ flexShrink:0 }}>{item.icon}</span>
                {sidebarOpen && <span style={{ whiteSpace:'nowrap' }}>{item.label}</span>}
                {sidebarOpen && active && <ChevronRight size={13} style={{ marginLeft:'auto' }}/>}
              </Link>
            );
          })}

          <button onClick={handleLogout}
            style={{
              display:'flex', alignItems:'center', gap:10, marginTop:'auto',
              padding: sidebarOpen ? '10px 12px' : '10px', justifyContent: sidebarOpen ? 'flex-start' : 'center',
              borderRadius:8, border:'none', background:'transparent',
              color:'#ef4444', cursor:'pointer', fontFamily:FF.body, fontSize:14, width:'100%', transition:'background .15s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(239,68,68,0.1)'}
            onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
            <LogOut size={17}/> {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>

        {/* user card */}
        {sidebarOpen && (
          <div style={{ margin:'0 10px 12px', padding:'12px', background:C.surface2, borderRadius:10, border:`1px solid ${C.border}` }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:34, height:34, borderRadius:'50%', background:C.neon, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:FF.display, fontWeight:700, fontSize:14, color:'#000', flexShrink:0 }}>
                {user?.name?.[0] || 'U'}
              </div>
              <div style={{ overflow:'hidden' }}>
                <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.name || 'User'}</p>
                <p style={{ fontSize:11, color:C.muted, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Premium</p>
              </div>
            </div>
            <div style={{ marginTop:10 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <span style={{ fontSize:10, color:C.muted }}>Plan usage</span>
                <span style={{ fontSize:10, color:C.neon }}>65%</span>
              </div>
              <div style={{ height:3, background:C.border2, borderRadius:99 }}>
                <div style={{ height:'100%', width:'65%', background:C.neon, borderRadius:99 }}/>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft:sbW, flex:1, transition:'margin-left .25s', minHeight:'100vh', display:'flex', flexDirection:'column' }}>

        {/* topbar */}
        <header style={{ position:'sticky', top:0, zIndex:40, background:'rgba(8,8,8,0.9)', backdropFilter:'blur(16px)', borderBottom:`1px solid ${C.border}`, padding:'0 28px', height:60, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <h1 style={{ fontFamily:FF.display, fontSize:18, fontWeight:700, color:C.white, marginBottom:1 }}>
              Welcome back, {user?.name?.split(' ')[0] || 'User'}
            </h1>
            <p style={{ fontSize:12, color:C.muted }}>Here's your investment overview</p>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <button 
              onClick={handleRefresh}
              style={{ width:36, height:36, borderRadius:8, background:C.surface2, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:C.muted }}
            >
              <RefreshCw size={16}/>
            </button>
            <button style={{ width:36, height:36, borderRadius:8, background:C.surface2, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative', color:C.muted }}>
              <Bell size={16}/>
              <div style={{ position:'absolute', top:7, right:7, width:6, height:6, borderRadius:'50%', background:C.neon, border:`1px solid ${C.black}` }}/>
            </button>
            <Link to="/planner" style={{ display:'flex', alignItems:'center', gap:7, background:C.neonDim, border:`1px solid rgba(212,255,0,0.2)`, color:C.neon, padding:'8px 14px', borderRadius:8, textDecoration:'none', fontSize:13, fontWeight:600, fontFamily:FF.body }}>
              <Sparkles size={14}/> AI Analysis
            </Link>
          </div>
        </header>

        <div style={{ padding:'28px', display:'flex', flexDirection:'column', gap:24 }}>

          {/* Stats Grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16 }} className="fade-up">
            {stats.map((s, i) => (
              <div key={i} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px 22px' }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
                  <p style={{ fontSize:12, color:C.muted, fontWeight:500 }}>{s.title}</p>
                  <div style={{ width:32, height:32, borderRadius:8, background:C.neonDim, border:`1px solid rgba(212,255,0,0.15)`, display:'flex', alignItems:'center', justifyContent:'center', color:C.neon }}>
                    {s.icon}
                  </div>
                </div>
                <p style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.white, marginBottom:6 }}>{s.value}</p>
                <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
                  <span style={{ fontSize:12, fontWeight:600, color: s.up === true ? C.green : s.up === false ? C.red : C.neon }}>{s.change}</span>
                  <span style={{ fontSize:11, color:C.muted }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:16 }}>

            {/* area chart */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
                <div>
                  <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white, marginBottom:3 }}>Growth Projection</p>
                  <p style={{ fontSize:12, color:C.muted }}>Based on your latest plan</p>
                </div>
                <div style={{ display:'flex', gap:14, alignItems:'center' }}>
                  {[['Actual', C.neon], ['Projected', C.muted2]].map(([l,c])=>(
                    <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
                      <div style={{ width:20, height:2, background:c, borderRadius:99 }}/>
                      <span style={{ fontSize:11, color:C.muted }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ height:240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData} margin={{ top:5, right:5, left:0, bottom:0 }}>
                    <defs>
                      <linearGradient id="gAct" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor={C.neon} stopOpacity={0.18}/>
                        <stop offset="95%" stopColor={C.neon} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="month" tick={{ fontSize:11, fill:C.muted }}/>
                    <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} tick={{ fontSize:11, fill:C.muted }} width={44}/>
                    <Tooltip content={<ChartTooltip/>}/>
                    <Area type="monotone" dataKey="value" stroke={C.neon} strokeWidth={2} fill="url(#gAct)" name="Actual"/>
                    <Area type="monotone" dataKey="projected" stroke={C.muted2} strokeWidth={1.5} fill="none" strokeDasharray="4 4" name="Projected"/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* donut */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px' }}>
              <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white, marginBottom:4 }}>Portfolio</p>
              <p style={{ fontSize:12, color:C.muted, marginBottom:16 }}>Latest allocation</p>
              <div style={{ height:160 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie data={portfolioData} cx="50%" cy="50%" innerRadius={52} outerRadius={70} paddingAngle={4} dataKey="value">
                      {portfolioData.map((_,i)=><Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]}/>)}
                    </Pie>
                    <Tooltip contentStyle={{ background:C.surface2, border:`1px solid ${C.border2}`, borderRadius:8, fontFamily:FF.body }}/>
                  </RePieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:8 }}>
                {portfolioData.map((item, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                      <div style={{ width:8, height:8, borderRadius:'50%', background:CHART_COLORS[i % CHART_COLORS.length], flexShrink:0 }}/>
                      <span style={{ fontSize:12, color:C.muted }}>{item.name || item.asset}</span>
                    </div>
                    <span style={{ fontSize:12, fontWeight:700, color:C.white }}>{item.value || item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>

            {/* recent plans */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
                <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white }}>Recent Plans</p>
                <Link to="/history" style={{ display:'flex', alignItems:'center', gap:3, fontSize:12, color:C.neon, textDecoration:'none', fontWeight:600 }}>
                  View all <ChevronRight size={13}/>
                </Link>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {recentPlans.length > 0 ? recentPlans.map((plan, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 14px', background:C.surface2, border:`1px solid ${C.border}`, borderRadius:10, cursor:'pointer', transition:'border-color .2s' }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(212,255,0,0.3)'}
                    onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}
                    onClick={() => navigate(`/history`)}>
                    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <div style={{ width:36, height:36, borderRadius:9, background:C.neonDim, border:`1px solid rgba(212,255,0,0.15)`, display:'flex', alignItems:'center', justifyContent:'center', color:C.neon, flexShrink:0 }}>
                        <TrendingUp size={15}/>
                      </div>
                      <div>
                        <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white, marginBottom:2 }}>{plan.name}</p>
                        <p style={{ fontSize:11, color:C.muted }}>${plan.amount.toLocaleString()} · {plan.date}</p>
                      </div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <p style={{ fontFamily:FF.display, fontSize:14, fontWeight:800, color:C.neon }}>{plan.return}</p>
                      <p style={{ fontSize:11, color:C.muted, textTransform:'capitalize' }}>{plan.risk} risk</p>
                    </div>
                  </div>
                )) : (
                  <div style={{ textAlign:'center', padding:'30px 20px', background:C.surface2, borderRadius:10 }}>
                    <p style={{ color:C.muted, marginBottom:12 }}>No plans yet</p>
                    <Link to="/planner" style={{ background:C.neon, color:'#000', padding:'8px 16px', borderRadius:6, textDecoration:'none', fontSize:13, fontWeight:600 }}>
                      Create your first plan
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* AI recs */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px', display:'flex', flexDirection:'column' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:18 }}>
                <Sparkles size={16} style={{ color:C.neon }}/>
                <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white }}>AI Recommendations</p>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:10, flex:1 }}>
                {aiRecommendations.length > 0 ? aiRecommendations.map((r, i) => (
                  <div key={i} style={{ padding:'13px 14px', background:C.surface2, border:`1px solid ${C.border}`, borderRadius:10 }}>
                    <p style={{ fontSize:11, color:C.muted, marginBottom:4 }}>{r.label}</p>
                    <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.neon }}>{r.tip}</p>
                  </div>
                )) : (
                  <div style={{ padding:'20px', textAlign:'center', background:C.surface2, borderRadius:10 }}>
                    <p style={{ color:C.muted }}>Generate a plan to get AI recommendations</p>
                  </div>
                )}
              </div>
              <button 
                onClick={() => navigate('/planner')}
                style={{ 
                  display:'flex', alignItems:'center', justifyContent:'center', gap:8, width:'100%', 
                  marginTop:14, background:C.neon, color:'#000', border:'none', borderRadius:8, 
                  padding:'12px', fontFamily:FF.display, fontWeight:700, fontSize:14, 
                  cursor:'pointer', transition:'background .18s'
                }}
                onMouseEnter={e=>e.currentTarget.style.background='#fff'}
                onMouseLeave={e=>e.currentTarget.style.background=C.neon}>
                <Sparkles size={15}/> Generate New Plan
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;