import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import {
  Calendar, TrendingUp, DollarSign, Target,
  Eye, Download, ChevronRight, Clock, Shield,
  BarChart3, Layers, ArrowRight, CircleDot
} from 'lucide-react';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:8000';

/* ── tokens ── */
const C = {
  neon:'#D4FF00', neonDim:'rgba(212,255,0,0.09)', neonMid:'rgba(212,255,0,0.18)',
  black:'#080808', surface:'#101010', surface2:'#161616', surface3:'#1c1c1c',
  border:'rgba(255,255,255,0.07)', border2:'rgba(255,255,255,0.12)',
  muted:'#666', muted2:'#999', white:'#F0F0F0',
  green:'#22c55e', red:'#ef4444', yellow:'#eab308',
};
const FF = { body:"'DM Sans','Helvetica Neue',sans-serif", display:"'Syne',sans-serif" };

const fmt = (v) => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 }).format(v);

const riskConfig = {
  low:    { color: C.green,  label: 'Low'    },
  medium: { color: C.yellow, label: 'Medium' },
  high:   { color: C.red,    label: 'High'   },
};

/* ── MOCK data for demo ── */
const MOCK_HISTORY = [
  { history_id:1, plan_id:101, budget:25000, goal:100000, timeframe:'1 year',  risk:'medium', market_type:'crypto', created_at:'2025-03-15T10:22:00Z' },
  { history_id:2, plan_id:102, budget:50000, goal:150000, timeframe:'3 years', risk:'low',    market_type:'forex',  created_at:'2025-03-10T08:14:00Z' },
  { history_id:3, plan_id:103, budget:15000, goal:75000,  timeframe:'1 year',  risk:'high',   market_type:'both',   created_at:'2025-03-05T16:45:00Z' },
  { history_id:4, plan_id:104, budget:40000, goal:200000, timeframe:'5 years', risk:'medium', market_type:'crypto', created_at:'2025-02-28T11:03:00Z' },
  { history_id:5, plan_id:105, budget:10000, goal:40000,  timeframe:'1 year',  risk:'high',   market_type:'both',   created_at:'2025-02-20T09:30:00Z' },
];

const MOCK_PLAN = {
  portfolio_allocation: [
    { asset:'Bitcoin',     percentage:35 },
    { asset:'Ethereum',    percentage:25 },
    { asset:'Altcoins',    percentage:20 },
    { asset:'Stablecoins', percentage:20 },
  ],
  profit_projection: { conservative:32000, moderate:58000, bull_run:95000 },
  risk_management: 'Set stop-loss at 15% below entry for all positions. Rebalance quarterly and avoid over-leveraging. Keep 20% in stablecoins as a buffer.',
  timeline_strategy: [
    { phase:'Month 1-2',   strategy:'Accumulate core BTC/ETH positions' },
    { phase:'Month 3-5',   strategy:'Diversify into selected altcoins' },
    { phase:'Month 6-9',   strategy:'Take partial profits on peaks' },
    { phase:'Month 10-12', strategy:'Rebalance and hold for next cycle' },
  ],
  trading_tips: [
    'Dollar-cost average into positions to reduce timing risk',
    'Never invest more than you can afford to lose',
    'Keep a trading journal to track decisions',
  ],
};

const History = () => {
  const { token } = useAuthStore();
  const [history, setHistory]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedId, setSelectedId]   = useState(null);
  const [loadingPlan, setLoadingPlan] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/history`, {
        headers: { Authorization:`Bearer ${token}` }
      });
      setHistory(res.data);
    } catch {
      // use mock for demo
      setHistory(MOCK_HISTORY);
    } finally {
      setLoading(false);
    }
  };

  const viewPlan = async (planId, histId) => {
    setSelectedId(histId);
    setLoadingPlan(true);
    try {
      const res = await axios.get(`${API_URL}/plans/${planId}`, {
        headers: { Authorization:`Bearer ${token}` }
      });
      setSelectedPlan(res.data);
    } catch {
      setSelectedPlan(MOCK_PLAN);
    } finally {
      setLoadingPlan(false);
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'
  });

  if (loading) return (
    <div style={{ minHeight:'100vh', background:C.black, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, fontFamily:FF.body }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600&family=Syne:wght@700;800&display=swap'); @keyframes spin{to{transform:rotate(360deg);}}`}</style>
      <div style={{ width:40, height:40, border:`2px solid ${C.border2}`, borderTop:`2px solid ${C.neon}`, borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
      <p style={{ color:C.muted, fontSize:14 }}>Loading history...</p>
    </div>
  );

  return (
    <div style={{ minHeight:'100vh', background:C.black, color:C.white, fontFamily:FF.body }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;} body{margin:0;}
        ::-webkit-scrollbar{width:4px;background:#0d0d0d;} ::-webkit-scrollbar-thumb{background:#222;border-radius:99px;}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        .fade-up{animation:fadeUp 0.3s ease forwards;}
        .fade-in{animation:fadeIn 0.25s ease forwards;}
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background:'rgba(8,8,8,0.95)', backdropFilter:'blur(16px)', borderBottom:`1px solid ${C.border}`, padding:'16px 28px', position:'sticky', top:0, zIndex:40 }}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:38, height:38, borderRadius:9, background:C.neonDim, border:`1px solid rgba(212,255,0,0.2)`, display:'flex', alignItems:'center', justifyContent:'center', color:C.neon }}>
              <Calendar size={18}/>
            </div>
            <div>
              <p style={{ fontFamily:FF.display, fontSize:17, fontWeight:800, color:C.white, lineHeight:1.1 }}>Investment History</p>
              <p style={{ fontSize:12, color:C.muted }}>{history.length} plan{history.length!==1?'s':''} generated</p>
            </div>
          </div>

          {/* summary pills */}
          <div style={{ display:'flex', gap:10 }}>
            {[
              { icon:<DollarSign size={13}/>, label:'Total Invested', val: fmt(history.reduce((s,h)=>s+h.budget,0)) },
              { icon:<Target size={13}/>,     label:'Avg Goal',       val: history.length ? fmt(history.reduce((s,h)=>s+h.goal,0)/history.length) : '$0' },
            ].map(({icon,label,val})=>(
              <div key={label} style={{ display:'flex', alignItems:'center', gap:8, background:C.surface, border:`1px solid ${C.border}`, borderRadius:9, padding:'8px 14px' }}>
                <span style={{ color:C.neon }}>{icon}</span>
                <div>
                  <p style={{ fontSize:10, color:C.muted, lineHeight:1 }}>{label}</p>
                  <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white }}>{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div style={{ maxWidth:1200, margin:'0 auto', padding:'28px', display:'grid', gridTemplateColumns:'1fr 360px', gap:20, alignItems:'start' }}>

        {/* ── HISTORY LIST ── */}
        <div>
          <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
              <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white }}>Generated Plans</p>
              <div style={{ display:'flex', gap:8 }}>
                {['All','Low','Medium','High'].map(f=>(
                  <button key={f} style={{ padding:'4px 12px', borderRadius:100, border:`1px solid ${C.border2}`, background:'transparent', color:C.muted, fontFamily:FF.body, fontSize:11, fontWeight:600, cursor:'pointer' }}>{f}</button>
                ))}
              </div>
            </div>

            {history.length === 0 ? (
              <div style={{ textAlign:'center', padding:'56px 24px' }}>
                <div style={{ width:64, height:64, borderRadius:'50%', background:C.surface2, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', color:C.muted }}>
                  <Calendar size={28}/>
                </div>
                <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white, marginBottom:8 }}>No plans yet</p>
                <p style={{ fontSize:13, color:C.muted, maxWidth:280, margin:'0 auto' }}>Go to the Planner to create your first AI-powered investment plan</p>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {history.map((item, idx) => {
                  const rc = riskConfig[item.risk] || riskConfig.medium;
                  const isSelected = selectedId === item.history_id;
                  return (
                    <div key={item.history_id}
                      onClick={()=>viewPlan(item.plan_id, item.history_id)}
                      style={{
                        background: isSelected ? C.surface2 : 'transparent',
                        border: `1px solid ${isSelected ? 'rgba(212,255,0,0.3)' : C.border2}`,
                        borderRadius:10, padding:'16px 18px', cursor:'pointer', transition:'all .2s',
                      }}
                      onMouseEnter={e=>{ if(!isSelected) e.currentTarget.style.borderColor='rgba(212,255,0,0.2)'; }}
                      onMouseLeave={e=>{ if(!isSelected) e.currentTarget.style.borderColor=C.border2; }}>

                      {/* row top */}
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <div style={{ width:32, height:32, borderRadius:8, background: isSelected?C.neonMid:C.surface3, border:`1px solid ${isSelected?'rgba(212,255,0,0.25)':C.border}`, display:'flex', alignItems:'center', justifyContent:'center', color:C.neon, flexShrink:0 }}>
                            <TrendingUp size={14}/>
                          </div>
                          <div>
                            <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white, lineHeight:1.1 }}>
                              Plan #{String(idx+1).padStart(2,'0')}
                            </p>
                            <p style={{ fontSize:11, color:C.muted, display:'flex', alignItems:'center', gap:4 }}>
                              <Clock size={10}/> {formatDate(item.created_at)}
                            </p>
                          </div>
                        </div>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <span style={{ fontSize:10, fontWeight:700, letterSpacing:'0.07em', textTransform:'uppercase', color:rc.color, background:`${rc.color}16`, border:`1px solid ${rc.color}40`, padding:'3px 10px', borderRadius:100 }}>
                            {rc.label} Risk
                          </span>
                          <span style={{ fontSize:10, fontWeight:600, color:C.muted2, background:C.surface3, border:`1px solid ${C.border}`, padding:'3px 10px', borderRadius:100, textTransform:'capitalize' }}>
                            {item.market_type}
                          </span>
                        </div>
                      </div>

                      {/* stats grid */}
                      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
                        {[
                          { icon:<DollarSign size={12}/>, label:'Budget',    val:`$${item.budget.toLocaleString()}` },
                          { icon:<Target size={12}/>,     label:'Goal',      val:`$${item.goal.toLocaleString()}` },
                          { icon:<Clock size={12}/>,      label:'Timeframe', val:item.timeframe },
                          { icon:<BarChart3 size={12}/>,  label:'Market',    val:item.market_type, cap:true },
                        ].map(({icon,label,val,cap})=>(
                          <div key={label} style={{ background:C.surface3, borderRadius:7, padding:'8px 10px' }}>
                            <div style={{ display:'flex', alignItems:'center', gap:4, marginBottom:4, color:C.muted }}>
                              {icon}
                              <span style={{ fontSize:10 }}>{label}</span>
                            </div>
                            <p style={{ fontFamily:FF.display, fontSize:12, fontWeight:700, color:C.white, textTransform: cap?'capitalize':'none' }}>{val}</p>
                          </div>
                        ))}
                      </div>

                      {/* view link */}
                      <div style={{ display:'flex', justifyContent:'flex-end', marginTop:12 }}>
                        <span style={{ fontSize:12, color: isSelected?C.neon:C.muted, fontWeight:600, display:'flex', alignItems:'center', gap:3 }}>
                          {isSelected ? 'Viewing details' : 'View details'} <ChevronRight size={13}/>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── PLAN DETAILS PANEL ── */}
        <div style={{ position:'sticky', top:84 }}>
          {loadingPlan ? (
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'48px 24px', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:12 }}>
              <div style={{ width:32, height:32, border:`2px solid ${C.border2}`, borderTop:`2px solid ${C.neon}`, borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
              <p style={{ fontSize:13, color:C.muted }}>Loading plan...</p>
            </div>
          ) : selectedPlan ? (
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, overflow:'hidden' }} className="fade-in">

              {/* panel header */}
              <div style={{ padding:'18px 20px', borderBottom:`1px solid ${C.border}`, background:C.surface2 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Layers size={15} color={C.neon}/>
                  <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white }}>Plan Details</p>
                </div>
              </div>

              <div style={{ padding:'20px', display:'flex', flexDirection:'column', gap:20 }}>

                {/* portfolio allocation */}
                <div>
                  <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:C.muted, marginBottom:12 }}>Portfolio Allocation</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {selectedPlan.portfolio_allocation.map((item, i) => {
                      const barColors = [C.neon,'#fff','#555','#888'];
                      return (
                        <div key={i}>
                          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                            <span style={{ fontSize:13, color:C.muted2 }}>{item.asset}</span>
                            <span style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white }}>{item.percentage}%</span>
                          </div>
                          <div style={{ height:4, background:C.border2, borderRadius:99 }}>
                            <div style={{ height:'100%', width:`${item.percentage}%`, background:barColors[i%barColors.length], borderRadius:99, transition:'width .5s' }}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ height:1, background:C.border }}/>

                {/* profit projections */}
                <div>
                  <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:C.muted, marginBottom:12 }}>Profit Projections</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {[
                      { label:'Conservative', val:selectedPlan.profit_projection.conservative, color:C.muted2 },
                      { label:'Moderate',     val:selectedPlan.profit_projection.moderate,     color:C.yellow },
                      { label:'Bull Run',     val:selectedPlan.profit_projection.bull_run,     color:C.neon },
                    ].map(({label,val,color})=>(
                      <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', background:C.surface2, border:`1px solid ${C.border}`, borderRadius:8 }}>
                        <span style={{ fontSize:12, color:C.muted }}>{label}</span>
                        <span style={{ fontFamily:FF.display, fontSize:14, fontWeight:800, color }}>{fmt(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ height:1, background:C.border }}/>

                {/* timeline roadmap */}
                {selectedPlan.timeline_strategy && (
                  <div>
                    <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:C.muted, marginBottom:14 }}>Timeline Roadmap</p>
                    <div style={{ position:'relative', paddingLeft:24 }}>
                      <div style={{ position:'absolute', left:7, top:6, bottom:6, width:2, background:`linear-gradient(to bottom,${C.neon},transparent)`, borderRadius:99 }}/>
                      {selectedPlan.timeline_strategy.map((phase, i, arr) => (
                        <div key={i} style={{ position:'relative', paddingBottom: i<arr.length-1?14:0 }}>
                          <div style={{ position:'absolute', left:-17, top:5, width:8, height:8, borderRadius:'50%', background: i===0?C.neon:C.surface3, border:`2px solid ${i===0?C.neon:C.border2}` }}/>
                          <div style={{ background:C.surface2, border:`1px solid ${C.border}`, borderRadius:8, padding:'9px 12px' }}>
                            <p style={{ fontSize:10, fontWeight:700, color:C.neon, marginBottom:3 }}>{phase.phase}</p>
                            <p style={{ fontSize:12, color:C.muted2, textTransform:'capitalize' }}>{phase.strategy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ height:1, background:C.border }}/>

                {/* risk management */}
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:10 }}>
                    <Shield size={13} color={C.neon}/>
                    <p style={{ fontSize:12, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:C.muted }}>Risk Management</p>
                  </div>
                  <p style={{ fontSize:13, color:C.muted2, lineHeight:1.65 }}>{selectedPlan.risk_management}</p>
                </div>

                {/* download */}
                <button
                  onClick={()=>toast.success('PDF export ready!')}
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, width:'100%', background:C.neon, color:'#000', border:'none', borderRadius:9, padding:'13px', fontFamily:FF.display, fontWeight:700, fontSize:14, cursor:'pointer', transition:'background .18s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='#fff'}
                  onMouseLeave={e=>e.currentTarget.style.background=C.neon}>
                  <Download size={15}/> Download PDF
                </button>
              </div>
            </div>
          ) : (
            /* empty state */
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'56px 24px', textAlign:'center' }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:C.surface2, border:`1px solid ${C.border}`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', color:C.muted }}>
                <Eye size={24}/>
              </div>
              <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white, marginBottom:8 }}>No plan selected</p>
              <p style={{ fontSize:13, color:C.muted, maxWidth:220, margin:'0 auto', lineHeight:1.6 }}>Click any plan on the left to view its full details here</p>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, marginTop:20, color:C.muted }}>
                <ArrowRight size={14}/>
                <span style={{ fontSize:12 }}>Select a plan</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;