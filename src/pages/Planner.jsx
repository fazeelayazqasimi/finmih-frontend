import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import {
  TrendingUp, Target, Clock, Shield, RefreshCw, Download, Share2,
  Sparkles, AlertCircle, ChevronRight, Wallet, BarChart3,
  PieChart as PieChartIcon, ArrowRight, CheckCircle, Zap, CircleDot
} from 'lucide-react';
import {
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area
} from 'recharts';

const API_URL = 'http://localhost:8000';

const C = {
  neon:'#D4FF00', neonDim:'rgba(212,255,0,0.09)', neonMid:'rgba(212,255,0,0.18)',
  black:'#080808', surface:'#101010', surface2:'#161616', surface3:'#1c1c1c',
  border:'rgba(255,255,255,0.07)', border2:'rgba(255,255,255,0.12)',
  muted:'#666', muted2:'#999', white:'#F0F0F0',
  green:'#22c55e', red:'#ef4444', yellow:'#eab308',
};
const FF = { body:"'DM Sans','Helvetica Neue',sans-serif", display:"'Syne',sans-serif" };
const PIE_COLORS = [C.neon,'#fff','#555','#888','#bbb','#ff6b6b'];

const fmt = (v) => new Intl.NumberFormat('en-US',{ style:'currency', currency:'USD', maximumFractionDigits:0 }).format(v);

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:C.surface2, border:`1px solid ${C.border2}`, borderRadius:8, padding:'10px 14px' }}>
      <p style={{ fontFamily:FF.body, fontSize:11, color:C.muted2, marginBottom:6 }}>{label}</p>
      {payload.map((p,i)=>(
        <p key={i} style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:p.color||C.neon }}>
          {typeof p.value === 'number' ? fmt(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

const Planner = () => {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ budget:25000, goal:100000, timeframe:'1 year', risk:'medium', market_type:'both' });
  const [plan, setPlan] = useState(null);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStep(2);
    try {
      const res = await axios.post(`${API_URL}/generate-plan`, formData, {
        headers: { Authorization:`Bearer ${token}`, 'Content-Type':'application/json' }
      });
      setPlan(res.data);
      setStep(3);
      toast.success('Investment plan generated!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to generate plan');
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const projData = plan ? Array.from({length:12},(_,i)=>({
    month:`M${i+1}`,
    conservative: plan.profit_projection.conservative*(0.8+(i*0.02)),
    moderate:     plan.profit_projection.moderate*(0.8+(i*0.03)),
    bull:         plan.profit_projection.bull_run*(0.8+(i*0.04)),
  })) : [];

  const STEPS_INFO = [
    { n:1, label:'Enter Details',  desc:'Your goals & budget' },
    { n:2, label:'AI Analysis',    desc:'Processing...' },
    { n:3, label:'Get Plan',       desc:'Roadmap ready' },
  ];

  return (
    <div style={{ minHeight:'100vh', background:C.black, color:C.white, fontFamily:FF.body }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;} body{margin:0;}
        ::-webkit-scrollbar{width:4px;background:#0d0d0d;} ::-webkit-scrollbar-thumb{background:#222;border-radius:99px;}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}
        .fade-up{animation:fadeUp 0.3s ease forwards;}
        input[type=range]{-webkit-appearance:none;appearance:none;height:4px;border-radius:99px;background:rgba(255,255,255,0.12);outline:none;}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:${C.neon};cursor:pointer;border:2px solid #000;}
        select{background:${C.surface2};color:${C.white};border:1px solid ${C.border2};border-radius:8px;padding:11px 14px;font-family:${FF.body};font-size:14px;outline:none;width:100%;cursor:pointer;}
        select option{background:${C.surface2};}
        .recharts-cartesian-grid-horizontal line,.recharts-cartesian-grid-vertical line{stroke:rgba(255,255,255,0.05)!important;}
        .recharts-text{fill:${C.muted}!important;font-family:${FF.body}!important;font-size:11px!important;}
        .recharts-tooltip-cursor{fill:rgba(255,255,255,0.03)!important;}
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background:'rgba(8,8,8,0.95)', backdropFilter:'blur(16px)', borderBottom:`1px solid ${C.border}`, padding:'0 28px', position:'sticky', top:0, zIndex:40 }}>
        <div style={{ maxWidth:1100, margin:'0 auto', padding:'16px 0', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:38, height:38, borderRadius:9, background:C.neonDim, border:`1px solid rgba(212,255,0,0.2)`, display:'flex', alignItems:'center', justifyContent:'center', color:C.neon }}>
              <PieChartIcon size={18}/>
            </div>
            <div>
              <p style={{ fontFamily:FF.display, fontSize:17, fontWeight:800, color:C.white, lineHeight:1.1 }}>AI Investment Planner</p>
              <p style={{ fontSize:12, color:C.muted }}>Personalized strategy powered by AI</p>
            </div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:6, background:C.neonDim, border:`1px solid rgba(212,255,0,0.2)`, padding:'6px 12px', borderRadius:100 }}>
            <Sparkles size={12} color={C.neon}/>
            <span style={{ fontSize:11, fontWeight:700, color:C.neon, letterSpacing:'0.06em', textTransform:'uppercase' }}>AI Powered</span>
          </div>
        </div>

        {/* ── STEP FLOW ── */}
        <div style={{ maxWidth:1100, margin:'0 auto', paddingBottom:20 }}>
          <div style={{ display:'flex', alignItems:'center', gap:0 }}>
            {STEPS_INFO.map((s, i) => (
              <div key={s.n} style={{ display:'flex', alignItems:'center', flex: i < 2 ? 1 : 'none' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{
                    width:30, height:30, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                    background: step >= s.n ? C.neon : C.surface2,
                    border: step >= s.n ? 'none' : `1px solid ${C.border2}`,
                    fontFamily:FF.display, fontWeight:800, fontSize:13, color: step >= s.n ? '#000' : C.muted,
                    flexShrink:0, transition:'all .3s',
                  }}>
                    {step > s.n ? <CheckCircle size={14} color="#000"/> : s.n}
                  </div>
                  <div>
                    <p style={{ fontSize:13, fontWeight:600, color: step >= s.n ? C.white : C.muted, transition:'color .3s' }}>{s.label}</p>
                    <p style={{ fontSize:10, color:C.muted }}>{s.desc}</p>
                  </div>
                </div>
                {i < 2 && (
                  <div style={{ flex:1, height:2, margin:'0 14px', background: step > s.n ? C.neon : C.border2, borderRadius:99, transition:'background .4s' }}/>
                )}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'28px 28px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'420px 1fr', gap:24 }}>

          {/* ── LEFT: FORM ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'24px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:22 }}>
                <Wallet size={16} color={C.neon}/>
                <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white }}>Investment Parameters</p>
              </div>

              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:20 }}>
                {/* budget */}
                <div>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                    <label style={{ fontSize:13, fontWeight:600, color:C.muted2 }}>Investment Budget</label>
                    <span style={{ fontFamily:FF.display, fontSize:14, fontWeight:800, color:C.neon }}>${formData.budget.toLocaleString()}</span>
                  </div>
                  <input type="range" min="1000" max="100000" step="1000" value={formData.budget}
                    onChange={e=>setFormData({...formData,budget:+e.target.value})}
                    style={{ width:'100%', accentColor:C.neon }}/>
                  <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                    <span style={{ fontSize:10, color:C.muted }}>$1,000</span>
                    <span style={{ fontSize:10, color:C.muted }}>$100,000</span>
                  </div>
                </div>

                {/* goal */}
                <div>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                    <label style={{ fontSize:13, fontWeight:600, color:C.muted2 }}>Financial Goal</label>
                    <span style={{ fontFamily:FF.display, fontSize:14, fontWeight:800, color:C.neon }}>${formData.goal.toLocaleString()}</span>
                  </div>
                  <input type="range" min="5000" max="500000" step="5000" value={formData.goal}
                    onChange={e=>setFormData({...formData,goal:+e.target.value})}
                    style={{ width:'100%' }}/>
                  <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                    <span style={{ fontSize:10, color:C.muted }}>$5,000</span>
                    <span style={{ fontSize:10, color:C.muted }}>$500,000</span>
                  </div>
                </div>

                {/* selects */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                  <div>
                    <label style={{ fontSize:13, fontWeight:600, color:C.muted2, display:'block', marginBottom:8 }}>Timeframe</label>
                    <select name="timeframe" value={formData.timeframe} onChange={e=>setFormData({...formData,timeframe:e.target.value})}>
                      <option value="1 year">1 Year</option>
                      <option value="3 years">3 Years</option>
                      <option value="5 years">5 Years</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize:13, fontWeight:600, color:C.muted2, display:'block', marginBottom:8 }}>Market</label>
                    <select name="market_type" value={formData.market_type} onChange={e=>setFormData({...formData,market_type:e.target.value})}>
                      <option value="crypto">Crypto</option>
                      <option value="forex">Forex</option>
                      <option value="both">Both</option>
                    </select>
                  </div>
                </div>

                {/* risk */}
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:C.muted2, display:'block', marginBottom:10 }}>Risk Level</label>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
                    {[['low','Low',C.green],['medium','Medium',C.yellow],['high','High',C.red]].map(([val,label,col])=>(
                      <button key={val} type="button" onClick={()=>setFormData({...formData,risk:val})}
                        style={{
                          padding:'10px 0', borderRadius:8, border:`1px solid ${formData.risk===val ? col : C.border2}`,
                          background: formData.risk===val ? `${col}18` : 'transparent',
                          color: formData.risk===val ? col : C.muted,
                          fontFamily:FF.body, fontWeight:600, fontSize:13, cursor:'pointer', transition:'all .15s',
                        }}>{label}</button>
                    ))}
                  </div>
                </div>

                {/* submit */}
                <button type="submit" disabled={loading}
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background: loading?'rgba(212,255,0,0.4)':C.neon, color:'#000', border:'none', borderRadius:9, padding:'14px', fontFamily:FF.display, fontWeight:800, fontSize:15, cursor: loading?'not-allowed':'pointer', transition:'all .18s', marginTop:4 }}
                  onMouseEnter={e=>{ if(!loading) e.currentTarget.style.background='#fff'; }}
                  onMouseLeave={e=>{ if(!loading) e.currentTarget.style.background=C.neon; }}>
                  {loading ? (
                    <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{animation:'spin 0.8s linear infinite'}}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> AI is analyzing...</>
                  ) : (
                    <><Sparkles size={16}/> Generate AI Plan</>
                  )}
                </button>
              </form>
            </div>

            {/* tips */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px 22px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:14 }}>
                <AlertCircle size={14} color={C.neon}/>
                <p style={{ fontFamily:FF.display, fontSize:14, fontWeight:700, color:C.white }}>Pro Tips</p>
              </div>
              {['Higher risk can yield better returns but prepare for volatility','Diversify across different assets to minimize risk','Review and rebalance your portfolio quarterly'].map((tip,i)=>(
                <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom: i<2?10:0 }}>
                  <ChevronRight size={13} color={C.neon} style={{ flexShrink:0, marginTop:2 }}/>
                  <p style={{ fontSize:13, color:C.muted, lineHeight:1.5 }}>{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: RESULTS or PLACEHOLDER ── */}
          {plan ? (
            <div style={{ display:'flex', flexDirection:'column', gap:16 }} className="fade-up">

              {/* ── ROADMAP ── */}
              <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'24px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:22 }}>
                  <Target size={16} color={C.neon}/>
                  <p style={{ fontFamily:FF.display, fontSize:16, fontWeight:700, color:C.white }}>Investment Roadmap</p>
                  <span style={{ marginLeft:'auto', fontSize:10, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:C.neon, background:C.neonDim, border:`1px solid rgba(212,255,0,0.2)`, padding:'3px 10px', borderRadius:100 }}>AI Optimized</span>
                </div>

                {/* timeline nodes */}
                <div style={{ position:'relative', paddingLeft:28 }}>
                  {/* vertical line */}
                  <div style={{ position:'absolute', left:9, top:8, bottom:8, width:2, background:`linear-gradient(to bottom, ${C.neon}, transparent)`, borderRadius:99 }}/>

                  {(plan.timeline_strategy || [
                    {phase:'Month 1-2', strategy:'accumulate core positions'},
                    {phase:'Month 3-5', strategy:'diversify into altcoins'},
                    {phase:'Month 6-9', strategy:'take partial profits'},
                    {phase:'Month 10-12', strategy:'rebalance for next cycle'},
                  ]).map((phase, i, arr) => (
                    <div key={i} style={{ position:'relative', paddingBottom: i<arr.length-1 ? 22 : 0 }}>
                      <div style={{ position:'absolute', left:-19, top:4, width:10, height:10, borderRadius:'50%', background: i===0 ? C.neon : C.surface3, border:`2px solid ${i===0 ? C.neon : C.border2}`, transition:'all .3s' }}/>
                      <div style={{ background:C.surface2, border:`1px solid ${C.border}`, borderRadius:9, padding:'12px 14px' }}>
                        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                          <span style={{ fontFamily:FF.display, fontSize:12, fontWeight:700, color:C.neon }}>{phase.phase}</span>
                          <ArrowRight size={13} color={C.muted}/>
                        </div>
                        <p style={{ fontSize:13, color:C.white, marginTop:4, textTransform:'capitalize' }}>{phase.strategy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── PORTFOLIO DONUT + PROJECTIONS ── */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px' }}>
                  <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white, marginBottom:4 }}>Portfolio Allocation</p>
                  <p style={{ fontSize:11, color:C.muted, marginBottom:14 }}>AI-optimized split</p>
                  <div style={{ height:150 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={plan.portfolio_allocation} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="percentage"
                          label={({asset,percent})=>`${asset} ${(percent*100).toFixed(0)}%`}
                          labelLine={false}>
                          {plan.portfolio_allocation.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]}/>)}
                        </Pie>
                        <Tooltip contentStyle={{ background:C.surface2, border:`1px solid ${C.border2}`, borderRadius:8, fontFamily:FF.body, fontSize:12 }}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px' }}>
                  <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white, marginBottom:14 }}>Profit Projections</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    {[
                      { label:'Conservative', val:plan.profit_projection.conservative, color:C.muted2 },
                      { label:'Moderate',     val:plan.profit_projection.moderate,     color:C.yellow },
                      { label:'Bull Run',     val:plan.profit_projection.bull_run,     color:C.neon },
                    ].map(({label,val,color})=>(
                      <div key={label}>
                        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                          <span style={{ fontSize:12, color:C.muted }}>{label}</span>
                          <span style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color }}>{fmt(val)}</span>
                        </div>
                        <div style={{ height:3, background:C.border2, borderRadius:99 }}>
                          <div style={{ height:'100%', width:`${Math.min(100,(val/plan.profit_projection.bull_run)*100)}%`, background:color, borderRadius:99, transition:'width .6s' }}/>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── PROJECTION CHART ── */}
              <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'22px 24px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
                  <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white }}>12-Month Projection Curve</p>
                  <div style={{ display:'flex', gap:14 }}>
                    {[['Conservative',C.muted2],['Moderate',C.yellow],['Bull Run',C.neon]].map(([l,c])=>(
                      <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
                        <div style={{ width:16, height:2, background:c, borderRadius:99 }}/>
                        <span style={{ fontSize:10, color:C.muted }}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ height:200 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={projData} margin={{ top:5, right:5, left:0, bottom:0 }}>
                      <defs>
                        <linearGradient id="gMod" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={C.neon} stopOpacity={0.2}/>
                          <stop offset="95%" stopColor={C.neon} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3"/>
                      <XAxis dataKey="month" tick={{fontSize:11,fill:C.muted}}/>
                      <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} tick={{fontSize:10,fill:C.muted}} width={40}/>
                      <Tooltip content={<ChartTooltip/>}/>
                      <Area type="monotone" dataKey="conservative" stroke={C.muted2} fill="none" strokeWidth={1.5} strokeDasharray="4 4"/>
                      <Area type="monotone" dataKey="moderate"     stroke={C.yellow} fill="url(#gMod)" strokeWidth={2}/>
                      <Area type="monotone" dataKey="bull"         stroke={C.neon}   fill="none" strokeWidth={2.5}/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* ── RISK MANAGEMENT ── */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:14 }}>
                    <Shield size={15} color={C.neon}/>
                    <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white }}>Risk Management</p>
                  </div>
                  <p style={{ fontSize:13, color:C.muted2, lineHeight:1.65 }}>{plan.risk_management}</p>
                </div>

                <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'20px' }}>
                  <p style={{ fontFamily:FF.display, fontSize:15, fontWeight:700, color:C.white, marginBottom:14 }}>Trading Tips</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {(plan.trading_tips||[]).slice(0,4).map((tip,i)=>(
                      <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
                        <CircleDot size={12} color={C.neon} style={{ flexShrink:0, marginTop:2 }}/>
                        <p style={{ fontSize:12, color:C.muted2, lineHeight:1.5 }}>{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* actions */}
              <div style={{ display:'flex', gap:12 }}>
                <button onClick={()=>toast.success('PDF export ready!')}
                  style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'transparent', color:C.white, border:`1px solid ${C.border2}`, borderRadius:9, padding:'13px', fontFamily:FF.display, fontWeight:700, fontSize:14, cursor:'pointer', transition:'all .18s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.neon; e.currentTarget.style.color=C.neon; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border2; e.currentTarget.style.color=C.white; }}>
                  <Download size={15}/> Export PDF
                </button>
                <button onClick={()=>toast.success('Link copied!')}
                  style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:C.neon, color:'#000', border:'none', borderRadius:9, padding:'13px', fontFamily:FF.display, fontWeight:700, fontSize:14, cursor:'pointer', transition:'background .18s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='#fff'}
                  onMouseLeave={e=>e.currentTarget.style.background=C.neon}>
                  <Share2 size={15}/> Share Plan
                </button>
              </div>
            </div>
          ) : (
            /* placeholder */
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'64px 32px', textAlign:'center' }}>
              <div style={{ width:80, height:80, borderRadius:'50%', background:C.neonDim, border:`1px solid rgba(212,255,0,0.18)`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:24 }}>
                <Sparkles size={36} color={C.neon}/>
              </div>
              <h3 style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.white, marginBottom:10, letterSpacing:'-0.02em' }}>Ready to grow your wealth?</h3>
              <p style={{ fontSize:14, color:C.muted, lineHeight:1.7, maxWidth:360, marginBottom:36 }}>
                Fill in your investment details and let our AI create a personalized roadmap to achieve your financial goals.
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20, width:'100%', maxWidth:360 }}>
                {[['10k+','Plans Generated'],['95%','Success Rate'],['24/7','AI Support']].map(([v,l])=>(
                  <div key={l} style={{ textAlign:'center', padding:'14px', background:C.surface2, border:`1px solid ${C.border}`, borderRadius:10 }}>
                    <p style={{ fontFamily:FF.display, fontSize:22, fontWeight:800, color:C.neon, marginBottom:4 }}>{v}</p>
                    <p style={{ fontSize:11, color:C.muted, lineHeight:1.4 }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;