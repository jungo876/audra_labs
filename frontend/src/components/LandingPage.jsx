import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Activity, BrainCircuit, Globe, Lock, ArrowRight, ScanSearch, Menu, Sun, Moon, Zap, User, Gift, Trees, LogOut, FileEdit, BookOpen, Settings, ShieldAlert, Cpu, Network, Database, Terminal, Radar } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import './LandingPage.css';

export default function LandingPage({ toolComponent, history = [], loadHistoryItem, setHistory, formatHistoryDate }) {
  const [isManualOpen, setIsManualOpen] = React.useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = React.useState(false);
  const [isFullWidth, setIsFullWidth] = React.useState(true);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [taglineIdx, setTaglineIdx] = React.useState(0);
  const taglines = [
    "We catch fakes. You stay private.",
    "Fakes don't hide from us.",
    "The lie is in the pixels. We find it.",
    "Built to expose what AI tries to hide.",
    "No fake gets past us. No data leaves you."
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIdx(prev => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  const [theme, setTheme] = React.useState('light');
  const [userProfile, setUserProfile] = React.useState(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [weatherConfig, setWeatherConfig] = React.useState({ sun: true, rain: true, snow: true, festive: true });
  const userMenuRef = React.useRef(null);
  
  const auth = JSON.parse(localStorage.getItem('audra_auth') || '{}');
  const [userDisplayName, setUserDisplayName] = React.useState(localStorage.getItem('audra_user_name') || auth.user?.name || 'OPERATIVE_01');
  // Check if actually authenticated or just in offline preview
  const isActuallyOnline = !!auth.user;
  const userDisplayEmail = isActuallyOnline ? auth.user?.email : 'OFFLINE_PREVIEW';

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setUserDisplayName(newName);
    localStorage.setItem('audra_user_name', newName);
  };

  // Outside click listener for menu
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen]);

  // Initialize theme and profile from storage
  React.useEffect(() => {
    const savedTheme = localStorage.getItem('audra_theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const savedProfile = localStorage.getItem('audra_user_profile');
    if (savedProfile) setUserProfile(savedProfile);
  }, []);

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setUserProfile(base64);
        localStorage.setItem('audra_user_profile', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleTheme = () => {
    // Play tactical click sound
    try {
      const audio = new Audio('https://www.soundjay.com/communication/sounds/mechanical-clic-1.mp3');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    } catch (e) {}

    const themes = ['light', 'dark', 'solar'];
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(nextTheme);
    localStorage.setItem('audra_theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };
  const globalHubs = [
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop', // NYC
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop', // London
    'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop', // Tokyo
    'https://images.unsplash.com/photo-1467226632440-65f0b49574f9?q=80&w=800&auto=format&fit=crop', // Singapore
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop'  // Chicago
  ];
  const [scaleIdx, setScaleIdx] = React.useState(0);
  const dashCount = 20;

  React.useEffect(() => {
    const interval = setInterval(() => {
      setScaleIdx(prev => (prev + 1) % globalHubs.length);
    }, 12000); // Rotate every 12s
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('audra_auth');
    window.location.reload();
  };

  React.useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollY / height;
      const idx = Math.min(dashCount - 1, Math.floor(progress * dashCount));
      setActiveIdx(idx);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const searchRef = React.useRef(null);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="landing-container">
      {/* Dynamic Weather Overlays */}
      <div className="weather-overlay-system">
        {theme === 'dark' && weatherConfig.snow && (
          <div className="snow-container">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i} className="snowflake"></div>
            ))}
            {weatherConfig.festive && <div className="festive-ornament left"><Trees size={60} color="#00ff88" opacity={0.3} /></div>}
            {weatherConfig.festive && <div className="festive-ornament right"><Gift size={60} color="#00ff88" opacity={0.3} /></div>}
          </div>
        )}
        {theme === 'solar' && weatherConfig.rain && (
          <div className="rain-container">
            {Array.from({ length: 80 }).map((_, i) => (
              <div key={i} className="raindrop"></div>
            ))}
            {weatherConfig.festive && <div className="festive-ornament left"><Gift size={60} color="#cb4b16" opacity={0.3} /></div>}
          </div>
        )}
        {theme === 'light' && weatherConfig.sun && (
          <div className="sun-container">
             <div className="sun-glow"></div>
             <div className="sun-rays"></div>
             {weatherConfig.festive && <div className="festive-ornament right"><Trees size={60} color="#000" opacity={0.1} /></div>}
          </div>
        )}
      </div>

      {/* Top Navigation */}
      {/* Top Navigation */}
      <div className="landing-top-nav">
        <div className="nav-left">
          {/* Logo Removed as per user request */}
        </div>

        <div className="nav-right">
          <div className="search-container">
            <ScanSearch size={16} className="search-icon" />
            <input 
              ref={searchRef}
              type="text" 
              placeholder="Search Archives... (⌘K)" 
              className="tactical-search"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  document.getElementById('section-08').scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />
          </div>
          <button className="menu-btn" onClick={toggleTheme} title={`Current Theme: ${theme}`}>
            {theme === 'light' && <Sun size={18} />}
            {theme === 'dark' && <Moon size={18} />}
            {theme === 'solar' && <Zap size={18} />}
            <span className="menu-label" style={{ textTransform: 'uppercase' }}>{theme}</span>
          </button>
          <div className="user-profile-tactical-container" 
            ref={userMenuRef}
            style={{ position: 'relative', marginLeft: '0.5rem' }}
          >
            <div className="user-icon-tactical" 
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              style={{ 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                background: userProfile ? 'transparent' : 'var(--color-primary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-bg)',
                border: userProfile ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: userProfile ? '0 0 15px rgba(var(--color-primary-rgb), 0.3)' : 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(var(--color-primary-rgb), 0.5)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                e.currentTarget.style.boxShadow = userProfile ? '0 0 15px rgba(var(--color-primary-rgb), 0.3)' : 'none';
              }}
            >
              {userProfile ? (
                <img src={userProfile} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <User size={20} />
              )}
            </div>

            <AnimatePresence>
              {isUserMenuOpen && <motion.div 
                    className="user-tactical-dropdown"
                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.98 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '0.75rem',
                      width: '260px',
                      maxWidth: '90vw',
                      background: 'rgba(34, 34, 36, 0.75)', 
                      backdropFilter: 'blur(40px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '16px',
                      padding: '1.25rem',
                      zIndex: 99999,
                      boxShadow: '0 40px 100px rgba(0,0,0,0.3)',
                      transformOrigin: 'top right'
                    }}
                  >
                    <div className="operative-identity-section" style={{ padding: '0 0.25rem 0.75rem 0.25rem', borderBottom: '1px solid rgba(var(--color-text-rgb), 0.1)', marginBottom: '0.75rem' }}>
                      <input 
                        type="text" 
                        value={userDisplayName} 
                        onChange={handleNameChange}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.target.blur(); // Triggers save and visual commit
                          }
                        }}
                        style={{ 
                          fontSize: '1.1rem', 
                          fontWeight: '900', 
                          color: '#ffffff', 
                          fontFamily: 'Share Tech Mono', 
                          background: 'rgba(255, 255, 255, 0.05)', 
                          border: 'none', 
                          borderBottom: '2px dashed rgba(255, 255, 255, 0.3)',
                          width: '100%',
                          outline: 'none',
                          marginBottom: '0.2rem',
                          padding: '0.3rem 0.4rem',
                          borderRadius: '4px'
                        }}
                        title="Press Enter to Save Tactical Callsign"
                      />
                      <div style={{ 
                        fontSize: '0.7rem', 
                        color: '#00c853', 
                        fontFamily: 'Inter, sans-serif', 
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        marginTop: '0.2rem',
                        fontWeight: '600'
                      }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00c853' }}></div>
                        User Online
                      </div>
                    </div>

                    <div className="dropdown-label" style={{ fontSize: '0.8rem', color: '#ffffff', padding: '0 0.25rem 0.75rem 0.25rem', fontFamily: 'Share Tech Mono', letterSpacing: '0.1em', fontWeight: '900', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '0.75rem' }}>MISSION_CONTROL</div>
                    
                    <div className="weather-toggles" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', marginBottom: '1rem' }}>
                      {[
                        { id: 'sun', label: 'SUNLIGHT' },
                        { id: 'rain', label: 'RAIN_FX' },
                        { id: 'snow', label: 'SNOWFALL' }
                      ].map(mode => (
                        <button 
                          key={mode.id}
                          onClick={() => setWeatherConfig(prev => ({ ...prev, [mode.id]: !prev[mode.id] }))}
                          style={{ 
                            fontSize: '0.65rem', 
                            padding: '0.6rem 0.4rem', 
                            background: weatherConfig[mode.id] ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)', 
                            border: weatherConfig[mode.id] ? '1px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.1)',
                            color: weatherConfig[mode.id] ? 'var(--color-bg)' : '#ffffff', 
                            borderRadius: '6px', 
                            cursor: 'pointer', 
                            fontFamily: 'Inter, sans-serif', 
                            fontWeight: '800',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.2rem',
                            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                          }}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                      
                      {/* Hacker Mode Switch */}
                      <div 
                        onClick={() => {
                          const newTheme = theme === 'hacker' ? 'dark' : 'hacker';
                          setTheme(newTheme);
                          document.documentElement.setAttribute('data-theme', newTheme);
                          localStorage.setItem('audra_theme', newTheme);
                        }}
                        style={{ 
                          gridColumn: 'span 2',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.6rem 0.8rem', 
                          background: theme === 'hacker' ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255,255,255,0.03)', 
                          borderRadius: '12px', 
                          cursor: 'pointer', 
                          transition: 'all 0.3s ease',
                          marginTop: '0.4rem',
                          border: theme === 'hacker' ? '1px solid #00ff88' : '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        <span style={{ fontSize: '0.75rem', color: theme === 'hacker' ? '#00ff88' : '#ffffff', fontWeight: '800', fontFamily: 'Share Tech Mono', letterSpacing: '0.05em' }}>
                          HACKER_MODE
                        </span>
                        
                        <div style={{ 
                          width: '36px', 
                          height: '20px', 
                          background: theme === 'hacker' ? '#00ff88' : 'rgba(255,255,255,0.1)', 
                          borderRadius: '20px', 
                          position: 'relative',
                          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                          padding: '3px'
                        }}>
                          <div style={{ 
                            width: '14px', 
                            height: '14px', 
                            background: '#ffffff', 
                            borderRadius: '50%', 
                            position: 'absolute',
                            left: theme === 'hacker' ? '19px' : '3px',
                            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                          }} />
                        </div>
                      </div>

                      <div 
                        onClick={() => setIsFullWidth(!isFullWidth)}
                        style={{ 
                          gridColumn: 'span 2',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.6rem 0.8rem', 
                          background: 'rgba(255,255,255,0.03)', 
                          borderRadius: '12px', 
                          cursor: 'pointer', 
                          transition: 'all 0.3s ease',
                          marginTop: '0.4rem',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        <span style={{ fontSize: '0.75rem', color: isFullWidth ? 'var(--color-primary)' : '#ffffff', fontWeight: '800', fontFamily: 'Share Tech Mono', letterSpacing: '0.05em' }}>
                          VIEWPORT: {isFullWidth ? 'FULL' : 'NORM'}
                        </span>
                        
                        <div style={{ 
                          width: '36px', 
                          height: '20px', 
                          background: isFullWidth ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)', 
                          borderRadius: '20px', 
                          position: 'relative',
                          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                          padding: '3px'
                        }}>
                          <div style={{ 
                            width: '14px', 
                            height: '14px', 
                            background: '#ffffff', 
                            borderRadius: '50%', 
                            position: 'absolute',
                            left: isFullWidth ? '19px' : '3px',
                            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                          }} />
                        </div>
                      </div>
                    
                    
                    <div style={{ height: '1px', background: 'rgba(var(--color-text-rgb), 0.1)', margin: '0.75rem 0' }}></div>
                    
                    <button 
                      className="dropdown-item-tactical logout" 
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        setIsLogoutConfirmOpen(true);
                      }}
                      style={{ 
                        justifyContent: 'center', 
                        marginTop: '0.5rem', 
                        marginBottom: '0.25rem',
                        padding: '0.6rem 0.8rem',
                        background: 'transparent', 
                        border: '1px solid #ff3b30', 
                        fontSize: '0.75rem',
                        fontWeight: '900', 
                        color: '#ff3b30',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        borderRadius: '8px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 59, 48, 0.15)';
                        e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 59, 48, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <LogOut size={14} style={{ marginRight: '0.3rem' }}/> SIGN OUT 
                    </button>
                  </motion.div>}
            </AnimatePresence>
          </div>
        </div>
      </div>


      {/* 01: The Reveal */}
      <SectionWrapper className={`section-centered hero-section ${isFullWidth ? 'full-width' : ''}`} id="section-01">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <ScanSearch size={80} className="hero-icon" />
          <h1 className="text-hero" style={{ display: 'flex', justifyContent: 'center', gap: '0.1em' }}>
            {"Audra Labs".split("").map((char, i) => (
              <span 
                key={i} 
                className="hover-char"
                style={{ 
                  transition: 'color 0.3s ease, text-shadow 0.3s ease',
                  cursor: 'default',
                  display: char === " " ? "inline" : "inline-block",
                  minWidth: char === " " ? "0.3em" : "auto"
                }}
              >
                {char}
              </span>
            ))}
          </h1>
          <div className="audra-bookmark rainbow-text">Forensic Intelligence Platform</div>
          <motion.p 
            key={taglineIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-subtitle mt-1"
            style={{ fontWeight: '400', color: 'var(--color-text-muted)', fontSize: '1.4rem', marginBottom: '0.5rem' }}
          >
            {taglines[taglineIdx]}
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* 08: Interactive Lab (The App) */}
      <SectionWrapper className={`lab-section ${isFullWidth ? 'full-width' : ''}`} id="section-08">
        <div className="lab-header section-centered" style={{ marginBottom: '1.5rem' }}>
          <h2 className="text-title" style={{ fontSize: '1.8rem' }}>Interactive Lab</h2>
          <p className="text-body-large" style={{ fontSize: '1rem' }}>Test the intelligence engine live.</p>
        </div>
        <div className="lab-container">
          {toolComponent}
        </div>
      </SectionWrapper>

      {/* Footer Overlay (Tactical Links) */}
      <div className="tactical-footer-links" style={{ 
        padding: '2rem 3rem', 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '2rem',
        fontSize: '0.8rem',
        fontFamily: 'Share Tech Mono, monospace',
        color: 'var(--color-text-muted)',
        borderTop: '1px solid var(--color-border)',
        background: 'var(--color-bg)'
      }}>
        <a href="#" style={{ color: 'inherit' }}>PRIVACY_PROTOCOL.PDF</a>
        <a href="#" style={{ color: 'inherit' }}>TERMS_OF_SERVICE.MD</a>
        <a href="#" style={{ color: 'inherit' }}>COMPLIANCE_v1.0.7</a>
      </div>

      {/* Sign Out Confirmation Modal */}
      <AnimatePresence>
        {isLogoutConfirmOpen && (
          <div style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            zIndex: 99999, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            backdropFilter: 'blur(30px) saturate(150%)', 
            WebkitBackdropFilter: 'blur(30px) saturate(150%)',
            background: 'rgba(0,0,0,0.6)' 
          }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              style={{ 
                width: '100%',
                maxWidth: '500px', 
                padding: '3.5rem', 
                textAlign: 'center',
                background: 'rgba(var(--color-text-rgb), 0.05)',
                backdropFilter: 'blur(60px)',
                WebkitBackdropFilter: 'blur(60px)',
                borderRadius: '32px',
                border: '1px solid rgba(var(--color-primary-rgb), 0.2)',
                boxShadow: '0 60px 120px rgba(0,0,0,0.9)',
                margin: '2rem'
              }}
            >
              <LogOut size={64} color="var(--color-primary)" style={{ marginBottom: '2.5rem' }} />
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginBottom: '3rem', lineHeight: '1.8', fontFamily: 'Inter, sans-serif' }}>
                Are you sure you want to sign out?
              </p>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <button 
                  onClick={() => setIsLogoutConfirmOpen(false)}
                  style={{ flex: 1, padding: '1.25rem', background: 'transparent', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', fontFamily: 'Share Tech Mono', fontWeight: '500' }}
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleSignOut}
                  style={{ 
                    flex: 1.5, 
                    padding: '1.25rem', 
                    background: 'var(--color-primary)', 
                    border: 'none', 
                    color: 'var(--color-bg)',
                    borderRadius: '14px', 
                    cursor: 'pointer', 
                    fontFamily: 'Share Tech Mono', 
                    fontWeight: '900'
                  }}
                >
                  CONFIRM
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer style={{ padding: '4rem 2rem', borderTop: '1px solid rgba(var(--color-text-rgb), 0.1)', textAlign: 'center', background: 'var(--color-bg)' }}>
        <ScanSearch size={32} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
        <div style={{ fontFamily: 'Share Tech Mono', letterSpacing: '0.2em', fontWeight: '900', color: 'var(--color-text)', marginBottom: '1rem' }}>AUDRA_LABS // v2.0.4</div>
        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: '600px', margin: '0 auto' }}>
          Developed for the Global Information Integrity Hackathon. Built on PyTorch XceptionNet backbones.
        </div>
      </footer>
    </div>
  );
}
