import { useState } from 'react';
import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar
} from 'recharts';
import {
  TrendingUp, DollarSign, Target, Shield, BarChart3,
  Activity, ChevronRight, Download, Settings, Plus, Minus
} from 'lucide-react';

const C = {
  neon:'#D4FF00', neonDim:'rgba(212,255,0,0.09)', neonMid:'rgba(212,255,0,0.18)',
  black:'#080808', surface:'#101010', surface2:'#161616', surface3:'#1c1c1c',
  border:'rgba(255,255,255,0.07)', border2:'rgba(255,255,255,0.12)',
  muted:'#666', muted2:'#999', white:'#F0F0F0',
  green:'#22c55e', red:'#ef4444', yellow:'#eab308',
};

const FF = { 
  body: "'DM Sans', 'Helvetica Neue', sans-serif", 
  display: "'Syne', sans-serif" 
};

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ 
      background: C.surface2, 
      border: `1px solid ${C.border2}`, 
      borderRadius: 8, 
      padding: '10px 14px' 
    }}>
      <p style={{ 
        fontFamily: FF.body, 
        fontSize: 11, 
        color: C.muted2, 
        marginBottom: 6 
      }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ 
          fontFamily: FF.display, 
          fontSize: 13, 
          fontWeight: 700, 
          color: p.color || C.neon 
        }}>
          {typeof p.value === 'number' && p.value > 1000 
            ? `$${p.value.toLocaleString()}` 
            : p.value}
        </p>
      ))}
    </div>
  );
};

const Portfolio = () => {
  const [investment, setInvestment] = useState(25000);
  const [goal, setGoal] = useState(100000);
  const [risk, setRisk] = useState(50);
  const [timeframe, setTimeframe] = useState('1Y');

  const portfolioData = [
    { name: 'Bitcoin', value: 35, color: C.neon, amount: 8750, change: '+12.5%' },
    { name: 'Ethereum', value: 25, color: '#ffffff', amount: 6250, change: '+8.3%' },
    { name: 'Altcoins', value: 20, color: '#555555', amount: 5000, change: '+15.2%' },
    { name: 'Forex', value: 15, color: '#888888', amount: 3750, change: '+5.1%' },
    { name: 'Stablecoins', value: 5, color: '#bbbbbb', amount: 1250, change: '+2.0%' },
  ];

  const performanceData = [
    { month: 'Jan', value: 25000, benchmark: 24000 },
    { month: 'Feb', value: 26500, benchmark: 24500 },
    { month: 'Mar', value: 28000, benchmark: 25500 },
    { month: 'Apr', value: 29500, benchmark: 26500 },
    { month: 'May', value: 31000, benchmark: 27500 },
    { month: 'Jun', value: 33000, benchmark: 28500 },
    { month: 'Jul', value: 35000, benchmark: 29500 },
    { month: 'Aug', value: 34000, benchmark: 30000 },
    { month: 'Sep', value: 36000, benchmark: 31000 },
    { month: 'Oct', value: 38000, benchmark: 32000 },
    { month: 'Nov', value: 40000, benchmark: 33000 },
    { month: 'Dec', value: 42000, benchmark: 34000 },
  ];

  const allocationHistory = [
    { month: 'Jan', btc: 40, eth: 30, alt: 20, other: 10 },
    { month: 'Feb', btc: 38, eth: 32, alt: 20, other: 10 },
    { month: 'Mar', btc: 35, eth: 30, alt: 25, other: 10 },
    { month: 'Apr', btc: 35, eth: 28, alt: 27, other: 10 },
    { month: 'May', btc: 32, eth: 28, alt: 30, other: 10 },
    { month: 'Jun', btc: 30, eth: 25, alt: 35, other: 10 },
  ];

  const generateProjection = () => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: `M${i + 1}`,
      projected: Math.round(investment * Math.pow(1 + (risk / 1000), i)),
      conservative: Math.round(investment * Math.pow(1 + (risk / 2000), i)),
      aggressive: Math.round(investment * Math.pow(1 + (risk / 500), i)),
    }));
  };

  const projectionData = generateProjection();

  const getRiskColor = () => {
    if (risk < 33) return C.green;
    if (risk < 66) return C.yellow;
    return C.red;
  };

  const getRiskLabel = () => {
    if (risk < 33) return 'Low';
    if (risk < 66) return 'Medium';
    return 'High';
  };

  const metrics = [
    { 
      label: 'Total Value', 
      value: '$42,500', 
      change: '+12.3%', 
      up: true, 
      icon: <DollarSign size={16} /> 
    },
    { 
      label: 'Daily P&L', 
      value: '+$1,250', 
      change: '+2.9%', 
      up: true, 
      icon: <Activity size={16} /> 
    },
    { 
      label: 'Win Rate', 
      value: '68%', 
      change: '+5%', 
      up: true, 
      icon: <Target size={16} /> 
    },
    { 
      label: 'Sharpe Ratio', 
      value: '1.8', 
      change: 'Good', 
      up: null, 
      icon: <BarChart3 size={16} /> 
    },
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: C.black, 
      color: C.white, 
      fontFamily: FF.body 
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
        }
        
        ::-webkit-scrollbar {
          width: 4px;
          background: #0d0d0d;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 99px;
        }
        
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        
        .fade-up {
          animation: fadeUp 0.3s ease forwards;
        }
        
        input[type=range] {
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          border-radius: 99px;
          background: rgba(255,255,255,0.12);
          outline: none;
          width: 100%;
        }
        
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: ${C.neon};
          cursor: pointer;
          border: 2px solid #000;
        }
        
        .recharts-cartesian-grid-horizontal line,
        .recharts-cartesian-grid-vertical line {
          stroke: rgba(255,255,255,0.05) !important;
        }
        
        .recharts-text {
          fill: ${C.muted} !important;
          font-family: ${FF.body} !important;
          font-size: 11px !important;
        }
        
        .recharts-tooltip-cursor {
          fill: rgba(255,255,255,0.03) !important;
        }
        
        .recharts-legend-item-text {
          color: ${C.muted} !important;
          font-size: 11px !important;
        }
      `}</style>

      {/* Header */}
      <header style={{ 
        background: 'rgba(8,8,8,0.95)', 
        backdropFilter: 'blur(16px)', 
        borderBottom: `1px solid ${C.border}`, 
        padding: '16px 28px', 
        position: 'sticky', 
        top: 0, 
        zIndex: 40 
      }}>
        <div style={{ 
          maxWidth: 1200, 
          margin: '0 auto', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ 
              width: 38, 
              height: 38, 
              borderRadius: 9, 
              background: C.neonDim, 
              border: `1px solid rgba(212,255,0,0.2)`, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: C.neon 
            }}>
              <BarChart3 size={18} />
            </div>
            <div>
              <p style={{ 
                fontFamily: FF.display, 
                fontSize: 17, 
                fontWeight: 800, 
                color: C.white, 
                lineHeight: 1.1, 
                margin: 0 
              }}>
                Portfolio Simulator
              </p>
              <p style={{ 
                fontSize: 12, 
                color: C.muted, 
                margin: 0 
              }}>
                Analyze and optimize your investments
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button 
              style={{ 
                width: 36, 
                height: 36, 
                borderRadius: 8, 
                background: C.surface2, 
                border: `1px solid ${C.border}`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                cursor: 'pointer', 
                color: C.muted, 
                transition: 'color .15s' 
              }}
              onMouseEnter={e => e.currentTarget.style.color = C.neon}
              onMouseLeave={e => e.currentTarget.style.color = C.muted}>
              <Download size={16} />
            </button>
            <button 
              style={{ 
                width: 36, 
                height: 36, 
                borderRadius: 8, 
                background: C.surface2, 
                border: `1px solid ${C.border}`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                cursor: 'pointer', 
                color: C.muted, 
                transition: 'color .15s' 
              }}
              onMouseEnter={e => e.currentTarget.style.color = C.neon}
              onMouseLeave={e => e.currentTarget.style.color = C.muted}>
              <Settings size={16} />
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px' }}>

        {/* Metrics */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: 14, 
          marginBottom: 24 
        }} className="fade-up">
          {metrics.map((m, i) => (
            <div key={i} style={{ 
              background: C.surface, 
              border: `1px solid ${C.border}`, 
              borderRadius: 12, 
              padding: '18px 20px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between' 
            }}>
              <div>
                <p style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>{m.label}</p>
                <p style={{ 
                  fontFamily: FF.display, 
                  fontSize: 20, 
                  fontWeight: 800, 
                  color: C.white, 
                  marginBottom: 4 
                }}>{m.value}</p>
                <p style={{ 
                  fontSize: 12, 
                  fontWeight: 600, 
                  color: m.up === true ? C.green : m.up === false ? C.red : C.neon 
                }}>{m.change}</p>
              </div>
              <div style={{ 
                width: 36, 
                height: 36, 
                borderRadius: 9, 
                background: C.neonDim, 
                border: `1px solid rgba(212,255,0,0.15)`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: C.neon 
              }}>
                {m.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Control Sliders */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: 14, 
          marginBottom: 24 
        }}>
          {/* Investment */}
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '20px' 
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: 14 
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: C.muted2 }}>Investment Amount</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button 
                  onClick={() => setInvestment(Math.max(1000, investment - 1000))}
                  style={{ 
                    width: 22, 
                    height: 22, 
                    borderRadius: 5, 
                    background: C.surface2, 
                    border: `1px solid ${C.border2}`, 
                    color: C.muted, 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                  <Minus size={10} />
                </button>
                <span style={{ 
                  fontFamily: FF.display, 
                  fontSize: 14, 
                  fontWeight: 800, 
                  color: C.neon 
                }}>
                  ${investment.toLocaleString()}
                </span>
                <button 
                  onClick={() => setInvestment(Math.min(100000, investment + 1000))}
                  style={{ 
                    width: 22, 
                    height: 22, 
                    borderRadius: 5, 
                    background: C.surface2, 
                    border: `1px solid ${C.border2}`, 
                    color: C.muted, 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                  <Plus size={10} />
                </button>
              </div>
            </div>
            <input 
              type="range" 
              min="1000" 
              max="100000" 
              step="1000" 
              value={investment} 
              onChange={e => setInvestment(Number(e.target.value))} 
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontSize: 10, color: C.muted }}>$1K</span>
              <span style={{ fontSize: 10, color: C.muted }}>$100K</span>
            </div>
          </div>

          {/* Goal */}
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '20px' 
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: 14 
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: C.muted2 }}>Target Goal</p>
              <span style={{ 
                fontFamily: FF.display, 
                fontSize: 14, 
                fontWeight: 800, 
                color: C.neon 
              }}>
                ${goal.toLocaleString()}
              </span>
            </div>
            <input 
              type="range" 
              min="5000" 
              max="500000" 
              step="5000" 
              value={goal} 
              onChange={e => setGoal(Number(e.target.value))} 
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontSize: 10, color: C.muted }}>$5K</span>
              <span style={{ fontSize: 10, color: C.muted }}>$500K</span>
            </div>
          </div>

          {/* Risk */}
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '20px' 
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: 14 
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: C.muted2 }}>Risk Level</p>
              <span style={{ 
                fontFamily: FF.display, 
                fontSize: 14, 
                fontWeight: 800, 
                color: getRiskColor() 
              }}>
                {getRiskLabel()}
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={risk} 
              onChange={e => setRisk(Number(e.target.value))} 
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontSize: 10, color: C.green }}>Conservative</span>
              <span style={{ fontSize: 10, color: C.yellow }}>Balanced</span>
              <span style={{ fontSize: 10, color: C.red }}>Aggressive</span>
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: 16, 
          marginBottom: 16 
        }}>

          {/* Allocation Donut */}
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '22px 24px' 
          }}>
            <p style={{ 
              fontFamily: FF.display, 
              fontSize: 16, 
              fontWeight: 700, 
              color: C.white, 
              marginBottom: 18, 
              marginTop: 0 
            }}>
              Current Allocation
            </p>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: 16, 
              alignItems: 'center' 
            }}>
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={portfolioData} 
                      cx="50%" 
                      cy="50%" 
                      innerRadius={55} 
                      outerRadius={75} 
                      paddingAngle={4} 
                      dataKey="value"
                    >
                      {portfolioData.map((e, i) => (
                        <Cell key={i} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {portfolioData.map((item, i) => (
                  <div key={i} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between' 
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <div style={{ 
                        width: 7, 
                        height: 7, 
                        borderRadius: '50%', 
                        background: item.color, 
                        flexShrink: 0 
                      }} />
                      <span style={{ fontSize: 12, color: C.muted }}>{item.name}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: C.white }}>
                        {item.value}%
                      </span>
                      <span style={{ fontSize: 10, color: C.green, marginLeft: 6 }}>
                        {item.change}
                      </span>
                    </div>
                  </div>
                ))}
                <div style={{ 
                  borderTop: `1px solid ${C.border}`, 
                  paddingTop: 8, 
                  marginTop: 4, 
                  display: 'flex', 
                  justifyContent: 'space-between' 
                }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: C.muted }}>Total</span>
                  <span style={{ 
                    fontFamily: FF.display, 
                    fontSize: 13, 
                    fontWeight: 800, 
                    color: C.white 
                  }}>
                    $42,500
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Line */}
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '22px 24px' 
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: 16 
            }}>
              <p style={{ 
                fontFamily: FF.display, 
                fontSize: 16, 
                fontWeight: 700, 
                color: C.white, 
                margin: 0 
              }}>
                Performance vs Benchmark
              </p>
              <div style={{ display: 'flex', gap: 5 }}>
                {['1M', '3M', '6M', '1Y', 'ALL'].map(tf => (
                  <button 
                    key={tf} 
                    onClick={() => setTimeframe(tf)}
                    style={{ 
                      padding: '4px 10px', 
                      borderRadius: 6, 
                      border: 'none', 
                      cursor: 'pointer', 
                      fontFamily: FF.body, 
                      fontSize: 11, 
                      fontWeight: 600, 
                      transition: 'all .15s', 
                      background: timeframe === tf ? C.neon : C.surface2, 
                      color: timeframe === tf ? '#000' : C.muted 
                    }}>
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: C.muted }} />
                  <YAxis 
                    tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} 
                    tick={{ fontSize: 10, fill: C.muted }} 
                    width={36} 
                  />
                  <Tooltip content={<ChartTip />} />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={C.neon} 
                    strokeWidth={2.5} 
                    dot={false} 
                    name="Portfolio" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="benchmark" 
                    stroke={C.muted2} 
                    strokeWidth={1.5} 
                    dot={false} 
                    strokeDasharray="4 4" 
                    name="Benchmark" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              {[[C.neon, 'Portfolio'], [C.muted2, 'Benchmark']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 18, height: 2, background: c, borderRadius: 99 }} />
                  <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Growth Projection */}
        <div style={{ 
          background: C.surface, 
          border: `1px solid ${C.border}`, 
          borderRadius: 12, 
          padding: '22px 24px', 
          marginBottom: 16 
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: 18 
          }}>
            <p style={{ 
              fontFamily: FF.display, 
              fontSize: 16, 
              fontWeight: 700, 
              color: C.white, 
              margin: 0 
            }}>
              Growth Projections
            </p>
            <div style={{ display: 'flex', gap: 18 }}>
              {[[C.neon, 'Projected'], [C.muted2, 'Conservative'], ['#fff', 'Aggressive']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 16, height: 2, background: c, borderRadius: 99 }} />
                  <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gProj" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={C.neon} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={C.neon} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.muted }} />
                <YAxis 
                  tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} 
                  tick={{ fontSize: 10, fill: C.muted }} 
                  width={40} 
                />
                <Tooltip content={<ChartTip />} />
                <Area 
                  type="monotone" 
                  dataKey="aggressive" 
                  stroke="#fff" 
                  fill="none" 
                  strokeWidth={1.5} 
                  strokeDasharray="4 4" 
                />
                <Area 
                  type="monotone" 
                  dataKey="conservative" 
                  stroke={C.muted2} 
                  fill="none" 
                  strokeWidth={1.5} 
                  strokeDasharray="4 4" 
                />
                <Area 
                  type="monotone" 
                  dataKey="projected" 
                  stroke={C.neon} 
                  fill="url(#gProj)" 
                  strokeWidth={3} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Allocation History Bar */}
        <div style={{ 
          background: C.surface, 
          border: `1px solid ${C.border}`, 
          borderRadius: 12, 
          padding: '22px 24px', 
          marginBottom: 16 
        }}>
          <p style={{ 
            fontFamily: FF.display, 
            fontSize: 16, 
            fontWeight: 700, 
            color: C.white, 
            marginBottom: 18, 
            marginTop: 0 
          }}>
            Asset Allocation Over Time
          </p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={allocationHistory} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.muted }} />
                <YAxis tick={{ fontSize: 10, fill: C.muted }} width={30} />
                <Tooltip content={<ChartTip />} />
                <Bar dataKey="btc" stackId="a" fill={C.neon} name="Bitcoin" radius={[0, 0, 0, 0]} />
                <Bar dataKey="eth" stackId="a" fill="#fff" name="Ethereum" radius={[0, 0, 0, 0]} />
                <Bar dataKey="alt" stackId="a" fill="#555" name="Altcoins" radius={[0, 0, 0, 0]} />
                <Bar dataKey="other" stackId="a" fill="#bbb" name="Other" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: 18, marginTop: 12, flexWrap: 'wrap' }}>
            {[[C.neon, 'Bitcoin'], ['#fff', 'Ethereum'], ['#555', 'Altcoins'], ['#bbb', 'Other']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
                <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations + Risk */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '22px 24px' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <TrendingUp size={15} color={C.neon} />
              <p style={{ 
                fontFamily: FF.display, 
                fontSize: 15, 
                fontWeight: 700, 
                color: C.white, 
                margin: 0 
              }}>
                Optimization Suggestions
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Increase Bitcoin allocation by 5% for better risk-adjusted returns',
                'Consider reducing Altcoin exposure by 3% to balance risk',
                'Add 2% more to Stablecoins for an emergency fund buffer',
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <ChevronRight size={13} color={C.neon} style={{ flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontSize: 13, color: C.muted2, lineHeight: 1.55, margin: 0 }}>
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ 
            background: C.surface, 
            border: `1px solid ${C.border}`, 
            borderRadius: 12, 
            padding: '22px 24px' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
              <Shield size={15} color={C.neon} />
              <p style={{ 
                fontFamily: FF.display, 
                fontSize: 15, 
                fontWeight: 700, 
                color: C.white, 
                margin: 0 
              }}>
                Risk Analysis
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                ['Portfolio Risk Score', '72', 72],
                ['Diversification Score', '85', 85],
                ['Liquidity Score', '60', 60]
              ].map(([label, score, pct]) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: C.muted }}>{label}</span>
                    <span style={{ 
                      fontFamily: FF.display, 
                      fontSize: 13, 
                      fontWeight: 800, 
                      color: C.neon 
                    }}>
                      {score}/100
                    </span>
                  </div>
                  <div style={{ height: 4, background: C.border2, borderRadius: 99 }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${pct}%`, 
                      background: pct > 75 ? C.neon : pct > 50 ? C.yellow : C.red, 
                      borderRadius: 99, 
                      transition: 'width .5s' 
                    }} />
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: C.muted, marginTop: 16, lineHeight: 1.6 }}>
              Your portfolio is well-diversified but has moderate exposure to high-volatility assets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;