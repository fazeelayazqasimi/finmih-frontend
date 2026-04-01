import { Link } from 'react-router-dom';
import {
  TrendingUp, Shield, BarChart3, Bitcoin,
  ArrowRight, CheckCircle, Star, Menu, X,
  Zap, Target, Globe, ChevronRight,
} from 'lucide-react';
import { useState, useEffect } from 'react';

/* ── design tokens ── */
const C = {
  neon:    '#D4FF00',
  neonDim: 'rgba(212,255,0,0.10)',
  neonMid: 'rgba(212,255,0,0.22)',
  black:   '#080808',
  surface: '#111111',
  surface2:'#161616',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.13)',
  muted:   '#777777',
  white:   '#F2F2F2',
};
const FF = {
  body:    "'DM Sans', 'Helvetica Neue', sans-serif",
  display: "'Syne', sans-serif",
};

/* ── base button styles ── */
const btnPrimary = {
  display:'inline-flex', alignItems:'center', gap:8,
  background:C.neon, color:'#000',
  fontFamily:FF.body, fontWeight:700, fontSize:14,
  letterSpacing:'0.02em', padding:'12px 24px',
  borderRadius:6, border:'none', cursor:'pointer',
  textDecoration:'none', transition:'all .18s', whiteSpace:'nowrap',
};
const btnOutline = {
  display:'inline-flex', alignItems:'center', gap:8,
  background:'transparent', color:C.white,
  fontFamily:FF.body, fontWeight:600, fontSize:14,
  letterSpacing:'0.02em', padding:'12px 24px',
  borderRadius:6, border:`1px solid ${C.border2}`,
  cursor:'pointer', textDecoration:'none',
  transition:'all .18s', whiteSpace:'nowrap',
};

/* ── NavLink ── */
function NavLink({ href, children }) {
  const [h, setH] = useState(false);
  return (
    <a href={href}
      onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{ color:h?C.neon:C.muted, fontSize:14, fontWeight:500,
               textDecoration:'none', transition:'color .18s', fontFamily:FF.body }}>
      {children}
    </a>
  );
}

/* ── FeatureCard ── */
function FeatureCard({ icon, title, description }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{
        background:C.surface,
        border:`1px solid ${h?'rgba(212,255,0,0.28)':C.border}`,
        borderRadius:12, padding:28,
        transform:h?'translateY(-4px)':'none',
        transition:'all .25s',
        boxShadow:h?'0 24px 64px rgba(0,0,0,0.55)':'none',
      }}>
      <div style={{
        width:46, height:46, borderRadius:10,
        background:C.neonDim, border:'1px solid rgba(212,255,0,0.2)',
        display:'flex', alignItems:'center', justifyContent:'center',
        color:C.neon, marginBottom:18,
      }}>{icon}</div>
      <h3 style={{ fontFamily:FF.display, fontSize:17, fontWeight:700, color:C.white, marginBottom:8 }}>{title}</h3>
      <p style={{ fontFamily:FF.body, fontSize:14, color:C.muted, lineHeight:1.65 }}>{description}</p>
    </div>
  );
}

/* ── TestimonialCard ── */
function TestimonialCard({ name, role, content, rating }) {
  return (
    <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:28 }}>
      <div style={{ display:'flex', gap:3, marginBottom:16 }}>
        {Array.from({length:rating}).map((_,i)=>(
          <Star key={i} size={15} style={{ fill:'#F5C518', color:'#F5C518' }} />
        ))}
      </div>
      <p style={{ fontFamily:FF.body, fontSize:15, color:C.white, lineHeight:1.7, marginBottom:20 }}>
        "{content}"
      </p>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{
          width:38, height:38, borderRadius:'50%',
          background:`linear-gradient(135deg,${C.neon},#00b4d8)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:FF.display, fontWeight:700, fontSize:15, color:'#000', flexShrink:0,
        }}>{name[0]}</div>
        <div>
          <p style={{ fontFamily:FF.display, fontSize:14, fontWeight:700, color:C.white }}>{name}</p>
          <p style={{ fontFamily:FF.body, fontSize:12, color:C.muted }}>{role}</p>
        </div>
      </div>
    </div>
  );
}

/* ── PricingCard ── */
function PricingCard({ name, price, period, description, features, buttonText, buttonLink, popular }) {
  return (
    <div style={{
      position:'relative',
      background:popular?C.surface2:C.surface,
      border:`1px solid ${popular?C.neon:C.border}`,
      borderRadius:14, padding:36,
      boxShadow:popular?'0 0 60px rgba(212,255,0,0.08)':'none',
    }}>
      {popular && (
        <div style={{
          position:'absolute', top:-14, left:'50%', transform:'translateX(-50%)',
          background:C.neon, color:'#000',
          fontFamily:FF.display, fontWeight:700, fontSize:11,
          letterSpacing:'0.08em', textTransform:'uppercase',
          padding:'5px 16px', borderRadius:100, whiteSpace:'nowrap',
        }}>Most Popular</div>
      )}
      <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700,
                  letterSpacing:'0.1em', textTransform:'uppercase',
                  color:popular?C.neon:C.muted, marginBottom:12 }}>{name}</p>
      <div style={{ display:'flex', alignItems:'flex-end', gap:4, marginBottom:6 }}>
        <span style={{ fontFamily:FF.display, fontSize:48, fontWeight:800, color:C.white, lineHeight:1 }}>{price}</span>
        {period && <span style={{ fontFamily:FF.body, fontSize:15, color:C.muted, paddingBottom:6 }}>{period}</span>}
      </div>
      <p style={{ fontFamily:FF.body, fontSize:14, color:C.muted, marginBottom:28 }}>{description}</p>
      <div style={{ width:'100%', height:1, background:C.border, marginBottom:28 }} />
      <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:13, marginBottom:32 }}>
        {features.map((f,i)=>(
          <li key={i} style={{ display:'flex', alignItems:'center', gap:10 }}>
            <CheckCircle size={16} style={{ color:C.neon, flexShrink:0 }} />
            <span style={{ fontFamily:FF.body, fontSize:14, color:C.white }}>{f}</span>
          </li>
        ))}
      </ul>
      <Link to={buttonLink}
        style={popular
          ?{...btnPrimary, justifyContent:'center', width:'100%', boxSizing:'border-box'}
          :{...btnOutline, justifyContent:'center', width:'100%', boxSizing:'border-box'}}>
        {buttonText} <ArrowRight size={15} />
      </Link>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN LANDING
════════════════════════════════════════ */
const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(()=>{
    const fn = ()=>setScrolled(window.scrollY>24);
    window.addEventListener('scroll',fn);
    return ()=>window.removeEventListener('scroll',fn);
  },[]);

  const features = [
    { icon:<TrendingUp size={20}/>, title:'AI Portfolio Planning',       description:'Smart algorithms create personalized investment strategies tailored to your financial goals.' },
    { icon:<BarChart3 size={20}/>,  title:'Profit Projection Simulator', description:'Visualize potential returns with interactive charts and real-time scenario modeling.' },
    { icon:<Shield size={20}/>,     title:'Risk Analyzer',               description:'Comprehensive risk assessment and mitigation strategies for your entire portfolio.' },
    { icon:<Bitcoin size={20}/>,    title:'Crypto & Forex Strategies',   description:'Specialized strategies for digital assets and traditional foreign exchange markets.' },
  ];

  const steps = [
    { number:'01', icon:<Target size={18}/>, title:'Enter Investment Details', description:'Input your budget, goals, and risk preference to get started.' },
    { number:'02', icon:<Zap size={18}/>,    title:'AI Analysis',              description:'Our AI analyzes market conditions and aligns them with your goals.' },
    { number:'03', icon:<Globe size={18}/>,  title:'Get Your Roadmap',         description:'Receive a detailed investment plan with projections and next steps.' },
  ];

  const testimonials = [
    { name:'Sarah Johnson', role:'Crypto Investor',   rating:5, content:'This AI planner helped me double my portfolio in 6 months. The projections were incredibly accurate.' },
    { name:'Michael Chen',  role:'Forex Trader',      rating:5, content:'The risk management advice alone is worth the subscription. Nothing else comes close.' },
    { name:'Emma Williams', role:'Beginner Investor', rating:5, content:'Finally an app that makes investing understandable. I went from zero to a real portfolio.' },
  ];

  const pricing = [
    {
      name:'Starter', price:'$0', description:'Perfect for getting started',
      features:['Basic portfolio planning','3 plans per month','Basic projections','Email support'],
      buttonText:'Get Started Free', buttonLink:'/signup',
    },
    {
      name:'Premium', price:'$29', period:'/mo', description:'For serious investors',
      features:['Unlimited AI plans','Advanced projections','Real-time market data','Priority support','Export to PDF','Shareable plan links'],
      buttonText:'Start Free Trial', buttonLink:'/signup', popular:true,
    },
  ];

  return (
    <div style={{ minHeight:'100vh', background:C.black, color:C.white, fontFamily:FF.body, overflowX:'hidden' }}>

      {/* Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;}
        html{scroll-behavior:smooth;}
        body{margin:0;}
        ::selection{background:rgba(212,255,0,0.28);}
        ::-webkit-scrollbar{width:5px;background:#0d0d0d;}
        ::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:99px;}

        .d-nav{display:flex;}
        .m-btn{display:none;}
        @media(max-width:768px){
          .d-nav{display:none!important;}
          .m-btn{display:flex!important;}
        }

        .btn-p:hover{background:#fff!important;box-shadow:0 8px 30px rgba(212,255,0,0.28)!important;transform:translateY(-1px)!important;}
        .btn-o:hover{border-color:${C.neon}!important;color:${C.neon}!important;background:${C.neonDim}!important;}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:100,
        background: scrolled?'rgba(8,8,8,0.97)':'rgba(8,8,8,0.70)',
        backdropFilter:'blur(20px)',
        borderBottom:`1px solid ${scrolled?'rgba(255,255,255,0.09)':'transparent'}`,
        transition:'all .3s',
      }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:9, textDecoration:'none' }}>
            <div style={{ width:34, height:34, borderRadius:8, background:C.neon, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <TrendingUp size={18} color="#000" />
            </div>
            <span style={{ fontFamily:FF.display, fontWeight:700, fontSize:17, color:C.white }}>Mihwar Wealth Planner</span>
          </Link>

          {/* desktop */}
          <div className="d-nav" style={{ alignItems:'center', gap:32 }}>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#how-it-works">How it Works</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <Link to="/login" className="btn-o" style={{...btnOutline, padding:'9px 18px', fontSize:13}}>Login</Link>
            <Link to="/signup" className="btn-p" style={{...btnPrimary, padding:'9px 18px', fontSize:13}}>
              Start Planning <ChevronRight size={14}/>
            </Link>
          </div>

          {/* mobile */}
          <button className="m-btn"
            onClick={()=>setMenuOpen(!menuOpen)}
            style={{ background:'none', border:'none', color:C.white, cursor:'pointer', padding:4, alignItems:'center', justifyContent:'center' }}>
            {menuOpen?<X size={22}/>:<Menu size={22}/>}
          </button>
        </div>

        {/* mobile drawer */}
        {menuOpen && (
          <div style={{ background:C.surface, borderTop:`1px solid ${C.border}`, padding:'16px 24px', display:'flex', flexDirection:'column', gap:4 }}>
            {[['Features','#features'],['How it Works','#how-it-works'],['Pricing','#pricing']].map(([l,h])=>(
              <a key={l} href={h} onClick={()=>setMenuOpen(false)}
                style={{ fontFamily:FF.body, fontSize:15, color:C.muted, textDecoration:'none', padding:'11px 0', borderBottom:`1px solid ${C.border}` }}>
                {l}
              </a>
            ))}
            <div style={{ display:'flex', gap:10, marginTop:14 }}>
              <Link to="/login"  style={{...btnOutline, flex:1, justifyContent:'center', boxSizing:'border-box'}}>Login</Link>
              <Link to="/signup" style={{...btnPrimary, flex:1, justifyContent:'center', boxSizing:'border-box'}}>Start Planning</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={{ paddingTop:140, paddingBottom:96, textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{
          position:'absolute', top:-100, left:'50%', transform:'translateX(-50%)',
          width:700, height:700, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(212,255,0,0.06) 0%,transparent 68%)',
          pointerEvents:'none',
        }}/>
        <div style={{ maxWidth:760, margin:'0 auto', padding:'0 24px', position:'relative' }}>
          {/* badge */}
          <div style={{
            display:'inline-flex', alignItems:'center', gap:7,
            background:C.neonDim, border:`1px solid rgba(212,255,0,0.22)`,
            color:C.neon, fontSize:11, fontWeight:700,
            letterSpacing:'0.1em', textTransform:'uppercase',
            padding:'5px 14px', borderRadius:100, marginBottom:28,
          }}>
            <Zap size={11}/>Made by Mihwar Digital
          </div>

          <h1 style={{
            fontFamily:FF.display, fontSize:'clamp(38px,7vw,70px)',
            fontWeight:800, lineHeight:1.06, color:C.white,
            marginBottom:22, letterSpacing:'-0.025em',
          }}>
            Invest Smarter with{' '}
            <span style={{ color:C.neon }}>AI Planning</span>
          </h1>

          <p style={{
            fontSize:17, color:C.muted, lineHeight:1.72,
            maxWidth:540, margin:'0 auto 40px',
          }}>
            Generate personalized investment roadmaps. Reach your financial goals faster with smart portfolio allocation and risk management.
          </p>

          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/signup" className="btn-p" style={{...btnPrimary, fontSize:15, padding:'14px 28px'}}>
              Start Planning Free <ArrowRight size={16}/>
            </Link>
            <Link to="/login" className="btn-o" style={{...btnOutline, fontSize:15, padding:'14px 28px'}}>
              Login
            </Link>
          </div>

          {/* stats */}
          <div style={{ display:'flex', justifyContent:'center', gap:48, marginTop:64, flexWrap:'wrap' }}>
            {[['12K+','Active Users'],['$2.4B','Portfolios Managed'],['94%','Success Rate']].map(([v,l])=>(
              <div key={l} style={{ textAlign:'center' }}>
                <p style={{ fontFamily:FF.display, fontSize:28, fontWeight:800, color:C.neon, marginBottom:4 }}>{v}</p>
                <p style={{ fontSize:11, color:C.muted, letterSpacing:'0.07em', textTransform:'uppercase' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ padding:'96px 24px', background:C.surface }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:60 }}>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:C.neon, marginBottom:12 }}>Platform Features</p>
            <h2 style={{ fontFamily:FF.display, fontSize:'clamp(26px,4vw,40px)', fontWeight:800, color:C.white, letterSpacing:'-0.02em' }}>
              Why Choose Our Platform
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))', gap:20 }}>
            {features.map((f,i)=><FeatureCard key={i} {...f}/>)}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:64 }}>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:C.neon, marginBottom:12 }}>Simple Process</p>
            <h2 style={{ fontFamily:FF.display, fontSize:'clamp(26px,4vw,40px)', fontWeight:800, color:C.white, letterSpacing:'-0.02em' }}>
              How It Works
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:40 }}>
            {steps.map((step,i)=>(
              <div key={i}>
                <div style={{
                  fontFamily:FF.display, fontSize:72, fontWeight:800, lineHeight:1,
                  color:'transparent', WebkitTextStroke:`1px rgba(212,255,0,0.15)`,
                  marginBottom:16, userSelect:'none',
                }}>{step.number}</div>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                  <div style={{
                    width:34, height:34, borderRadius:8,
                    background:C.neonDim, border:'1px solid rgba(212,255,0,0.2)',
                    display:'flex', alignItems:'center', justifyContent:'center', color:C.neon,
                  }}>{step.icon}</div>
                  <h3 style={{ fontFamily:FF.display, fontSize:18, fontWeight:700, color:C.white }}>{step.title}</h3>
                </div>
                <p style={{ fontSize:14, color:C.muted, lineHeight:1.65, paddingLeft:44 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding:'96px 24px', background:C.surface }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:60 }}>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:C.neon, marginBottom:12 }}>User Reviews</p>
            <h2 style={{ fontFamily:FF.display, fontSize:'clamp(26px,4vw,40px)', fontWeight:800, color:C.white, letterSpacing:'-0.02em' }}>
              What Our Users Say
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20 }}>
            {testimonials.map((t,i)=><TestimonialCard key={i} {...t}/>)}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding:'96px 24px' }}>
        <div style={{ maxWidth:860, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:60 }}>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:C.neon, marginBottom:12 }}>Pricing</p>
            <h2 style={{ fontFamily:FF.display, fontSize:'clamp(26px,4vw,40px)', fontWeight:800, color:C.white, letterSpacing:'-0.02em' }}>
              Simple, Transparent Pricing
            </h2>
            <p style={{ fontSize:15, color:C.muted, marginTop:14 }}>No hidden fees. Cancel anytime.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
            {pricing.map((p,i)=><PricingCard key={i} {...p}/>)}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding:'72px 24px' }}>
        <div style={{
          maxWidth:860, margin:'0 auto',
          background:`linear-gradient(135deg,${C.neon} 0%,#a8cc00 100%)`,
          borderRadius:16, padding:'56px 40px', textAlign:'center',
          position:'relative', overflow:'hidden',
        }}>
          <div style={{
            position:'absolute', top:-50, right:-50,
            width:220, height:220, borderRadius:'50%',
            background:'rgba(255,255,255,0.10)', pointerEvents:'none',
          }}/>
          <h2 style={{ fontFamily:FF.display, fontSize:'clamp(24px,4vw,36px)', fontWeight:800, color:'#000', marginBottom:14, letterSpacing:'-0.02em' }}>
            Ready to Grow Your Wealth?
          </h2>
          <p style={{ fontSize:15, color:'rgba(0,0,0,0.6)', maxWidth:460, margin:'0 auto 32px', lineHeight:1.65 }}>
            Join 12,000+ investors already building smarter portfolios with AI.
          </p>
          <Link to="/signup" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'#000', color:C.neon,
            fontFamily:FF.display, fontWeight:700, fontSize:15,
            padding:'14px 32px', borderRadius:8, textDecoration:'none',
            letterSpacing:'0.01em',
          }}>
            Start for Free <ArrowRight size={16}/>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:'#050505', borderTop:`1px solid ${C.border}`, padding:'64px 24px 40px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:40, marginBottom:56 }}>
            <div>
              <Link to="/" style={{ display:'flex', alignItems:'center', gap:9, textDecoration:'none', marginBottom:14 }}>
                <div style={{ width:32, height:32, borderRadius:7, background:C.neon, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <TrendingUp size={16} color="#000"/>
                </div>
                <span style={{ fontFamily:FF.display, fontWeight:700, fontSize:16, color:C.white }}>Mihwar Wealth Planner</span>
              </Link>
              <p style={{ fontSize:13, color:C.muted, lineHeight:1.65 }}>Smart investing powered by artificial intelligence.</p>
            </div>
            {[
              { title:'Product', links:[['Features','#features'],['Pricing','#pricing'],['FAQ','#']] },
              { title:'Company', links:[['About','#'],['Blog','#'],['Careers','#']] },
              { title:'Legal',   links:[['Privacy','#'],['Terms','#'],['Contact','#']] },
            ].map(({title,links})=>(
              <div key={title}>
                <p style={{ fontFamily:FF.display, fontSize:13, fontWeight:700, color:C.white, marginBottom:16, letterSpacing:'0.04em' }}>{title}</p>
                <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:10 }}>
                  {links.map(([label,href])=>(
                    <li key={label}>
                      <a href={href}
                        onMouseEnter={e=>e.currentTarget.style.color=C.neon}
                        onMouseLeave={e=>e.currentTarget.style.color=C.muted}
                        style={{ fontSize:13, color:C.muted, textDecoration:'none', transition:'color .15s' }}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:24, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
            <p style={{ fontSize:12, color:C.muted }}>© 2025 AI Wealth Planner. All rights reserved.</p>
            <p style={{ fontSize:12, color:C.muted }}>Not financial advice. Invest responsibly.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;