import { useEffect, useState } from "react";
import * as api from './api';

// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────
const colors = {
  primary: "#0F4C81",
  primaryDark: "#0A3560",
  primaryLight: "#1A6BB5",
  accent: "#E8932A",
  accentLight: "#F5B060",
  success: "#16A34A",
  danger: "#DC2626",
  warning: "#D97706",
  bg: "#F0F4F8",
  white: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceAlt: "#F7F9FC",
  border: "#D8E4F0",
  textPrimary: "#0D1B2E",
  textSecondary: "#4A6080",
  textMuted: "#8BA3BF",
};

const style = {
  fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
};

// ─── SHARED COMPONENTS ─────────────────────────────────────────────────────

function BottomNav({ active, onNav }) {
  const items = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "search", icon: "🔍", label: "Search" },
    { id: "bookings", icon: "📅", label: "Bookings" },
    { id: "chat", icon: "💬", label: "Chat" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: colors.white,
      borderTop: `2px solid ${colors.primary}`,
      display: "flex", justifyContent: "space-around",
      height: 64, alignItems: "center",
      boxShadow: "0 -4px 20px rgba(15,76,129,0.1)",
    }}>
      {items.map(item => (
        <button key={item.id} onClick={() => onNav(item.id)}
          style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 2, background: "none", border: "none", cursor: "pointer",
            padding: "4px 12px", borderRadius: 8,
            color: active === item.id ? colors.primary : colors.textMuted,
            transition: "all 0.2s",
          }}>
          <span style={{ fontSize: 20 }}>{item.icon}</span>
          <span style={{
            fontSize: 11, fontWeight: active === item.id ? 700 : 400,
          }}>{item.label}</span>
          {active === item.id && (
            <div style={{
              width: 20, height: 3, borderRadius: 2,
              background: colors.primary, marginTop: -2,
            }} />
          )}
        </button>
      ))}
    </div>
  );
}

function Badge({ children, color = colors.primary, bg }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 8px", borderRadius: 4,
      fontSize: 11, fontWeight: 700,
      color: color,
      background: bg || color + "18",
      border: `1px solid ${color}40`,
    }}>{children}</span>
  );
}

function Button({ children, onClick, variant = "primary", size = "md", disabled, style: extraStyle }) {
  const base = {
    border: "none", cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 600, borderRadius: 8, transition: "all 0.18s",
    opacity: disabled ? 0.5 : 1,
    fontFamily: style.fontFamily,
  };
  const sizes = { sm: { padding: "5px 12px", fontSize: 12 }, md: { padding: "10px 20px", fontSize: 14 }, lg: { padding: "14px 28px", fontSize: 15 } };
  const variants = {
    primary: { background: colors.primary, color: colors.white, boxShadow: "0 2px 8px rgba(15,76,129,0.25)" },
    accent: { background: colors.accent, color: colors.white, boxShadow: "0 2px 8px rgba(232,147,42,0.3)" },
    outline: { background: "transparent", color: colors.primary, border: `1.5px solid ${colors.primary}` },
    ghost: { background: colors.bg, color: colors.textPrimary, border: `1px solid ${colors.border}` },
    danger: { background: colors.danger, color: colors.white },
    success: { background: colors.success, color: colors.white },
  };
  return (
    <button onClick={disabled ? undefined : onClick}
      style={{ ...base, ...sizes[size], ...variants[variant], ...extraStyle }}>
      {children}
    </button>
  );
}

function Card({ children, style: extraStyle, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: colors.white, borderRadius: 12,
      border: `1px solid ${colors.border}`,
      boxShadow: "0 1px 6px rgba(15,76,129,0.06)",
      overflow: "hidden", cursor: onClick ? "pointer" : "default",
      transition: "box-shadow 0.2s",
      ...extraStyle,
    }}>{children}</div>
  );
}

function Avatar({ size = 48, name, style: extra }) {
  const initials = name ? name.split(" ").map(w => w[0]).join("").slice(0, 2) : "?";
  const bgColors = ["#0F4C81", "#16A34A", "#D97706", "#7C3AED", "#DC2626"];
  const bg = bgColors[(name?.charCodeAt(0) || 0) % bgColors.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: bg, display: "flex", alignItems: "center",
      justifyContent: "center", color: "white",
      fontWeight: 700, fontSize: size * 0.35, flexShrink: 0,
      border: `2px solid ${bg}30`, ...extra,
    }}>{initials}</div>
  );
}

function Input({ placeholder, type = "text", value, onChange, icon, style: extra }) {
  return (
    <div style={{ position: "relative" }}>
      {icon && (
        <span style={{
          position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
          fontSize: 16, pointerEvents: "none",
        }}>{icon}</span>
      )}
      <input type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{
          width: "100%", padding: icon ? "10px 12px 10px 36px" : "10px 14px",
          border: `1.5px solid ${colors.border}`, borderRadius: 8,
          fontSize: 14, fontFamily: style.fontFamily, color: colors.textPrimary,
          background: colors.surfaceAlt, outline: "none",
          boxSizing: "border-box", ...extra,
        }} />
    </div>
  );
}

function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{
          fontSize: size, color: i <= Math.round(rating) ? "#F59E0B" : "#D1D5DB"
        }}>★</span>
      ))}
    </span>
  );
}

function ScreenLabel({ text }) {
  return (
    <div style={{
      position: "absolute", top: 8, left: 8, zIndex: 999,
      background: colors.primaryDark, color: "white",
      fontSize: 9, fontWeight: 700, padding: "3px 8px", borderRadius: 4,
      letterSpacing: "0.05em", opacity: 0.85,
    }}>{text}</div>
  );
}

function PageHeader({ title, onBack, rightAction }) {
  return (
    <div style={{
      background: colors.primary, color: "white",
      padding: "14px 16px", display: "flex",
      alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 50,
      boxShadow: "0 2px 12px rgba(15,76,129,0.2)",
    }}>
      <button onClick={onBack} style={{
        background: "rgba(255,255,255,0.15)", border: "none",
        color: "white", width: 32, height: 32, borderRadius: 8,
        cursor: "pointer", fontSize: 16, display: "flex",
        alignItems: "center", justifyContent: "center",
      }}>←</button>
      <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "0.02em" }}>{title}</span>
      <div style={{ width: 32 }}>{rightAction}</div>
    </div>
  );
}

// ─── DATA ──────────────────────────────────────────────────────────────────
const technicians = [
  { id: 0, name: "Ahmed Khalil", specialty: "Electrical", rating: 4.8, reviews: 124, price: "₪50/hr", distance: "1.2 km", experience: "10+ years", available: true, bio: "Licensed electrician with over 10 years of experience in residential and commercial electrical work. Specialized in troubleshooting, installations, and repairs. Available for emergency calls.", certifications: ["Licensed Electrician (2014)", "Safety Certificate (2020)"], languages: "Arabic, English", services: [{ name: "General Electrical Repair", price: "₪50/hr" }, { name: "Wiring Installation", price: "₪60/hr" }, { name: "Circuit Breaker Replacement", price: "₪45/hr" }, { name: "Lighting Installation", price: "₪40/hr" }] },
  { id: 1, name: "Sara Mansour", specialty: "Plumbing", rating: 4.9, reviews: 89, price: "₪45/hr", distance: "2.5 km", experience: "7 years", available: true, bio: "Expert plumber specializing in residential repairs, pipe installations, and leak detection.", certifications: ["Master Plumber License (2017)"], languages: "Arabic", services: [{ name: "Pipe Repair", price: "₪45/hr" }, { name: "Leak Detection", price: "₪55/hr" }, { name: "Water Heater Service", price: "₪50/hr" }] },
  { id: 2, name: "Omar Farhat", specialty: "AC Repair", rating: 4.7, reviews: 156, price: "₪60/hr", distance: "3.1 km", experience: "12 years", available: false, bio: "HVAC specialist with expertise in installation, maintenance, and repair of all AC systems.", certifications: ["HVAC Certified (2012)", "Refrigerant License (2018)"], languages: "Arabic, English", services: [{ name: "AC Service & Cleaning", price: "₪60/hr" }, { name: "Installation", price: "₪80/hr" }, { name: "Gas Refill", price: "₪70/unit" }] },
  { id: 3, name: "Lina Hassan", specialty: "Electrical", rating: 4.9, reviews: 201, price: "₪55/hr", distance: "0.8 km", experience: "8 years", available: true, bio: "Certified electrician focusing on smart home installations and energy-efficient solutions.", certifications: ["Electrical Engineering Degree (2016)"], languages: "Arabic, English, French", services: [{ name: "Smart Home Setup", price: "₪75/hr" }, { name: "General Repair", price: "₪55/hr" }] },
  { id: 4, name: "Mahmoud Ali", specialty: "General Repair", rating: 4.6, reviews: 67, price: "₪40/hr", distance: "4.2 km", experience: "5 years", available: true, bio: "Versatile handyman skilled in carpentry, painting, and general home repairs.", certifications: ["Vocational Training Certificate (2019)"], languages: "Arabic", services: [{ name: "Carpentry Work", price: "₪40/hr" }, { name: "Painting", price: "₪35/hr" }, { name: "General Repairs", price: "₪40/hr" }] },
];

const reviews = [
  { author: "Sara M.", rating: 5, date: "2 days ago", comment: "Very professional and fixed the issue quickly. Highly recommend!" },
  { author: "Omar K.", rating: 4, date: "1 week ago", comment: "Good service, arrived on time. Price was fair." },
  { author: "Lina H.", rating: 5, date: "2 weeks ago", comment: "Excellent work! Explained everything clearly." },
];

// ─── SCREEN 1: LOGIN / REGISTER ────────────────────────────────────────────
function LoginScreen({ onNav, onLogin, onRegister, error, loading }) {
  const [tab, setTab] = useState("login");
  const [lang, setLang] = useState("EN");
  const [loginValues, setLoginValues] = useState({ email: "", password: "" });
  const [registerValues, setRegisterValues] = useState({ fullName: "", phone: "", email: "", password: "", address: "" });

  const handleChange = (key, value) => {
    if (tab === 'login') {
      setLoginValues(prev => ({ ...prev, [key]: value }));
    } else {
      setRegisterValues(prev => ({ ...prev, [key]: value }));
    }
  };

  const handleSubmit = async () => {
    if (tab === 'login') {
      await onLogin(loginValues);
    } else {
      await onRegister(registerValues);
    }
  };

  const disabled = loading;

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${colors.primaryDark} 0%, ${colors.primary} 45%, ${colors.primaryLight} 100%)`, display: "flex", flexDirection: "column", fontFamily: style.fontFamily, position: "relative" }}>
      <ScreenLabel text="SCREEN 1 — LOGIN / REGISTRATION" />

      <div style={{ position: "absolute", top: 16, right: 16, display: "flex", background: "rgba(255,255,255,0.15)", borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,0.3)" }}>
        {["AR", "EN"].map(l => (
          <button key={l} onClick={() => setLang(l)} style={{ padding: "5px 14px", fontSize: 12, fontWeight: 700, background: lang === l ? "rgba(255,255,255,0.9)" : "transparent", color: lang === l ? colors.primary : "white", border: "none", cursor: "pointer", transition: "all 0.2s" }}>{l}</button>
        ))}
      </div>

      <div style={{ paddingTop: 70, paddingBottom: 32, textAlign: "center" }}>
        <div style={{ width: 80, height: 80, background: "rgba(255,255,255,0.15)", borderRadius: 20, border: "2px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", backdropFilter: "blur(10px)" }}>
          <span style={{ fontSize: 36, fontWeight: 900, color: "white" }}>F</span>
        </div>
        <h1 style={{ color: "white", fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" }}>Fixly.ps</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, margin: "6px 0 0" }}>Find. Book. Fix.</p>
      </div>

      <div style={{ flex: 1, background: colors.white, borderRadius: "28px 28px 0 0", padding: "28px 24px 40px", boxShadow: "0 -8px 40px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", background: colors.bg, borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {[["login", "Login"], ["register", "Register"]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", fontWeight: 700, fontSize: 14, cursor: "pointer", background: tab === id ? colors.white : "transparent", color: tab === id ? colors.primary : colors.textMuted, boxShadow: tab === id ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>{label}</button>
          ))}
        </div>

        {tab === "login" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: colors.textSecondary, display: "block", marginBottom: 6 }}>Email</label>
              <Input placeholder="Enter email" icon="📧" type="email" value={loginValues.email} onChange={e => handleChange('email', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: colors.textSecondary, display: "block", marginBottom: 6 }}>Password</label>
              <Input type="password" placeholder="Enter password" icon="🔒" value={loginValues.password} onChange={e => handleChange('password', e.target.value)} />
            </div>
            <div style={{ textAlign: "right" }}>
              <button style={{ fontSize: 12, color: colors.primary, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>Forgot Password?</button>
            </div>
            {error && <div style={{ color: colors.danger, fontSize: 12, textAlign: 'center' }}>{error}</div>}
            <Button onClick={handleSubmit} size="lg" disabled={disabled} style={{ width: "100%", borderRadius: 10, fontSize: 15 }}>{loading ? 'Signing in...' : 'Login'}</Button>
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "4px 0" }}>
              <div style={{ flex: 1, height: 1, background: colors.border }} />
              <span style={{ fontSize: 12, color: colors.textMuted }}>OR</span>
              <div style={{ flex: 1, height: 1, background: colors.border }} />
            </div>
            <button style={{ width: "100%", padding: "11px 0", border: `1.5px solid ${colors.border}`, borderRadius: 10, background: "white", fontSize: 14, cursor: "pointer", fontWeight: 600, color: colors.textPrimary, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>G</span> Continue with Google
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[["Full Name", "👤", "text", registerValues.fullName], ["Phone Number", "📱", "tel", registerValues.phone], ["Email Address", "📧", "email", registerValues.email], ["Password", "🔒", "password", registerValues.password], ["Address", "📍", "text", registerValues.address]].map(([label, icon, type, value]) => (
              <div key={label}>
                <label style={{ fontSize: 12, fontWeight: 600, color: colors.textSecondary, display: "block", marginBottom: 5 }}>{label}</label>
                <Input placeholder={`Enter ${label.toLowerCase()}`} icon={icon} type={type} value={value} onChange={e => handleChange(label === 'Full Name' ? 'fullName' : label === 'Phone Number' ? 'phone' : label === 'Email Address' ? 'email' : label === 'Password' ? 'password' : 'address', e.target.value)} />
              </div>
            ))}
            {error && <div style={{ color: colors.danger, fontSize: 12, textAlign: 'center' }}>{error}</div>}
            <Button onClick={handleSubmit} size="lg" disabled={disabled} style={{ width: "100%", borderRadius: 10, marginTop: 4 }}>{loading ? 'Creating account...' : 'Create Account'}</Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 2: HOME / DASHBOARD ────────────────────────────────────────────
function HomeScreen({ onNav, user, technicians = [] }) {
  const services = [
    { name: "Electrical", icon: "⚡", color: "#FEF3C7" },
    { name: "Plumbing", icon: "🔧", color: "#DBEAFE" },
    { name: "AC / HVAC", icon: "❄️", color: "#E0F2FE" },
    { name: "Carpentry", icon: "🪚", color: "#FEF9C3" },
    { name: "Painting", icon: "🎨", color: "#FCE7F3" },
    { name: "Appliances", icon: "📺", color: "#E0F2FE" },
    { name: "Emergency", icon: "🚨", color: "#FEE2E2" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 80 }}>
      <ScreenLabel text="SCREEN 2 — HOME / DASHBOARD (CUSTOMER)" />

      <div style={{ background: colors.primary, padding: "16px 20px 20px", boxShadow: "0 2px 12px rgba(15,76,129,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "white", fontSize: 18 }}>F</div>
            <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>Fixly.ps</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, padding: "6px 10px", color: "white", cursor: "pointer", fontSize: 16 }}>🔔</button>
            <Avatar size={36} name={user?.fullName || 'Guest'} style={{ cursor: "pointer" }} />
          </div>
        </div>
        <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, marginBottom: 12 }}>Good morning, {user?.fullName?.split(' ')[0] || 'Guest'} 👋</div>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
          <input
            placeholder="What service do you need?"
            onClick={() => onNav("search")}
            readOnly
            style={{ width: "100%", padding: "11px 12px 11px 38px", borderRadius: 10, border: "none", fontSize: 14, fontFamily: style.fontFamily, background: "rgba(255,255,255,0.95)", color: colors.textPrimary, boxSizing: "border-box", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
          />
        </div>
      </div>

      <div style={{ padding: "20px 16px" }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, marginBottom: 14, letterSpacing: "0.03em" }}>SERVICE CATEGORIES</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 28 }}>
          {services.map(s => (
            <button key={s.name} onClick={() => onNav("search")} style={{ background: s.color, border: `1px solid ${s.color}`, borderRadius: 12, padding: "14px 6px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", transition: "transform 0.15s" }}>
              <span style={{ fontSize: 26 }}>{s.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: colors.textPrimary, textAlign: "center", lineHeight: 1.2 }}>{s.name}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: 0, letterSpacing: "0.03em" }}>TOP-RATED NEAR YOU</h2>
          <button style={{ fontSize: 12, color: colors.primary, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>See All</button>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8, marginBottom: 28, scrollbarWidth: "none" }}>
          {(technicians.length ? technicians : technicians).slice(0, 4).map(tech => (
            <Card key={tech.id} onClick={() => onNav("technician", tech.id)} style={{ flexShrink: 0, width: 160, padding: 14, cursor: "pointer" }}>
              <Avatar size={44} name={tech.name} />
              <div style={{ marginTop: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: colors.textPrimary }}>{tech.name}</div>
                <div style={{ fontSize: 11, color: colors.textSecondary, marginBottom: 4 }}>{tech.specialty}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 12, color: "#F59E0B" }}>★</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: colors.textPrimary }}>{tech.rating}</span>
                  <span style={{ fontSize: 11, color: colors.textMuted }}>({tech.reviews})</span>
                </div>
                <div style={{ marginTop: 8 }}>
                  <Badge color={colors.success}>{tech.price}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: 0, letterSpacing: "0.03em" }}>UPCOMING APPOINTMENTS</h2>
          <button onClick={() => onNav("bookings")} style={{ fontSize: 12, color: colors.primary, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>View All</button>
        </div>
        <Card style={{ padding: 16 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <Avatar size={48} name="Ahmed Khalil" />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: colors.textPrimary }}>Ahmed K. — Electrical</div>
                  <div style={{ fontSize: 12, color: colors.textSecondary, marginTop: 2 }}>📅 Tomorrow, 10:00 AM</div>
                  <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>Fix kitchen outlet</div>
                </div>
                <Badge color={colors.success}>Confirmed</Badge>
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <Button size="sm" variant="outline">Reschedule</Button>
                <Button size="sm" variant="ghost">Track</Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <button onClick={() => onNav("emergency")} style={{ position: "fixed", bottom: 80, right: 20, width: 56, height: 56, borderRadius: 28, background: colors.danger, border: "none", color: "white", fontSize: 22, cursor: "pointer", boxShadow: "0 4px 20px rgba(220,38,38,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}>
        🚨
      </button>

      <BottomNav active="home" onNav={onNav} />
    </div>
  );
}

// ─── SCREEN 3: SEARCH RESULTS ───────────────────────────────────────────────
function SearchScreen({ onNav, technicians = [] }) {
  const [viewMode, setViewMode] = useState("list");
  const [activeFilter, setActiveFilter] = useState("Rating");
  const [search, setSearch] = useState("");

  const filtered = technicians.filter(t =>
    !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.specialty.toLowerCase().includes(search.toLowerCase()) || (t.bio || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 20 }}>
      <ScreenLabel text="SCREEN 3 — TECHNICIAN SEARCH RESULTS" />

      <div style={{ background: colors.primary, padding: "14px 16px", boxShadow: "0 2px 12px rgba(15,76,129,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <button onClick={() => onNav("home")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
          <div style={{ flex: 1, position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search technicians..." style={{ width: "100%", padding: "9px 10px 9px 32px", borderRadius: 8, border: "none", fontSize: 13, fontFamily: style.fontFamily, background: "rgba(255,255,255,0.95)", boxSizing: "border-box" }} />
          </div>
          <button onClick={() => setViewMode(v => v === "list" ? "map" : "list")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>
            {viewMode === "list" ? "🗺️" : "≡"}
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
          {["⚙️ Filters", "Sort: Rating", "Service Type ▾", "Available Now", "Price ▾"].map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: "5px 12px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.3)", background: activeFilter === f ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.1)", color: activeFilter === f ? colors.primary : "white", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 14 }}>Showing {filtered.length} technicians in Ramallah</div>

        {viewMode === "list" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map(tech => (
              <Card key={tech.id} onClick={() => onNav("technician", tech.id)} style={{ padding: 16, cursor: "pointer" }}>
                <div style={{ display: "flex", gap: 14 }}>
                  <div style={{ position: "relative" }}>
                    <Avatar size={64} name={tech.name} />
                    {tech.available && (
                      <div style={{ position: "absolute", bottom: 2, right: 2, width: 12, height: 12, background: colors.success, borderRadius: 6, border: "2px solid white" }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15, color: colors.textPrimary }}>{tech.name}</div>
                        <div style={{ fontSize: 12, color: colors.textSecondary }}>{tech.specialty}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 700, fontSize: 15, color: colors.primary }}>{tech.price}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                      <StarRating rating={tech.rating} size={13} />
                      <span style={{ fontSize: 12, fontWeight: 700, color: colors.textPrimary }}>{tech.rating}</span>
                      <span style={{ fontSize: 11, color: colors.textMuted }}>({tech.reviews})</span>
                      <span style={{ fontSize: 11, color: colors.textMuted }}>• 📍 {tech.distance}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Badge color={tech.available ? colors.success : colors.danger}>{tech.available ? "Available" : "Busy"}</Badge>
                      <Button size="sm" onClick={e => { e.stopPropagation(); onNav("technician", tech.id); }}>Book Now</Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div style={{ background: "#C8D8E8", borderRadius: 16, height: 500, display: "flex", alignItems: "center", justifyContent: "center", border: `2px dashed ${colors.border}`, flexDirection: "column", gap: 12 }}>
            <span style={{ fontSize: 48 }}>🗺️</span>
            <div style={{ fontWeight: 700, color: colors.textSecondary }}>MAP VIEW</div>
            <div style={{ fontSize: 12, color: colors.textMuted }}>Showing {filtered.length} technician pins on map</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", padding: "0 20px" }}>
              {filtered.map(t => (
                <div key={t.id} style={{ background: colors.primary, color: "white", padding: "4px 10px", borderRadius: 16, fontSize: 11, fontWeight: 600 }}>📍 {t.name}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 4: TECHNICIAN PROFILE ──────────────────────────────────────────
function TechnicianProfileScreen({ onNav, techId = 0, technicians = [] }) {
  const [activeTab, setActiveTab] = useState("about");
  const tech = technicians.find(t => t.id === techId) || technicians[0] || {};
  const tabs = ["about", "services", "reviews", "portfolio"];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 80 }}>
      <ScreenLabel text="SCREEN 4 — TECHNICIAN PROFILE PAGE" />
      <PageHeader title="Technician Profile" onBack={() => onNav("search")} />

      <div style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, padding: "24px 20px 28px" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{ position: "relative" }}>
            <Avatar size={80} name={tech.name} style={{ border: "3px solid rgba(255,255,255,0.4)" }} />
            {tech.available && (
              <div style={{ position: "absolute", bottom: 3, right: 3, width: 16, height: 16, background: "#22C55E", borderRadius: 8, border: "2.5px solid white" }} />
            )}
          </div>
          <div>
            <h2 style={{ color: "white", fontWeight: 800, fontSize: 22, margin: "0 0 4px" }}>{tech.name}</h2>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", color: "white", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700, marginBottom: 8, border: "1px solid rgba(255,255,255,0.3)" }}>⚡ {tech.specialty.toUpperCase()}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StarRating rating={tech.rating} size={14} />
              <span style={{ color: "white", fontWeight: 700 }}>{tech.rating}</span>
              <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>({tech.reviews} reviews)</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: 4 }}>📍 Ramallah • {tech.distance} away</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          {[["Experience", tech.experience], ["Services", tech.services.length + " listed"], ["Status", tech.available ? "Available" : "Busy"]].map(([k, v]) => (
            <div key={k} style={{ flex: 1, background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "10px 8px", textAlign: "center", border: "1px solid rgba(255,255,255,0.2)" }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 600 }}>{k}</div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 13, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: colors.white, borderBottom: `1px solid ${colors.border}`, display: "flex", position: "sticky", top: 52, zIndex: 40 }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "12px 4px", border: "none", background: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: activeTab === tab ? colors.primary : colors.textMuted, borderBottom: `2.5px solid ${activeTab === tab ? colors.primary : "transparent"}`, transition: "all 0.2s", textTransform: "capitalize" }}>{tab === "services" ? "Services & Pricing" : tab}</button>
        ))}
      </div>

      <div style={{ padding: 16 }}>
        {activeTab === "about" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[["📝 Bio", tech.bio], ["📜 Certifications", tech.certifications.join(" • ")], ["⏱️ Experience", tech.experience], ["🌐 Languages", tech.languages]].map(([label, content]) => (
              <Card key={label} style={{ padding: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: colors.textSecondary, marginBottom: 8 }}>{label}</div>
                <div style={{ fontSize: 13, color: colors.textPrimary, lineHeight: 1.6 }}>{content}</div>
              </Card>
            ))}
          </div>
        )}
        {activeTab === "services" && (
          <Card>
            <div style={{ padding: "12px 16px", fontWeight: 700, fontSize: 13, color: colors.textPrimary, borderBottom: `1px solid ${colors.border}` }}>Services & Pricing</div>
            {tech.services.map((svc, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 16px", borderBottom: i < tech.services.length - 1 ? `1px solid ${colors.border}` : "none" }}>
                <span style={{ fontSize: 13, color: colors.textPrimary }}>🔧 {svc.name}</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: colors.primary }}>{svc.price}</span>
              </div>
            ))}
          </Card>
        )}
        {activeTab === "reviews" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {reviews.map((rev, i) => (
              <Card key={i} style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar size={36} name={rev.author} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{rev.author}</div>
                      <div style={{ fontSize: 11, color: colors.textMuted }}>{rev.date}</div>
                    </div>
                  </div>
                  <StarRating rating={rev.rating} size={13} />
                </div>
                <p style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 1.6, margin: 0 }}>{rev.comment}</p>
              </Card>
            ))}
          </div>
        )}
        {activeTab === "portfolio" && (
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: colors.textPrimary, marginBottom: 12 }}>Work Samples</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} style={{ aspectRatio: "1", background: colors.bg, borderRadius: 10, border: `1px solid ${colors.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 24 }}>🖼️</span>
                  <span style={{ fontSize: 10, color: colors.textMuted }}>Photo {n}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: colors.white, borderTop: `2px solid ${colors.primary}`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 -4px 20px rgba(15,76,129,0.1)", zIndex: 50 }}>
        <div>
          <div style={{ fontSize: 11, color: colors.textMuted }}>Starting from</div>
          <div style={{ fontWeight: 800, fontSize: 20, color: colors.primary }}>{tech.price}</div>
        </div>
        <Button onClick={() => onNav("booking", techId)} variant="accent" size="lg" style={{ borderRadius: 10, minWidth: 140 }}>📅 Book Now</Button>
      </div>
    </div>
  );
}

// ─── SCREEN 5: BOOKING / CHECKOUT ──────────────────────────────────────────
function BookingScreen({ onNav, techId = 0, technicians = [], onBook }) {
  const tech = technicians.find(t => t.id === techId) || technicians[0] || { name: 'Technician', specialty: '', rating: 0, reviews: 0, price: '₪0/hr' };
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [desc, setDesc] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const dates = ["Apr 16 (Wed)", "Apr 17 (Thu)", "Apr 18 (Fri)", "Apr 19 (Sat)", "Apr 20 (Sun)"];
  const times = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
  const payMethods = [{ id: "jawwal", name: "Jawwal Pay", icon: "📱" }, { id: "palpay", name: "PalPay", icon: "💳" }, { id: "card", name: "Credit / Debit Card", icon: "🏦" }];

  const canBook = selectedDate && selectedTime && paymentMethod;

  if (confirmed) {
    return (
      <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
        <div style={{ fontSize: 72, marginBottom: 20 }}>✅</div>
        <h2 style={{ color: colors.success, fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Booking Confirmed!</h2>
        <p style={{ color: colors.textSecondary, textAlign: "center", marginBottom: 24, fontSize: 14 }}>Your appointment with {tech.name} on {selectedDate} at {selectedTime} is confirmed.</p>
        <Card style={{ width: "100%", padding: 20, marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <Avatar size={48} name={tech.name} />
            <div>
              <div style={{ fontWeight: 700 }}>{tech.name}</div>
              <div style={{ fontSize: 12, color: colors.textSecondary }}>{tech.specialty}</div>
            </div>
          </div>
          {[["Date", selectedDate], ["Time", selectedTime], ["Payment", payMethods.find(p => p.id === paymentMethod)?.name], ["Total", tech.price]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${colors.border}` }}>
              <span style={{ fontSize: 13, color: colors.textSecondary }}>{k}</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </Card>
        <Button onClick={() => onNav("bookings")} size="lg" style={{ width: "100%", borderRadius: 10 }}>View My Bookings</Button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 100 }}>
      <ScreenLabel text="SCREEN 5 — BOOKING / CHECKOUT PAGE" />
      <PageHeader title="Book Service" onBack={() => onNav("technician", techId)} />

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 14 }}>
        <Card style={{ padding: 16 }}>
          <div style={{ display: "flex", gap: 12 }}>
            <Avatar size={52} name={tech.name} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{tech.name}</div>
              <div style={{ fontSize: 12, color: colors.textSecondary }}>{tech.specialty} · ⭐ {tech.rating} ({tech.reviews})</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: colors.primary, marginTop: 4 }}>{tech.price}</div>
            </div>
          </div>
        </Card>

        <Card style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12 }}>📅 SELECT DATE</div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none", paddingBottom: 4 }}>
            {dates.map(d => (
              <button key={d} onClick={() => setSelectedDate(d)} style={{ padding: "8px 14px", borderRadius: 8, border: `1.5px solid ${selectedDate === d ? colors.primary : colors.border}`, background: selectedDate === d ? colors.primary : colors.white, color: selectedDate === d ? "white" : colors.textPrimary, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{d}</button>
            ))}
          </div>
        </Card>

        <Card style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12 }}>⏰ SELECT TIME SLOT</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {times.map(t => (
              <button key={t} onClick={() => setSelectedTime(t)} style={{ padding: "8px 4px", borderRadius: 8, border: `1.5px solid ${selectedTime === t ? colors.primary : colors.border}`, background: selectedTime === t ? colors.primary : colors.white, color: selectedTime === t ? "white" : colors.textPrimary, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{t}</button>
            ))}
          </div>
        </Card>

        <Card style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>📝 DESCRIBE THE ISSUE</div>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Describe the problem or service you need in detail..." style={{ width: "100%", minHeight: 90, padding: 10, border: `1.5px solid ${colors.border}`, borderRadius: 8, fontSize: 13, fontFamily: style.fontFamily, resize: "vertical", boxSizing: "border-box", color: colors.textPrimary, background: colors.surfaceAlt }} />
        </Card>

        <Card style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12 }}>💰 PRICE BREAKDOWN</div>
          {[["Base Price (1 hr est.)", "₪50.00"], ["Service Fee", "₪5.00"], ["Discount", "-₪0.00"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13, color: colors.textSecondary }}>
              <span>{k}</span><span>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: `2px solid ${colors.primary}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ fontWeight: 800, fontSize: 18, color: colors.primary }}>₪55.00</span>
          </div>
        </Card>

        <Card style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12 }}>💳 PAYMENT METHOD</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {payMethods.map(m => (
              <button key={m.id} onClick={() => setPaymentMethod(m.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 10, border: `1.5px solid ${paymentMethod === m.id ? colors.primary : colors.border}`, background: paymentMethod === m.id ? colors.primary + "0A" : colors.white, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 20, height: 20, borderRadius: 10, border: `2px solid ${paymentMethod === m.id ? colors.primary : colors.textMuted}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {paymentMethod === m.id && <div style={{ width: 10, height: 10, borderRadius: 5, background: colors.primary }} />}
                </div>
                <span style={{ fontSize: 18 }}>{m.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: colors.textPrimary }}>{m.name}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: colors.white, borderTop: `2px solid ${colors.primary}`, padding: "14px 20px", boxShadow: "0 -4px 20px rgba(15,76,129,0.1)", zIndex: 50 }}>
        <Button onClick={async () => {
          if (!canBook) return;
          if (onBook) {
            await onBook({ technicianId: tech.id, serviceId: null, date: selectedDate, time: selectedTime, description: desc });
          }
          setConfirmed(true);
        }} disabled={!canBook} variant="accent" size="lg" style={{ width: "100%", borderRadius: 10, fontSize: 15, opacity: canBook ? 1 : 0.5 }}>
          {canBook ? "✓ Confirm Booking — ₪55.00" : "Select Date, Time & Payment"}
        </Button>
        <p style={{ fontSize: 11, color: colors.textMuted, textAlign: "center", marginTop: 8, marginBottom: 0 }}>By confirming, you agree to the Terms & Conditions</p>
      </div>
    </div>
  );
}

// ─── SCREEN 6: MY BOOKINGS ─────────────────────────────────────────────────
function BookingsScreen({ onNav, bookings = [], onCancel }) {
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingBookings = [
    { id: 1, techName: "Ahmed Khalil", service: "Electrical", date: "Tomorrow, 10:00 AM", status: "Confirmed", price: "₪50", desc: "Fix kitchen outlet" },
    { id: 2, techName: "Sara Mansour", service: "Plumbing", date: "Apr 18, 2:00 PM", status: "Confirmed", price: "₪45", desc: "Fix bathroom sink leak" },
  ];
  const pastBookings = [
    { id: 3, techName: "Omar Farhat", service: "AC Repair", date: "Apr 10, 11:00 AM", status: "Completed", price: "₪60", desc: "AC maintenance and cleaning", rating: 5 },
    { id: 4, techName: "Lina Hassan", service: "Electrical", date: "Apr 5, 3:00 PM", status: "Completed", price: "₪55", desc: "Install new light fixtures", rating: 4 },
  ];

  const BookingCard = ({ booking, isPast }) => (
    <Card style={{ padding: 16 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <Avatar size={52} name={booking.techName} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{booking.techName}</div>
              <div style={{ fontSize: 12, color: colors.textSecondary }}>{booking.service}</div>
            </div>
            <div style={{ fontWeight: 800, fontSize: 16, color: colors.primary }}>{booking.price}</div>
          </div>
          <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 6 }}>📅 {booking.date}</div>
          <div style={{ fontSize: 12, color: colors.textSecondary, marginBottom: 12 }}>{booking.desc}</div>
          {isPast && booking.rating && (
            <div style={{ marginBottom: 10 }}>
              <StarRating rating={booking.rating} size={13} />
              <span style={{ fontSize: 11, color: colors.textMuted, marginLeft: 4 }}>Your rating</span>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Badge color={isPast ? colors.textMuted : colors.success} bg={isPast ? "#F3F4F6" : colors.success + "18"}>{booking.status}</Badge>
            <div style={{ display: "flex", gap: 8 }}>
              {isPast ? (
                <>
                  <Button size="sm" variant="primary" onClick={() => onNav("booking")}>Book Again</Button>
                  <Button size="sm" variant="ghost">Review</Button>
                </>
              ) : (
                <>
                  <Button size="sm" variant="outline">Reschedule</Button>
                  <Button size="sm" variant="ghost">Cancel</Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 80 }}>
      <ScreenLabel text="SCREEN — MY BOOKINGS" />

      <div style={{ background: colors.primary, padding: "14px 20px", boxShadow: "0 2px 12px rgba(15,76,129,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <button onClick={() => onNav("home")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>←</button>
          <span style={{ fontWeight: 700, fontSize: 16, color: "white" }}>My Bookings</span>
        </div>
        <div style={{ display: "flex", background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 4 }}>
          {["upcoming", "past"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: "none", fontWeight: 700, fontSize: 13, cursor: "pointer", background: activeTab === t ? "white" : "transparent", color: activeTab === t ? colors.primary : "rgba(255,255,255,0.7)", transition: "all 0.2s", textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {(activeTab === "upcoming" ? upcomingBookings : pastBookings).map(b => (
          <BookingCard key={b.id} booking={b} isPast={activeTab === "past"} />
        ))}
      </div>

      <BottomNav active="bookings" onNav={onNav} />
    </div>
  );
}

// ─── SCREEN 7: CHAT / MESSAGES ─────────────────────────────────────────────
function ChatScreen({ onNav }) {
  const conversations = [
    { name: "Ahmed Khalil", lastMsg: "I'll be there at 10 AM tomorrow ✓✓", time: "5 min ago", unread: 2, service: "Electrical" },
    { name: "Sara Mansour", lastMsg: "Thank you for the service!", time: "1 hour ago", unread: 0, service: "Plumbing" },
    { name: "Fixly Support", lastMsg: "How can we help you today?", time: "2 days ago", unread: 0, service: "Support" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 80 }}>
      <ScreenLabel text="SCREEN — CHAT / MESSAGES" />

      <div style={{ background: colors.primary, padding: "14px 20px 20px", boxShadow: "0 2px 12px rgba(15,76,129,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <button onClick={() => onNav("home")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>←</button>
          <span style={{ fontWeight: 700, fontSize: 16, color: "white" }}>Messages</span>
          <Badge color="white" bg="rgba(255,255,255,0.2)">{conversations.filter(c => c.unread > 0).length} New</Badge>
        </div>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>🔍</span>
          <input placeholder="Search conversations..." style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: 10, border: "none", fontSize: 13, fontFamily: style.fontFamily, background: "rgba(255,255,255,0.95)", boxSizing: "border-box" }} />
        </div>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {conversations.map((conv, i) => (
          <Card key={i} onClick={() => {}} style={{ padding: 16, cursor: "pointer" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ position: "relative" }}>
                <Avatar size={52} name={conv.name} />
                <div style={{ position: "absolute", bottom: 0, right: 0, width: 14, height: 14, background: colors.success, borderRadius: 7, border: "2px solid white" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{conv.name}</span>
                  <span style={{ fontSize: 11, color: colors.textMuted }}>{conv.time}</span>
                </div>
                <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 4 }}>📌 {conv.service}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: colors.textSecondary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "80%" }}>{conv.lastMsg}</span>
                  {conv.unread > 0 && (
                    <div style={{ width: 20, height: 20, background: colors.accent, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 700 }}>{conv.unread}</div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}

        <div style={{ border: `2px dashed ${colors.border}`, borderRadius: 16, padding: 32, textAlign: "center", marginTop: 8 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>💬</div>
          <div style={{ fontWeight: 600, color: colors.textSecondary, fontSize: 14 }}>Select a conversation to start chatting</div>
          <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 4 }}>Chat is available for active bookings only</div>
        </div>
      </div>

      <BottomNav active="chat" onNav={onNav} />
    </div>
  );
}

// ─── SCREEN 8: USER PROFILE ────────────────────────────────────────────────
function ProfileScreen({ onNav, user, onLogout }) {
  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 80 }}>
      <ScreenLabel text="SCREEN — USER PROFILE" />

      <div style={{ background: `linear-gradient(135deg, ${colors.primaryDark}, ${colors.primary})`, padding: "14px 20px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <button onClick={() => onNav("home")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>←</button>
          <span style={{ fontWeight: 700, fontSize: 16, color: "white" }}>My Profile</span>
          <button style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>✏️</button>
        </div>
        <div style={{ textAlign: "center" }}>
          <Avatar size={80} name={user?.fullName || 'Guest'} style={{ margin: "0 auto 12px", border: "3px solid rgba(255,255,255,0.4)" }} />
          <div style={{ color: "white", fontWeight: 800, fontSize: 20 }}>{user?.fullName || 'Guest User'}</div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>{user?.role === 'admin' ? 'Administrator' : 'Customer Account'}</div>
        </div>
      </div>

      <div style={{ padding: "0 16px", marginTop: -20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[["12", "Total Bookings"], ["3", "Upcoming"], ["₪540", "Total Spent"]].map(([val, label]) => (
            <Card key={label} style={{ padding: "14px 10px", textAlign: "center" }}>
              <div style={{ fontWeight: 800, fontSize: 20, color: colors.primary }}>{val}</div>
              <div style={{ fontSize: 10, color: colors.textMuted, marginTop: 2, lineHeight: 1.3 }}>{label}</div>
            </Card>
          ))}
        </div>

        <Card style={{ marginBottom: 14 }}>
          <div style={{ padding: "12px 16px", fontWeight: 700, fontSize: 13, borderBottom: `1px solid ${colors.border}`, color: colors.textSecondary }}>CONTACT INFORMATION</div>
          {[["📧", user?.email || "Not provided"], ["📱", user?.phone || "Not provided"], ["📍", user?.address || "Not provided"]].map(([icon, val]) => (
            <div key={icon} style={{ padding: "11px 16px", display: "flex", gap: 10, alignItems: "center", borderBottom: `1px solid ${colors.border}` }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <span style={{ fontSize: 13, color: colors.textPrimary }}>{val}</span>
            </div>
          ))}
        </Card>

        <Card style={{ marginBottom: 16 }}>
          {[["💳 Payment Methods", ""], ["📅 Booking History", "12 bookings"], ["📍 Saved Addresses", "2 saved"], ["🔔 Notifications", "On"], ["🌐 Language / اللغة", "English"], ["❓ Help & Support", ""]].map(([label, val]) => (
            <div key={label} style={{ padding: "13px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${colors.border}`, cursor: "pointer" }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: colors.textPrimary }}>{label}</span>
              <span style={{ fontSize: 12, color: colors.textMuted }}>{val} ›</span>
            </div>
          ))}
        </Card>

        <Button onClick={onLogout} variant="ghost" size="lg" style={{ width: "100%", borderRadius: 10, color: colors.danger, border: `1.5px solid ${colors.danger}20`, background: colors.danger + "08" }}>🚪 Logout</Button>
      </div>

      <BottomNav active="profile" onNav={onNav} />
    </div>
  );
}

// ─── SCREEN 9: ADMIN DASHBOARD ─────────────────────────────────────────────
function AdminScreen({ onNav, user, adminUsers = [], adminBookings = [], onToggleSuspend }) {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const stats = [
    { label: "Total Users", value: "2,453", icon: "👥", change: "+12%", color: colors.primary },
    { label: "Active Technicians", value: "186", icon: "🔧", change: "+8%", color: colors.success },
    { label: "Today's Bookings", value: "47", icon: "📅", change: "+23%", color: colors.warning },
    { label: "Revenue (Month)", value: "₪45,620", icon: "💰", change: "+15%", color: colors.accent },
  ];

  const recentActivity = [
    { user: "Sara M.", tech: "Ahmed K.", time: "5 min ago", status: "confirmed" },
    { user: "Omar F.", tech: "Lina H.", time: "12 min ago", status: "pending" },
    { user: "New User Registered", tech: "", time: "18 min ago", status: "new" },
    { user: "Mahmoud A.", tech: "Sara M.", time: "25 min ago", status: "completed" },
  ];

  const pendingApprovals = [
    { name: "Khaled Ibrahim", specialty: "Plumbing", submitted: "2 hours ago" },
    { name: "Nour Saleh", specialty: "Carpentry", submitted: "4 hours ago" },
    { name: "Rami Yousef", specialty: "Painting", submitted: "1 day ago" },
  ];

  const complaints = [
    { id: "C-1024", user: "Sara M.", tech: "Omar K.", issue: "Late arrival", priority: "medium" },
    { id: "C-1023", user: "Ahmed F.", tech: "Lina H.", issue: "Quality concern", priority: "high" },
  ];

  const statusColors = { confirmed: colors.success, pending: colors.warning, completed: colors.textMuted, new: colors.primary };

  const navItems = [["overview", "📊", "Overview"], ["users", "👥", "Users"], ["technicians", "🔧", "Technicians"], ["bookings", "📅", "Bookings"], ["reports", "📈", "Reports"], ["settings", "⚙️", "Settings"]];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, display: "flex" }}>
      <ScreenLabel text="SCREEN 9 — ADMIN DASHBOARD" />

      <div style={{ width: sidebarOpen ? 220 : 0, background: colors.primaryDark, flexShrink: 0, overflow: "hidden", transition: "width 0.3s", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: colors.accent, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "white", fontSize: 18 }}>F</div>
            <div>
              <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Fixly.ps</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Admin Panel</div>
            </div>
          </div>
        </div>
        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {navItems.map(([id, icon, label]) => (
            <button key={id} onClick={() => setActiveSection(id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", background: activeSection === id ? "rgba(255,255,255,0.15)" : "transparent", color: activeSection === id ? "white" : "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: activeSection === id ? 700 : 400, cursor: "pointer", marginBottom: 2, textAlign: "left" }}>
              <span>{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <button onClick={() => onNav("login")} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "none", background: "transparent", color: "rgba(255,255,255,0.6)", fontSize: 12, cursor: "pointer", textAlign: "left" }}>← Logout</button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflow: "auto" }}>
        <div style={{ background: colors.white, borderBottom: `1px solid ${colors.border}`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 6px rgba(15,76,129,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setSidebarOpen(v => !v)} style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 16 }}>☰</button>
            <span style={{ fontWeight: 700, fontSize: 15, color: colors.textPrimary, textTransform: "capitalize" }}>{activeSection}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer" }}>🔔</button>
            <Avatar size={34} name="Admin User" />
          </div>
        </div>

        <div style={{ padding: 20, flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 22 }}>
            {stats.map((s, i) => (
              <Card key={i} style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, background: s.color + "18", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{s.icon}</div>
                  <Badge color={colors.success} bg={colors.success + "15"}>{s.change}</Badge>
                </div>
                <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
              </Card>
            ))}
          </div>

          <Card style={{ marginBottom: 20 }}>
            <div style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${colors.border}` }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Recent Activity</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["All", "Bookings", "Users"].map(f => (
                  <button key={f} style={{ padding: "4px 10px", fontSize: 11, borderRadius: 6, border: `1px solid ${colors.border}`, background: "white", cursor: "pointer", fontWeight: 600, color: colors.textSecondary }}>{f}</button>
                ))}
              </div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: colors.bg }}>
                  {["Type", "Details", "Time", "Status"].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontWeight: 700, color: colors.textSecondary, fontSize: 11, letterSpacing: "0.05em" }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((a, i) => (
                  <tr key={i} style={{ borderTop: `1px solid ${colors.border}` }}>
                    <td style={{ padding: "11px 16px", color: colors.textSecondary }}>{a.tech ? "Booking" : "User"}</td>
                    <td style={{ padding: "11px 16px", color: colors.textPrimary, fontWeight: 500 }}>{a.tech ? `${a.user} → ${a.tech}` : a.user}</td>
                    <td style={{ padding: "11px 16px", color: colors.textMuted }}>{a.time}</td>
                    <td style={{ padding: "11px 16px" }}>
                      <Badge color={statusColors[a.status] || colors.primary}>{a.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Card>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${colors.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Pending Approvals</div>
                <Badge color={colors.danger}>{pendingApprovals.length} pending</Badge>
              </div>
              {pendingApprovals.map((a, i) => (
                <div key={i} style={{ padding: "14px 18px", borderBottom: i < pendingApprovals.length - 1 ? `1px solid ${colors.border}` : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <Avatar size={36} name={a.name} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{a.name}</div>
                        <div style={{ fontSize: 11, color: colors.textSecondary }}>{a.specialty}</div>
                        <div style={{ fontSize: 10, color: colors.textMuted }}>{a.submitted}</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Button size="sm" variant="success">✓ Approve</Button>
                    <Button size="sm" variant="ghost">📋 Review Docs</Button>
                  </div>
                </div>
              ))}
            </Card>

            <Card>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${colors.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Complaints & Disputes</div>
                <Badge color={colors.warning}>{complaints.length} open</Badge>
              </div>
              {complaints.map((c, i) => (
                <div key={i} style={{ padding: "14px 18px", borderBottom: i < complaints.length - 1 ? `1px solid ${colors.border}` : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontWeight: 700, fontSize: 13 }}>{c.id}</span>
                        <Badge color={c.priority === "high" ? colors.danger : colors.warning}>{c.priority}</Badge>
                      </div>
                      <div style={{ fontSize: 12, color: colors.textSecondary }}>{c.user} vs {c.tech}</div>
                      <div style={{ fontSize: 12, color: colors.textPrimary, fontWeight: 500 }}>{c.issue}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Button size="sm" variant="primary">🔍 Investigate</Button>
                    <Button size="sm" variant="ghost">Details</Button>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EMERGENCY SCREEN ──────────────────────────────────────────────────────
function EmergencyScreen({ onNav }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const types = [{ icon: "💧", label: "Plumbing Leak" }, { icon: "⚡", label: "Power Outage" }, { icon: "🔥", label: "Gas Issue" }, { icon: "🌊", label: "Flooding" }, { icon: "🔒", label: "Lock Issue" }, { icon: "❄️", label: "AC Failure" }];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, fontFamily: style.fontFamily, paddingBottom: 40 }}>
      <ScreenLabel text="SCREEN — EMERGENCY SERVICE REQUEST" />
      <div style={{ background: colors.danger, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => step > 1 ? setStep(s => s - 1) : onNav("home")} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>←</button>
        <div>
          <div style={{ color: "white", fontWeight: 800, fontSize: 16 }}>🚨 Emergency Help</div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Step {step} of 3</div>
        </div>
      </div>

      <div style={{ padding: 20 }}>
        {step === 1 && (
          <>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: colors.textPrimary }}>What is the emergency type?</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {types.map(t => (
                <Card key={t.label} onClick={() => setSelected(t.label)} style={{ padding: 20, textAlign: "center", cursor: "pointer", border: `2px solid ${selected === t.label ? colors.danger : colors.border}`, background: selected === t.label ? colors.danger + "08" : "white" }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{t.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: colors.textPrimary }}>{t.label}</div>
                </Card>
              ))}
            </div>
            <Button onClick={() => selected && setStep(2)} disabled={!selected} variant="danger" size="lg" style={{ width: "100%", borderRadius: 10, marginTop: 20 }}>Next →</Button>
          </>
        )}
        {step === 2 && (
          <>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: colors.textPrimary }}>Confirm Your Location</div>
            <div style={{ fontSize: 13, color: colors.textSecondary, marginBottom: 16 }}>We'll use your GPS to find the nearest available technician.</div>
            <Card style={{ padding: 20, textAlign: "center", background: "#C8D8E8", height: 200, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", marginBottom: 16 }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>📍</div>
              <div style={{ fontWeight: 700, color: colors.textPrimary }}>Ramallah City Center</div>
              <div style={{ fontSize: 12, color: colors.textSecondary }}>Palestine · GPS Detected</div>
            </Card>
            <Button onClick={() => setStep(3)} variant="danger" size="lg" style={{ width: "100%", borderRadius: 10 }}>Confirm Location & Dispatch</Button>
          </>
        )}
        {step === 3 && (
          <div style={{ textAlign: "center", paddingTop: 30 }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🔄</div>
            <div style={{ fontWeight: 800, fontSize: 18, color: colors.textPrimary, marginBottom: 8 }}>Finding Nearest Technician...</div>
            <div style={{ fontSize: 13, color: colors.textSecondary, marginBottom: 24 }}>Matching you with an available {selected} specialist</div>
            <Card style={{ padding: 20, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", textAlign: "left" }}>
                <Avatar size={56} name="Ahmed Khalil" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Ahmed Khalil</div>
                  <div style={{ fontSize: 12, color: colors.textSecondary }}>⚡ Electrical Specialist</div>
                  <div style={{ fontSize: 13, color: colors.success, fontWeight: 600, marginTop: 4 }}>📍 1.2 km away — ETA: ~8 minutes</div>
                </div>
              </div>
            </Card>
            <Badge color={colors.success} bg={colors.success + "15"}>✓ Technician Notified! Arriving in ~8 min</Badge>
            <Button onClick={() => onNav("home")} variant="outline" size="lg" style={{ width: "100%", borderRadius: 10, marginTop: 20 }}>Track Arrival</Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login");
  const [techId, setTechId] = useState(0);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [techniciansData, setTechniciansData] = useState(technicians);
  const [bookings, setBookings] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminBookings, setAdminBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = api.getToken();
    if (token) {
      loadMe();
    }
    loadTechnicians();
  }, []);

  async function loadTechnicians(params = {}) {
    try {
      setLoading(true);
      const response = await api.fetchTechnicians(params);
      if (response?.data) {
        const mapped = response.data.map(t => ({
          ...t,
          price: t.pricePerHour ? `₪${t.pricePerHour}/hr` : t.price || 'N/A',
          reviews: t.reviewsCount || 0,
        }));
        setTechniciansData(mapped);
      }
    } catch (error) {
      console.warn('Unable to fetch technicians', error);
    } finally {
      setLoading(false);
    }
  }

  async function loadMe() {
    try {
      const response = await api.loadMe();
      setUser(response.user);
      loadBookingsData();
      if (response.user.role === 'admin') {
        loadAdminPanel();
      }
      if (screen === 'login') {
        setScreen('home');
      }
    } catch (err) {
      api.setToken(null);
      setUser(null);
      setScreen('login');
    }
  }

  async function loadBookingsData() {
    if (!api.getToken()) {
      setBookings([]);
      return;
    }
    try {
      const response = await api.fetchBookings();
      setBookings(response.data || []);
    } catch (error) {
      console.warn('Unable to fetch bookings', error);
    }
  }

  async function loadAdminPanel() {
    try {
      const response = await api.fetchAdminUsers();
      setAdminUsers(response.data || []);
      const bookingResponse = await api.fetchAdminBookings();
      setAdminBookings(bookingResponse.data || []);
    } catch (error) {
      console.warn('Unable to fetch admin data', error);
    }
  }

  async function handleLogin(credentials) {
    try {
      setLoading(true);
      setAuthError("");
      const response = await api.loginUser(credentials);
      api.setToken(response.token);
      setUser(response.user);
      await loadBookingsData();
      if (response.user.role === 'admin') {
        await loadAdminPanel();
      }
      setScreen('home');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(details) {
    try {
      setLoading(true);
      setAuthError("");
      const response = await api.registerUser(details);
      api.setToken(response.token);
      setUser(response.user);
      await loadBookingsData();
      setScreen('home');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    api.setToken(null);
    setUser(null);
    setBookings([]);
    setAdminUsers([]);
    setAdminBookings([]);
    setScreen('login');
  }

  async function handleBook(bookingData) {
    try {
      await api.createBooking(bookingData);
      await loadBookingsData();
    } catch (error) {
      setAuthError(error.message);
    }
  }

  async function handleCancelBooking(id) {
    try {
      await api.cancelBooking(id);
      await loadBookingsData();
    } catch (error) {
      console.warn(error);
    }
  }

  async function handleToggleSuspend(id) {
    try {
      const response = await api.toggleUserSuspend(id);
      setAdminUsers(prev => prev.map(user => user.id === response.data.id ? response.data : user));
    } catch (error) {
      console.warn(error);
    }
  }

  const screens = [
    { id: "login", label: "1. Login / Register" },
    { id: "home", label: "2. Home Dashboard" },
    { id: "search", label: "3. Search Results" },
    { id: "technician", label: "4. Tech Profile" },
    { id: "booking", label: "5. Booking / Checkout" },
    { id: "bookings", label: "6. My Bookings" },
    { id: "chat", label: "7. Messages" },
    { id: "profile", label: "8. User Profile" },
    { id: "admin", label: "9. Admin Dashboard" },
    { id: "emergency", label: "⚡ Emergency" },
  ];

  function navigate(target, id) {
    if (target !== 'login' && !user) {
      setScreen('login');
      return;
    }
    if (target === 'admin' && user?.role !== 'admin') {
      return;
    }
    if (id !== undefined) setTechId(id);
    setScreen(target);
    window.scrollTo(0, 0);
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", position: "relative", minHeight: "100vh", boxShadow: "0 0 60px rgba(0,0,0,0.15)" }}>
      {/* Screen Navigator */}
      <div style={{ position: "fixed", top: 8, right: 8, zIndex: 9999, background: "rgba(15,76,129,0.96)", borderRadius: 12, padding: "10px 12px", backdropFilter: "blur(10px)", maxWidth: 160 }}>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 700, marginBottom: 6, letterSpacing: "0.08em" }}>NAVIGATE</div>
        {screens.map(s => (
          <button key={s.id} onClick={() => navigate(s.id)}
            style={{ display: "block", width: "100%", textAlign: "left", padding: "4px 8px", borderRadius: 6, border: "none", fontSize: 10, fontWeight: screen === s.id ? 700 : 400, background: screen === s.id ? "rgba(255,255,255,0.2)" : "transparent", color: screen === s.id ? "white" : "rgba(255,255,255,0.65)", cursor: "pointer", marginBottom: 1 }}
          >{s.label}</button>
        ))}
      </div>

      {/* Screens */}
      {screen === "login" && <LoginScreen onNav={navigate} onLogin={handleLogin} onRegister={handleRegister} error={authError} loading={loading} />}
      {screen === "home" && <HomeScreen onNav={navigate} user={user} technicians={techniciansData} />}
      {screen === "search" && <SearchScreen onNav={navigate} technicians={techniciansData} />}
      {screen === "technician" && <TechnicianProfileScreen onNav={navigate} techId={techId} technicians={techniciansData} />}
      {screen === "booking" && <BookingScreen onNav={navigate} techId={techId} technicians={techniciansData} onBook={handleBook} />}
      {screen === "bookings" && <BookingsScreen onNav={navigate} bookings={bookings} onCancel={handleCancelBooking} />}
      {screen === "chat" && <ChatScreen onNav={navigate} />}
      {screen === "profile" && <ProfileScreen onNav={navigate} user={user} onLogout={handleLogout} />}
      {screen === "admin" && <AdminScreen onNav={navigate} user={user} adminUsers={adminUsers} adminBookings={adminBookings} onToggleSuspend={handleToggleSuspend} />}
      {screen === "emergency" && <EmergencyScreen onNav={navigate} />}
    </div>
  );
}
