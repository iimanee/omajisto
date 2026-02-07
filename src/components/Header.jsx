import { react, useState, useRef, useEffect } from "react";
import LogoIcon from "../assets/img/logoOmajisto.png";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Sun, Moon } from "lucide-react";

const navItems = [
  { label: "Products", hasDropdown: false },
  { label: "Wishlist", hasDropdown: false },
  { label: "Profile", hasDropdown: false },
  { label: "Coupons", hasDropdown: false },
  { label: "About", hasDropdown: false },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

const ProfileIcon = ({ dark }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={dark ? "#fff" : "#1a1a2e"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="8" r="4" />
  </svg>
);

const HamburgerIcon = ({ dark }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={dark ? "#fff" : "#1a1a2e"} strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = ({ dark }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={dark ? "#fff" : "#1a1a2e"} strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setActiveDropdown(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const theme = {
    bg: dark ? "rgba(10,10,20,0.55)" : "rgba(240,242,248,0.55)",
    border: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    text: dark ? "#e8e8f0" : "#1a1a2e",
    logoBg: dark ? "#fff" : "#1a1a2e",
    signupBg: dark ? "#fff" : "#1a1a2e",
    signupText: dark ? "#1a1a2e" : "#fff",
    dropBg: dark ? "rgba(18,18,32,0.85)" : "rgba(250,251,254,0.9)",
    dropBorder: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    dropHover: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
    toggleBg: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
  };

  const dropdownItems = ["Overview", "Features", "Integrations", "What's New"];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark
          ? "linear-gradient(135deg, #0a0a14 0%, #12122a 50%, #0f0f1e 100%)"
          : "linear-gradient(135deg, #eef0f5 0%, #dfe3ec 50%, #e8eaf0 100%)",
        fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
        transition: "background 0.4s ease",
        padding: "24px 16px",
      }}
    >
      {/* ──────────── Glass Navbar ──────────── */}
      <nav
        ref={navRef}
        style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "0 24px", height: 68,
          display: "flex", alignItems: "center",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10.3px)",
          WebkitBackdropFilter: "blur(10.3px)",
          borderRadius: 16,
          border: `1px solid ${theme.border}`,
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          position: "relative", zIndex: 100,
          transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginRight: "auto", minWidth: 80 }}>
          {/* Always visible */}
          <img
            src={LogoIcon}
            alt="Logo"
            style={{
              width: 40,
              height: 40,
              objectFit: "contain"
            }}
          />
          {/* Hidden on mobile */}
          <span className="logo-text" style={{
            fontWeight: 900, fontSize: 22, letterSpacing: "-1px",
            color: theme.logoBg,
            fontFamily: "'Arial Black', 'Helvetica Neue', sans-serif",
            userSelect: "none",
          }}>
            OMAJISTO
          </span>
        </div>

        {/* ── Desktop Nav Links ── */}
        <ul className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 4, listStyle: "none", margin: 0, padding: 0 }}>
          {navItems.map((item, i) => (
            <li key={item.label} style={{ position: "relative" }}
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(i)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button style={{
                background: activeDropdown === i ? theme.dropHover : "transparent",
                border: "none", color: theme.text,
                fontSize: 13.5, fontWeight: 500,
                padding: "8px 14px", borderRadius: 10,
                cursor: "pointer", display: "flex", alignItems: "center",
                whiteSpace: "nowrap", transition: "background 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
                onMouseLeave={(e) => (e.currentTarget.style.background = activeDropdown === i ? theme.dropHover : "transparent")}
              >
                {item.label}
              </button>

              {item.hasDropdown && activeDropdown === i && (
                <div style={{
                  position: "absolute", top: "calc(100% + 10px)",
                  left: "50%", transform: "translateX(-50%)",
                  background: theme.dropBg,
                  backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
                  border: `1px solid ${theme.dropBorder}`,
                  borderRadius: 14, padding: "6px",
                  boxShadow: dark ? "0 12px 40px rgba(0,0,0,0.4)" : "0 12px 40px rgba(0,0,0,0.1)",
                  minWidth: 170,
                  animation: "dropIn 0.18s cubic-bezier(.4,0,.2,1)", zIndex: 200,
                }}>
                  {dropdownItems.map((d) => (
                    <button key={d} style={{
                      display: "block", width: "100%", textAlign: "left",
                      background: "transparent", border: "none",
                      color: theme.text, fontSize: 13,
                      padding: "9px 14px", borderRadius: 8,
                      cursor: "pointer", transition: "background 0.15s",
                    }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >{d}</button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* ── Desktop Actions ── */}
        <div className="desktop-actions" style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 24 }}>
          {/* Profile */}
          <Link to="/Profile">
            <button style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "7px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")} title="Profile">
              <ProfileIcon dark={dark} />
            </button>
          </Link>
          {/* Wishlist */}
          <Link to="/wishlist">
            <button
              style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "7px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s", }}
              onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              title="Wishlist">
              <Heart size={20} color={dark ? "#fff" : "#1a1a2e"} strokeWidth={2} />
            </button>
          </Link>
          {/* MyCart */}
          <Link to="/MyCart">
            <button style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "7px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s", position: "relative" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")} title="Cart">
            <ShoppingCart size={20} color={dark ? "#fff" : "#1a1a2e"} strokeWidth={2} />
              {/*< span style={{
                position: "absolute", top: 3, right: 3, width: 8, height: 8, borderRadius: "50%", background: "#ef4444", border: `2px solid ${dark ? "rgba(10,10,20,0.55)" : "rgba(240,242,248,0.55)"}`,
              }} />*/}
            </button>
          </Link>
          <button onClick={() => setDark(!dark)}
            style={{ background: theme.toggleBg, border: "none", cursor: "pointer", borderRadius: 10, padding: "7px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}
            title={dark ? "Switch to Light" : "Switch to Dark"}>
            {dark ? <Sun size={20} color="#fff" strokeWidth={2} /> : <Moon size={20} color="#1a1a2e" strokeWidth={2} />}
          </button>
          <Link to="/Signup">

          <button style={{
            background: theme.signupBg, color: theme.signupText,
            border: "none", borderRadius: 10,
            padding: "9px 20px", fontSize: 13.5, fontWeight: 600,
            cursor: "pointer", transition: "opacity 0.2s, transform 0.15s", marginLeft: 4, whiteSpace: "nowrap",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = 0.85; e.currentTarget.style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = 1; e.currentTarget.style.transform = "scale(1)"; }}>
            Sign Up
          </button>
          </Link>
        </div>

        {/* ── Mobile: hamburger only ── */}
        <div className="mobile-actions" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "transparent", border: "none", cursor: "pointer", borderRadius: 10, padding: "7px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {mobileOpen ? <CloseIcon dark={dark} /> : <HamburgerIcon dark={dark} />}
          </button>
        </div>
      </nav>

      {/* ──────────── Mobile Drawer ──────────── */}
      {mobileOpen && (
        <div style={{
          maxWidth: 1280, margin: "12px auto 0",
          background: theme.dropBg,
          backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
          border: `1px solid ${theme.dropBorder}`,
          borderRadius: 18, padding: "12px 8px",
          boxShadow: dark ? "0 12px 40px rgba(0,0,0,0.4)" : "0 12px 40px rgba(0,0,0,0.1)",
          animation: "dropIn 0.22s cubic-bezier(.4,0,.2,1)",
        }}>
          {/* Nav links */}
          {navItems.map((item) => (
            <button key={item.label} style={{
              display: "flex", alignItems: "center", width: "100%",
              background: "transparent", border: "none",
              color: theme.text, fontSize: 15, fontWeight: 500,
              padding: "12px 16px", borderRadius: 10,
              cursor: "pointer", transition: "background 0.15s", textAlign: "left",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = theme.dropHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {item.label}
            </button>
          ))}

          <hr style={{ border: "none", borderTop: `1px solid ${theme.dropBorder}`, margin: "8px 12px" }} />

          {/* Bottom row: Profile · Cart · Toggle · Sign Up */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 12px 4px" }}>
            <div style={{ display: "flex", gap: 4 }}>
              <Link to="/Profile">
                <button style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "9px", display: "flex" }} title="Profile">
                  <ProfileIcon dark={dark} />
                </button>
              </Link>
              <Link to="/wishlist">
                <button style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "9px", display: "flex", alignItems: "center", justifyContent: "center" }} title="Wishlist">
                  <Heart
                    size={20}
                    color={dark ? "#fff" : "#1a1a2e"}
                    strokeWidth={2}
                  />
                </button>
              </Link>
              <Link to="/MyCart">
                <button style={{ background: "none", border: "none", cursor: "pointer", borderRadius: 10, padding: "9px", display: "flex", position: "relative" }} title="Cart">
                  <ShoppingCart
                    size={20}
                    color={dark ? "#fff" : "#1a1a2e"}
                    strokeWidth={2} />

                </button>
              </Link>
              <button onClick={() => setDark(!dark)}
                style={{ background: theme.toggleBg, border: "none", cursor: "pointer", borderRadius: 10, padding: "9px", display: "flex", alignItems: "center", justifyContent: "center" }}
                title={dark ? "Switch to Light" : "Switch to Dark"}>
                {dark ? <Sun /> : <Moon />}
              </button>
            </div>
            <Link to="/Signup">
              <button style={{
                background: theme.signupBg, color: theme.signupText,
                border: "none", borderRadius: 10,
                padding: "10px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer",
              }} >Sign Up</button >
            </Link>
          </div>
        </div>
      )}

      {/* ──────────── Styles ──────────── */}
      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }

        /* Desktop defaults */
        .desktop-nav,
        .desktop-actions { display: flex !important; }
        .mobile-actions  { display: none !important; }
        .logo-text       { display: inline !important; }

        /* Mobile breakpoint */
        @media (max-width: 900px) {
          .desktop-nav     { display: none !important; }
          .desktop-actions { display: none !important; }
          .mobile-actions  { display: flex !important; }
          .logo-text       { display: none !important; }
        }
      `}</style>
    </div>
  );
}
