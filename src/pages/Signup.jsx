import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { TrendingUp, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';

/* ── tokens ── */
const C = {
  neon:    '#D4FF00',
  neonDim: 'rgba(212,255,0,0.09)',
  black:   '#080808',
  surface: '#111111',
  surface2:'#161616',
  border:  'rgba(255,255,255,0.08)',
  border2: 'rgba(255,255,255,0.14)',
  muted:   '#666666',
  muted2:  '#999999',
  white:   '#F2F2F2',
  error:   '#ff4d4d',
};
const FF = {
  body:    "'DM Sans', 'Helvetica Neue', sans-serif",
  display: "'Syne', sans-serif",
};

/* ── InputField ── */
function InputField({ label, icon, type = 'text', value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPass ? 'text' : 'password') : type;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{ fontFamily: FF.body, fontSize: 13, fontWeight: 600, color: C.muted2, letterSpacing: '0.03em' }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        {/* left icon */}
        <div style={{
          position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
          color: focused ? C.neon : C.muted, transition: 'color .2s', pointerEvents: 'none',
          display: 'flex', alignItems: 'center',
        }}>
          {icon}
        </div>

        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          required={required}
          style={{
            width: '100%',
            background: C.surface2,
            border: `1px solid ${focused ? C.neon : C.border2}`,
            borderRadius: 8,
            padding: isPassword ? '13px 44px 13px 44px' : '13px 16px 13px 44px',
            color: C.white,
            fontFamily: FF.body,
            fontSize: 14,
            outline: 'none',
            transition: 'border-color .2s, box-shadow .2s',
            boxShadow: focused ? '0 0 0 3px rgba(212,255,0,0.08)' : 'none',
            boxSizing: 'border-box',
          }}
        />

        {/* show/hide password toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            style={{
              position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer',
              color: C.muted, display: 'flex', alignItems: 'center', padding: 0,
            }}
          >
            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   SIGNUP
════════════════════════════════════════ */
const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuthStore();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await signup(formData);
    setLoading(false);
    if (success) navigate('/dashboard');
  };

  const set = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  return (
    <div style={{
      minHeight: '100vh',
      background: C.black,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      fontFamily: FF.body,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;}
        body{margin:0;}
        input::placeholder{color:#444;font-family:'DM Sans',sans-serif;font-size:14px;}
        input:-webkit-autofill{
          -webkit-box-shadow:0 0 0 100px #161616 inset!important;
          -webkit-text-fill-color:#F2F2F2!important;
        }
      `}</style>

      {/* background glow */}
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(212,255,0,0.055) 0%,transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* decorative corner lines */}
      <div style={{
        position: 'absolute', top: 32, left: 32,
        width: 60, height: 60,
        borderTop: `1px solid rgba(212,255,0,0.18)`,
        borderLeft: `1px solid rgba(212,255,0,0.18)`,
        borderRadius: '2px 0 0 0',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', bottom: 32, right: 32,
        width: 60, height: 60,
        borderBottom: `1px solid rgba(212,255,0,0.18)`,
        borderRight: `1px solid rgba(212,255,0,0.18)`,
        borderRadius: '0 0 2px 0',
        pointerEvents: 'none',
      }}/>

      <div style={{ width: '100%', maxWidth: 420, position: 'relative' }}>

        {/* ── header ── */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none', marginBottom: 28 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: C.neon, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={19} color="#000" />
            </div>
            <span style={{ fontFamily: FF.display, fontWeight: 700, fontSize: 17, color: C.white }}>AI Wealth Planner</span>
          </Link>

          <h1 style={{
            fontFamily: FF.display, fontSize: 30, fontWeight: 800,
            color: C.white, letterSpacing: '-0.025em', marginBottom: 8,
          }}>
            Create Account
          </h1>
          <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.6 }}>
            Start your investment journey today
          </p>
        </div>

        {/* ── card ── */}
        <div style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          borderRadius: 14,
          padding: '36px 32px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            <InputField
              label="Full Name"
              icon={<User size={16} />}
              type="text"
              value={formData.name}
              onChange={set('name')}
              placeholder="Enter your name"
              required
            />

            <InputField
              label="Email Address"
              icon={<Mail size={16} />}
              type="email"
              value={formData.email}
              onChange={set('email')}
              placeholder="Enter your email"
              required
            />

            <InputField
              label="Password"
              icon={<Lock size={16} />}
              type="password"
              value={formData.password}
              onChange={set('password')}
              placeholder="Create a password"
              required
            />

            {/* password strength hint */}
            {formData.password.length > 0 && (
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {[1,2,3,4].map(n => {
                  const strength = formData.password.length >= n * 3;
                  return (
                    <div key={n} style={{
                      flex: 1, height: 3, borderRadius: 99,
                      background: strength
                        ? (formData.password.length < 6 ? '#ff6b35'
                          : formData.password.length < 10 ? '#ffcc00'
                          : C.neon)
                        : C.border2,
                      transition: 'background .25s',
                    }}/>
                  );
                })}
                <span style={{ fontSize: 11, color: C.muted, marginLeft: 4, whiteSpace: 'nowrap' }}>
                  {formData.password.length < 6 ? 'Weak' : formData.password.length < 10 ? 'Fair' : 'Strong'}
                </span>
              </div>
            )}

            {/* submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                background: loading ? 'rgba(212,255,0,0.5)' : C.neon,
                color: '#000',
                fontFamily: FF.display,
                fontWeight: 700,
                fontSize: 15,
                padding: '14px',
                borderRadius: 8,
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all .18s',
                marginTop: 4,
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#fff'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = C.neon; }}
            >
              {loading ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    style={{ animation: 'spin 0.8s linear infinite' }}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                  Creating account...
                </>
              ) : (
                <>Sign Up <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          {/* divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: C.border }} />
            <span style={{ fontSize: 12, color: C.muted }}>Already a member?</span>
            <div style={{ flex: 1, height: 1, background: C.border }} />
          </div>

          <Link to="/login" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            background: 'transparent',
            color: C.white,
            fontFamily: FF.body,
            fontWeight: 600,
            fontSize: 14,
            padding: '13px',
            borderRadius: 8,
            border: `1px solid ${C.border2}`,
            textDecoration: 'none',
            transition: 'all .18s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.neon; e.currentTarget.style.color = C.neon; e.currentTarget.style.background = C.neonDim; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border2; e.currentTarget.style.color = C.white; e.currentTarget.style.background = 'transparent'; }}
          >
            Login to your account
          </Link>
        </div>

        {/* bottom note */}
        <p style={{ textAlign: 'center', fontSize: 12, color: C.muted, marginTop: 20, lineHeight: 1.65 }}>
          By signing up you agree to our{' '}
          <a href="#" style={{ color: C.muted2, textDecoration: 'underline' }}>Terms</a>
          {' '}and{' '}
          <a href="#" style={{ color: C.muted2, textDecoration: 'underline' }}>Privacy Policy</a>
        </p>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
};

export default Signup;