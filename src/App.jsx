import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN SYSTEM — NetOne Care
// Dark industrial-tech aesthetic: deep navy/slate base,
// electric amber accent, sharp geometric details
// Font: Barlow Condensed (display) + DM Sans (body)
// ============================================================

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0a0f1e;
    --navy-mid: #0e1628;
    --navy-light: #141d35;
    --navy-border: #1e2d4f;
    --slate: #1c2b4a;
    --slate-light: #263656;
    --amber: #f59e0b;
    --amber-bright: #fbbf24;
    --amber-dim: #92400e;
    --teal: #0ea5e9;
    --teal-dim: #0c4a6e;
    --green: #10b981;
    --green-dim: #064e3b;
    --red: #ef4444;
    --red-dim: #7f1d1d;
    --orange: #f97316;
    --purple: #8b5cf6;
    --text-primary: #f0f4ff;
    --text-secondary: #8899bb;
    --text-muted: #4a5a7a;
    --radius: 8px;
    --radius-lg: 14px;
    --shadow: 0 4px 24px rgba(0,0,0,0.4);
    --shadow-amber: 0 0 20px rgba(245,158,11,0.15);
  }

  html, body, #root { height: 100%; font-family: 'DM Sans', sans-serif; background: var(--navy); color: var(--text-primary); }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--navy-mid); }
  ::-webkit-scrollbar-thumb { background: var(--slate-light); border-radius: 3px; }

  .display-font { font-family: 'Barlow Condensed', sans-serif; }

  /* Animations */
  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes glow { 0%,100% { box-shadow: 0 0 10px rgba(245,158,11,0.3); } 50% { box-shadow: 0 0 25px rgba(245,158,11,0.6); } }
  @keyframes slideIn { from { transform:translateX(-100%); } to { transform:translateX(0); } }
  @keyframes countUp { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
  @keyframes scanline { 0% { transform:translateY(-100%); } 100% { transform:translateY(100vh); } }

  .animate-fadeUp { animation: fadeUp 0.5s ease forwards; }
  .animate-fadeIn { animation: fadeIn 0.4s ease forwards; }
  .animate-glow { animation: glow 2s ease-in-out infinite; }
  .animate-spin { animation: spin 1s linear infinite; }
  .animate-pulse { animation: pulse 2s ease-in-out infinite; }

  /* Stagger delays */
  .delay-1 { animation-delay: 0.1s; opacity:0; }
  .delay-2 { animation-delay: 0.2s; opacity:0; }
  .delay-3 { animation-delay: 0.3s; opacity:0; }
  .delay-4 { animation-delay: 0.4s; opacity:0; }
  .delay-5 { animation-delay: 0.5s; opacity:0; }

  /* Layout */
  .app-shell { display:flex; height:100vh; overflow:hidden; }
  .sidebar { width:240px; min-width:240px; background:var(--navy-mid); border-right:1px solid var(--navy-border); display:flex; flex-direction:column; overflow-y:auto; }
  .main-area { flex:1; display:flex; flex-direction:column; overflow:hidden; }
  .topbar { height:60px; min-height:60px; background:var(--navy-mid); border-bottom:1px solid var(--navy-border); display:flex; align-items:center; padding:0 24px; gap:16px; }
  .content-area { flex:1; overflow-y:auto; padding:28px; }

  /* Sidebar */
  .sidebar-logo { padding:20px 20px 16px; border-bottom:1px solid var(--navy-border); }
  .logo-mark { display:flex; align-items:center; gap:10px; }
  .logo-icon { width:36px; height:36px; background:var(--amber); border-radius:8px; display:flex; align-items:center; justify-content:center; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:18px; color:var(--navy); }
  .logo-text { font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:20px; line-height:1; }
  .logo-sub { font-size:10px; color:var(--text-secondary); letter-spacing:0.1em; text-transform:uppercase; margin-top:2px; }

  .sidebar-section { padding:20px 12px 8px; }
  .sidebar-label { font-size:10px; color:var(--text-muted); letter-spacing:0.12em; text-transform:uppercase; padding:0 8px; margin-bottom:6px; font-weight:600; }
  .nav-item { display:flex; align-items:center; gap:10px; padding:9px 12px; border-radius:var(--radius); cursor:pointer; transition:all 0.2s; font-size:14px; color:var(--text-secondary); font-weight:500; margin-bottom:2px; }
  .nav-item:hover { background:var(--navy-light); color:var(--text-primary); }
  .nav-item.active { background:rgba(245,158,11,0.12); color:var(--amber); border-left:2px solid var(--amber); padding-left:10px; }
  .nav-item .nav-icon { width:18px; height:18px; opacity:0.8; flex-shrink:0; }
  .nav-badge { margin-left:auto; background:var(--amber); color:var(--navy); font-size:10px; font-weight:700; padding:1px 6px; border-radius:10px; }

  .sidebar-bottom { margin-top:auto; padding:16px 12px; border-top:1px solid var(--navy-border); }
  .user-pill { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:var(--radius); background:var(--navy-light); cursor:pointer; }
  .user-avatar { width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; }
  .user-info { flex:1; min-width:0; }
  .user-name { font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .user-role { font-size:11px; color:var(--text-secondary); }

  /* Role badge colors */
  .role-client { background:rgba(14,165,233,0.2); color:var(--teal); }
  .role-sales { background:rgba(139,92,246,0.2); color:var(--purple); }
  .role-engineer { background:rgba(16,185,129,0.2); color:var(--green); }
  .role-admin { background:rgba(245,158,11,0.2); color:var(--amber); }
  .role-superadmin { background:rgba(239,68,68,0.2); color:var(--red); }

  /* Topbar */
  .topbar-title { font-family:'Barlow Condensed',sans-serif; font-size:22px; font-weight:700; flex:1; letter-spacing:0.02em; }
  .topbar-actions { display:flex; align-items:center; gap:12px; }
  .icon-btn { width:36px; height:36px; border-radius:var(--radius); background:var(--navy-light); border:1px solid var(--navy-border); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.2s; color:var(--text-secondary); position:relative; }
  .icon-btn:hover { border-color:var(--amber); color:var(--amber); }
  .notif-dot { position:absolute; top:6px; right:6px; width:7px; height:7px; background:var(--amber); border-radius:50%; border:1px solid var(--navy-mid); }

  /* Cards */
  .card { background:var(--navy-mid); border:1px solid var(--navy-border); border-radius:var(--radius-lg); padding:20px; }
  .card-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
  .card-title { font-family:'Barlow Condensed',sans-serif; font-size:18px; font-weight:700; letter-spacing:0.03em; }

  /* KPI Cards */
  .kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:24px; }
  .kpi-card { background:var(--navy-mid); border:1px solid var(--navy-border); border-radius:var(--radius-lg); padding:20px; position:relative; overflow:hidden; cursor:default; transition:transform 0.2s, border-color 0.2s; }
  .kpi-card:hover { transform:translateY(-2px); border-color:var(--slate-light); }
  .kpi-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; border-radius:var(--radius-lg) var(--radius-lg) 0 0; }
  .kpi-amber::before { background:var(--amber); }
  .kpi-teal::before { background:var(--teal); }
  .kpi-green::before { background:var(--green); }
  .kpi-red::before { background:var(--red); }
  .kpi-purple::before { background:var(--purple); }
  .kpi-number { font-family:'Barlow Condensed',sans-serif; font-size:42px; font-weight:800; line-height:1; margin-bottom:6px; animation: countUp 0.5s ease forwards; }
  .kpi-label { font-size:13px; color:var(--text-secondary); font-weight:500; }
  .kpi-trend { font-size:11px; margin-top:8px; }
  .trend-up { color:var(--green); }
  .trend-down { color:var(--red); }

  /* Status badges */
  .badge { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:0.05em; text-transform:uppercase; white-space:nowrap; }
  .badge::before { content:''; width:6px; height:6px; border-radius:50%; flex-shrink:0; }
  .badge-pending { background:rgba(245,158,11,0.15); color:var(--amber); }
  .badge-pending::before { background:var(--amber); }
  .badge-inprogress { background:rgba(14,165,233,0.15); color:var(--teal); }
  .badge-inprogress::before { background:var(--teal); animation:pulse 1.5s infinite; }
  .badge-awaiting { background:rgba(139,92,246,0.15); color:var(--purple); }
  .badge-awaiting::before { background:var(--purple); }
  .badge-ready { background:rgba(16,185,129,0.15); color:var(--green); }
  .badge-ready::before { background:var(--green); }
  .badge-closed { background:rgba(74,90,122,0.3); color:var(--text-secondary); }
  .badge-closed::before { background:var(--text-muted); }
  .badge-warranty { background:rgba(16,185,129,0.15); color:var(--green); border:1px solid rgba(16,185,129,0.3); }
  .badge-expired { background:rgba(239,68,68,0.15); color:var(--red); border:1px solid rgba(239,68,68,0.3); }

  /* Tables */
  .data-table { width:100%; border-collapse:collapse; }
  .data-table th { font-size:11px; color:var(--text-muted); font-weight:600; letter-spacing:0.08em; text-transform:uppercase; padding:10px 14px; border-bottom:1px solid var(--navy-border); text-align:left; background:var(--navy); }
  .data-table td { padding:13px 14px; border-bottom:1px solid rgba(30,45,79,0.5); font-size:13px; color:var(--text-secondary); vertical-align:middle; }
  .data-table tr:hover td { background:rgba(20,29,53,0.6); color:var(--text-primary); }
  .data-table tr:last-child td { border-bottom:none; }
  .td-primary { color:var(--text-primary) !important; font-weight:500; }
  .td-mono { font-family:monospace; font-size:12px; color:var(--amber) !important; }

  /* Forms */
  .form-group { margin-bottom:16px; }
  .form-label { display:block; font-size:12px; color:var(--text-secondary); font-weight:600; letter-spacing:0.05em; text-transform:uppercase; margin-bottom:6px; }
  .form-input { width:100%; background:var(--navy-light); border:1px solid var(--navy-border); border-radius:var(--radius); padding:10px 14px; font-size:14px; color:var(--text-primary); font-family:'DM Sans',sans-serif; transition:border-color 0.2s; outline:none; }
  .form-input:focus { border-color:var(--amber); box-shadow:0 0 0 3px rgba(245,158,11,0.08); }
  .form-input::placeholder { color:var(--text-muted); }
  .form-select { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%238899bb' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:32px; cursor:pointer; }
  textarea.form-input { resize:vertical; min-height:90px; }
  .form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }

  /* Buttons */
  .btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:10px 20px; border-radius:var(--radius); font-size:13px; font-weight:600; cursor:pointer; border:none; transition:all 0.2s; font-family:'DM Sans',sans-serif; letter-spacing:0.02em; white-space:nowrap; }
  .btn-primary { background:var(--amber); color:var(--navy); }
  .btn-primary:hover { background:var(--amber-bright); transform:translateY(-1px); box-shadow:0 4px 15px rgba(245,158,11,0.3); }
  .btn-secondary { background:var(--navy-light); color:var(--text-primary); border:1px solid var(--navy-border); }
  .btn-secondary:hover { border-color:var(--amber); color:var(--amber); }
  .btn-ghost { background:transparent; color:var(--text-secondary); padding:8px 14px; }
  .btn-ghost:hover { color:var(--text-primary); background:var(--navy-light); }
  .btn-danger { background:rgba(239,68,68,0.15); color:var(--red); border:1px solid rgba(239,68,68,0.3); }
  .btn-danger:hover { background:var(--red); color:#fff; }
  .btn-success { background:rgba(16,185,129,0.15); color:var(--green); border:1px solid rgba(16,185,129,0.3); }
  .btn-success:hover { background:var(--green); color:#fff; }
  .btn-teal { background:rgba(14,165,233,0.15); color:var(--teal); border:1px solid rgba(14,165,233,0.3); }
  .btn-sm { padding:6px 14px; font-size:12px; }
  .btn-full { width:100%; }
  .btn-icon { padding:8px; }

  /* Auth pages */
  .auth-shell { min-height:100vh; display:flex; background:var(--navy); position:relative; overflow:hidden; }
  .auth-left { flex:1; display:flex; align-items:center; justify-content:center; padding:40px; position:relative; z-index:2; }
  .auth-right { width:420px; min-width:420px; background:var(--navy-mid); border-left:1px solid var(--navy-border); display:flex; flex-direction:column; justify-content:center; padding:48px 40px; }
  .auth-geo { position:absolute; pointer-events:none; }

  .otp-inputs { display:flex; gap:12px; justify-content:center; margin:24px 0; }
  .otp-box { width:52px; height:64px; background:var(--navy-light); border:2px solid var(--navy-border); border-radius:var(--radius); text-align:center; font-size:28px; font-family:'Barlow Condensed',sans-serif; font-weight:700; color:var(--text-primary); outline:none; transition:all 0.2s; }
  .otp-box:focus { border-color:var(--amber); box-shadow:0 0 0 3px rgba(245,158,11,0.12); }
  .otp-box.filled { border-color:var(--amber); color:var(--amber); }

  /* Landing page */
  .landing { min-height:100vh; background:var(--navy); }
  .landing-nav { display:flex; align-items:center; padding:20px 60px; border-bottom:1px solid var(--navy-border); background:rgba(10,15,30,0.9); backdrop-filter:blur(10px); position:sticky; top:0; z-index:100; }
  .landing-nav-links { display:flex; gap:32px; margin-left:48px; }
  .landing-nav-link { font-size:14px; color:var(--text-secondary); cursor:pointer; transition:color 0.2s; font-weight:500; }
  .landing-nav-link:hover { color:var(--text-primary); }
  .landing-nav-cta { margin-left:auto; display:flex; gap:12px; }

  .hero { padding:100px 60px 80px; max-width:1200px; margin:0 auto; display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
  .hero-tag { display:inline-flex; align-items:center; gap:8px; background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.3); border-radius:20px; padding:6px 14px; font-size:12px; color:var(--amber); font-weight:600; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:24px; }
  .hero-tag-dot { width:6px; height:6px; background:var(--amber); border-radius:50%; animation:pulse 1.5s infinite; }
  .hero-title { font-family:'Barlow Condensed',sans-serif; font-size:72px; font-weight:800; line-height:0.95; letter-spacing:-0.01em; margin-bottom:20px; }
  .hero-title span { color:var(--amber); }
  .hero-desc { font-size:16px; color:var(--text-secondary); line-height:1.7; margin-bottom:32px; max-width:440px; }
  .hero-ctas { display:flex; gap:12px; }
  .hero-stats { display:flex; gap:32px; margin-top:48px; }
  .hero-stat-num { font-family:'Barlow Condensed',sans-serif; font-size:36px; font-weight:800; color:var(--amber); }
  .hero-stat-label { font-size:12px; color:var(--text-muted); margin-top:2px; }

  .hero-visual { position:relative; }
  .hero-card-stack { position:relative; height:360px; }
  .hero-mock-card { position:absolute; background:var(--navy-mid); border:1px solid var(--navy-border); border-radius:var(--radius-lg); padding:20px; }

  .features { padding:80px 60px; background:var(--navy-mid); border-top:1px solid var(--navy-border); border-bottom:1px solid var(--navy-border); }
  .features-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; max-width:1200px; margin:40px auto 0; }
  .feature-card { background:var(--navy); border:1px solid var(--navy-border); border-radius:var(--radius-lg); padding:24px; transition:all 0.25s; }
  .feature-card:hover { border-color:var(--amber); transform:translateY(-3px); box-shadow:var(--shadow-amber); }
  .feature-icon { width:44px; height:44px; border-radius:var(--radius); display:flex; align-items:center; justify-content:center; font-size:22px; margin-bottom:16px; }

  .section-title { font-family:'Barlow Condensed',sans-serif; font-size:48px; font-weight:800; text-align:center; letter-spacing:0.02em; }
  .section-sub { font-size:15px; color:var(--text-secondary); text-align:center; margin-top:8px; }

  /* Chat AI */
  .chat-area { display:flex; flex-direction:column; height:340px; }
  .chat-messages { flex:1; overflow-y:auto; display:flex; flex-direction:column; gap:10px; padding-bottom:8px; }
  .chat-bubble { max-width:80%; padding:10px 14px; border-radius:12px; font-size:13px; line-height:1.5; }
  .chat-bubble.user { background:rgba(245,158,11,0.15); border:1px solid rgba(245,158,11,0.25); color:var(--text-primary); align-self:flex-end; border-bottom-right-radius:4px; }
  .chat-bubble.ai { background:var(--navy-light); border:1px solid var(--navy-border); color:var(--text-secondary); align-self:flex-start; border-bottom-left-radius:4px; }
  .chat-bubble.ai strong { color:var(--teal); }
  .chat-input-row { display:flex; gap:8px; margin-top:10px; }

  /* Timeline */
  .timeline { display:flex; flex-direction:column; gap:0; }
  .timeline-item { display:flex; gap:14px; padding-bottom:20px; position:relative; }
  .timeline-item:not(:last-child)::after { content:''; position:absolute; left:15px; top:32px; bottom:0; width:1px; background:var(--navy-border); }
  .timeline-dot { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; flex-shrink:0; z-index:1; }
  .timeline-dot-amber { background:rgba(245,158,11,0.2); border:2px solid var(--amber); }
  .timeline-dot-teal { background:rgba(14,165,233,0.2); border:2px solid var(--teal); }
  .timeline-dot-green { background:rgba(16,185,129,0.2); border:2px solid var(--green); }
  .timeline-dot-purple { background:rgba(139,92,246,0.2); border:2px solid var(--purple); }
  .timeline-content { flex:1; }
  .timeline-title { font-size:13px; font-weight:600; color:var(--text-primary); margin-bottom:3px; }
  .timeline-meta { font-size:11px; color:var(--text-muted); }
  .timeline-body { font-size:13px; color:var(--text-secondary); margin-top:6px; background:var(--navy-light); border:1px solid var(--navy-border); border-radius:var(--radius); padding:10px 12px; line-height:1.5; }

  /* Misc */
  .divider { height:1px; background:var(--navy-border); margin:20px 0; }
  .section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
  .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
  .grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px; }
  .flex { display:flex; }
  .flex-col { display:flex; flex-direction:column; }
  .items-center { align-items:center; }
  .justify-between { justify-content:space-between; }
  .gap-2 { gap:8px; }
  .gap-3 { gap:12px; }
  .gap-4 { gap:16px; }
  .mb-1 { margin-bottom:4px; }
  .mb-2 { margin-bottom:8px; }
  .mb-3 { margin-bottom:12px; }
  .mb-4 { margin-bottom:16px; }
  .mb-6 { margin-bottom:24px; }
  .mt-2 { margin-top:8px; }
  .mt-3 { margin-top:12px; }
  .text-sm { font-size:13px; }
  .text-xs { font-size:11px; }
  .text-muted { color:var(--text-secondary); }
  .text-amber { color:var(--amber); }
  .text-teal { color:var(--teal); }
  .text-green { color:var(--green); }
  .text-red { color:var(--red); }
  .font-bold { font-weight:700; }
  .w-full { width:100%; }
  .overflow-hidden { overflow:hidden; }
  .rounded { border-radius:var(--radius); }
  .border { border:1px solid var(--navy-border); }
  .bg-navy { background:var(--navy); }
  .p-3 { padding:12px; }
  .p-4 { padding:16px; }

  /* Announcement */
  .announcement-strip { background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.2); border-radius:var(--radius); padding:12px 16px; display:flex; align-items:center; gap:12px; margin-bottom:20px; }
  .announcement-tag { background:var(--amber); color:var(--navy); font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; text-transform:uppercase; letter-spacing:0.08em; flex-shrink:0; }

  /* Progress bar */
  .progress-bar { height:6px; background:var(--navy-light); border-radius:3px; overflow:hidden; }
  .progress-fill { height:100%; border-radius:3px; transition:width 0.5s ease; }

  /* Tab system */
  .tabs { display:flex; gap:4px; padding:4px; background:var(--navy-light); border-radius:var(--radius); margin-bottom:20px; }
  .tab { padding:8px 18px; border-radius:6px; font-size:13px; font-weight:600; cursor:pointer; transition:all 0.2s; color:var(--text-secondary); }
  .tab.active { background:var(--navy-mid); color:var(--amber); box-shadow:0 1px 4px rgba(0,0,0,0.3); }

  /* Star rating */
  .stars { display:flex; gap:4px; }
  .star { font-size:20px; cursor:pointer; transition:transform 0.15s; }
  .star:hover { transform:scale(1.2); }
  .star.filled { color:var(--amber); }
  .star.empty { color:var(--navy-border); }

  /* Notification panel */
  .notif-panel { position:absolute; top:50px; right:0; width:320px; background:var(--navy-mid); border:1px solid var(--navy-border); border-radius:var(--radius-lg); box-shadow:var(--shadow); z-index:200; animation:fadeUp 0.2s ease; }
  .notif-item { padding:12px 16px; border-bottom:1px solid var(--navy-border); cursor:pointer; transition:background 0.2s; }
  .notif-item:hover { background:var(--navy-light); }
  .notif-item.unread { border-left:3px solid var(--amber); }

  /* Ticket detail splits */
  .ticket-split { display:grid; grid-template-columns:1fr 340px; gap:20px; }

  /* Charts placeholder */
  .chart-placeholder { background:var(--navy); border-radius:var(--radius); padding:20px; height:180px; display:flex; align-items:flex-end; gap:8px; }
  .chart-bar { border-radius:4px 4px 0 0; transition:height 0.5s ease; cursor:pointer; }
  .chart-bar:hover { opacity:0.8; filter:brightness(1.15); }

  /* Device icon */
  .device-icon { width:40px; height:40px; border-radius:var(--radius); display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0; }

  /* Page fade */
  .page { animation:fadeIn 0.3s ease; }

  /* Geo background elements */
  .geo-circle { position:absolute; border-radius:50%; border:1px solid; pointer-events:none; }
  .geo-line { position:absolute; pointer-events:none; }

  /* Report preview */
  .excel-preview { background:var(--navy); border:1px solid var(--navy-border); border-radius:var(--radius); overflow:hidden; }
  .excel-tabs { display:flex; background:var(--navy-light); border-bottom:1px solid var(--navy-border); }
  .excel-tab { padding:8px 16px; font-size:12px; cursor:pointer; border-right:1px solid var(--navy-border); color:var(--text-secondary); }
  .excel-tab.active { background:var(--green-dim); color:var(--green); font-weight:600; }

  /* Scrollable table wrapper */
  .table-wrap { overflow-x:auto; border-radius:var(--radius-lg); border:1px solid var(--navy-border); }

  /* Empty state */
  .empty-state { text-align:center; padding:48px 24px; color:var(--text-muted); }
  .empty-state-icon { font-size:48px; margin-bottom:16px; opacity:0.4; }

  /* SLA indicator */
  .sla-ok { color:var(--green); }
  .sla-warn { color:var(--orange); }
  .sla-breach { color:var(--red); animation:pulse 1s infinite; }

  /* Tooltip-like info box */
  .info-box { background:rgba(14,165,233,0.08); border:1px solid rgba(14,165,233,0.2); border-radius:var(--radius); padding:10px 14px; font-size:13px; color:var(--teal); display:flex; align-items:flex-start; gap:8px; }

  /* Horizontal rule with label */
  .hr-label { display:flex; align-items:center; gap:12px; margin:20px 0; }
  .hr-label span { font-size:11px; color:var(--text-muted); white-space:nowrap; letter-spacing:0.08em; text-transform:uppercase; }
  .hr-label::before, .hr-label::after { content:''; flex:1; height:1px; background:var(--navy-border); }
`;

// ============================================================
// DATA — Mock data for all roles
// ============================================================

const MOCK_TICKETS = [
  { id:"NC-2024-0041", client:"Tinashe Moyo", device:"Neo Laptop 15 Pro", serial:"NL15-2023-88241", category:"Overheating", status:"inprogress", warranty:"active", engineer:"Brian Mutasa", created:"2024-12-01", updated:"2024-12-03", sla:18, desc:"Laptop gets extremely hot after 10 minutes of use, fans running at max speed constantly. Thermal throttling occurring." },
  { id:"NC-2024-0040", client:"Rudo Chikwanda", device:"Neo Tablet 10", serial:"NT10-2023-44192", category:"Screen Fault", status:"awaiting", warranty:"active", engineer:"Farai Ncube", created:"2024-11-28", updated:"2024-12-02", sla:6, desc:"Top third of screen has horizontal lines. Touchscreen still responsive but display broken." },
  { id:"NC-2024-0039", client:"Kudakwashe Dube", device:"Neo Phone S2", serial:"NPS2-2024-11003", category:"Battery Drain", status:"pending", warranty:"active", engineer:"—", created:"2024-12-03", updated:"2024-12-03", sla:2, desc:"Battery drains from 100% to 0% in under 3 hours even on standby mode." },
  { id:"NC-2024-0038", client:"Simbai Rusike", device:"Neo Laptop 13", serial:"NL13-2022-55671", category:"Wi-Fi Driver", status:"ready", warranty:"expired", engineer:"Brian Mutasa", created:"2024-11-20", updated:"2024-12-01", sla:0, desc:"Wi-Fi adapter not detected after Windows update. Device shows no network adapters." },
  { id:"NC-2024-0037", client:"Tatenda Mupfeka", device:"Neo Laptop 15 Pro", serial:"NL15-2023-77543", category:"Keyboard Fault", status:"closed", warranty:"active", engineer:"Farai Ncube", created:"2024-11-10", updated:"2024-11-25", sla:0, desc:"Several keys on keyboard not registering. F1-F4 row completely unresponsive.", rating:5 },
  { id:"NC-2024-0036", client:"Nomsa Banda", device:"Neo Tablet 8", serial:"NT8-2024-29001", category:"Charging Port", status:"closed", warranty:"active", engineer:"Brian Mutasa", created:"2024-11-05", updated:"2024-11-18", sla:0, desc:"Charging port loose, device only charges at certain angles.", rating:4 },
];

const MOCK_ASSETS = [
  { id:"NL15-2023-88241", type:"Laptop", model:"Neo Laptop 15 Pro", client:"Tinashe Moyo", purchased:"2023-06-15", expiry:"2025-06-15", status:"active" },
  { id:"NT10-2023-44192", type:"Tablet", model:"Neo Tablet 10", client:"Rudo Chikwanda", purchased:"2023-09-01", expiry:"2025-09-01", status:"active" },
  { id:"NPS2-2024-11003", type:"Phone", model:"Neo Phone S2", client:"Kudakwashe Dube", purchased:"2024-01-20", expiry:"2026-01-20", status:"active" },
  { id:"NL13-2022-55671", type:"Laptop", model:"Neo Laptop 13", client:"Simbai Rusike", purchased:"2022-03-10", expiry:"2024-03-10", status:"expired" },
  { id:"NL15-2023-77543", type:"Laptop", model:"Neo Laptop 15 Pro", client:"Tatenda Mupfeka", purchased:"2023-08-22", expiry:"2025-08-22", status:"active" },
];

const MOCK_USERS = [
  { id:1, name:"Tinashe Moyo", email:"tinashe@gmail.com", phone:"+263771234567", role:"client", status:"active", joined:"2024-06-15" },
  { id:2, name:"Rudo Chikwanda", email:"rudo@outlook.com", phone:"+263772345678", role:"client", status:"active", joined:"2024-09-01" },
  { id:3, name:"Brian Mutasa", email:"brian@netone.co.zw", phone:"+263773456789", role:"engineer", status:"active", joined:"2023-01-10" },
  { id:4, name:"Farai Ncube", email:"farai@netone.co.zw", phone:"+263774567890", role:"engineer", status:"active", joined:"2023-03-15" },
  { id:5, name:"Chipo Zvobgo", email:"chipo@netone.co.zw", phone:"+263775678901", role:"sales", status:"active", joined:"2023-02-20" },
  { id:6, name:"Admin User", email:"admin@netone.co.zw", phone:"+263776789012", role:"admin", status:"active", joined:"2022-12-01" },
];

const ANNOUNCEMENTS = [
  { id:1, tag:"Service Advisory", title:"Extended Support Hours — December 2024", body:"NetOne Care support hours extended to 8am–8pm Monday through Saturday throughout December.", date:"2024-12-01" },
  { id:2, tag:"Product Update", title:"Neo Laptop 15 Pro — Firmware v2.1.3 Released", body:"Critical thermal management update for Neo Laptop 15 Pro models manufactured before September 2023. All affected units should update immediately.", date:"2024-11-28" },
];

const GUIDES = [
  { id:1, device:"Laptop", category:"Overheating", title:"Laptop Overheating: 5-Step Checklist", steps:["Ensure vents are not blocked — place laptop on hard flat surface","Check Task Manager for CPU-heavy background processes","Clean fan vents with compressed air","Update BIOS and thermal drivers from NetOne support page","If issue persists after above steps, submit a support ticket"] },
  { id:2, device:"Laptop", category:"Wi-Fi Driver", title:"Fix Wi-Fi Not Detected on Windows 11", steps:["Press Win+X → Device Manager → Network Adapters","Right-click and choose 'Update Driver' → Search automatically","If no adapter shown: Action → Scan for hardware changes","Download NetOne Wi-Fi Driver Pack from support.netone.co.zw","Restart device after installation"] },
  { id:3, device:"Phone", category:"Battery Drain", title:"Improve Battery Life on Neo Phone", steps:["Settings → Battery → Enable Battery Saver","Turn off always-on display and reduce screen brightness","Disable background app refresh for unused apps","Check battery health: Settings → Battery → Battery Health","If below 80% health, contact NetOne for battery replacement"] },
];

const CHAT_RESPONSES = {
  "overheating": "**Overheating detected on Neo Laptop.** Here are immediate steps:\n\n1. Place laptop on a hard surface (not bed/couch)\n2. Open Task Manager — check for CPU spikes\n3. Press Fn+F6 to enable battery saver mode\n4. Clear dust from vents with compressed air\n\nDoes this help, or is the issue persisting?",
  "wifi": "**Wi-Fi not working?** Let's diagnose:\n\n1. Press Win+X → Network Troubleshooter\n2. Toggle Airplane mode off/on\n3. Device Manager → Network Adapters → Update Driver\n4. Run: `netsh winsock reset` in Admin CMD\n\nWhich step are you on?",
  "screen": "**Screen issue identified.** For display problems:\n\n1. Connect to external monitor — if OK, panel is faulty\n2. Update display drivers via Device Manager\n3. Check display cable connection (if recently dropped)\n4. Physical screen damage requires in-person repair\n\nIs the screen cracked or just showing incorrect colours?",
  "default": "**I'm here to help!** Tell me more about your issue:\n\n- What device model are you using?\n- When did this start?\n- Any error messages?\n\nI'll give you step-by-step guidance based on your specific situation.",
};

// ============================================================
// ICONS (inline SVG)
// ============================================================
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    dashboard: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
    ticket: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 000-4V7a2 2 0 012-2z"/></svg>,
    asset: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    user: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
    users: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5h.5"/><circle cx="17" cy="9" r="3"/><path d="M21 20c0-3-2.7-5-6-5h-.5"/></svg>,
    report: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>,
    bell: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>,
    search: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
    plus: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>,
    send: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>,
    check: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>,
    close: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>,
    logout: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
    download: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
    settings: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    book: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
    ai: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a4 4 0 014 4 4 4 0 01-4 4 4 4 0 01-4-4 4 4 0 014-4M12 14c-6 0-8 3-8 4v1h16v-1c0-1-2-4-8-4"/><circle cx="12" cy="8" r="1" fill={color}/></svg>,
    filter: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    refresh: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>,
    inbox: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>,
    mail: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    phone: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.7 12.9a19.79 19.79 0 01-3.07-8.67A2 2 0 012.61 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.09 6.09l.95-.95a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    warning: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    megaphone: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 000-4H5l-3 2 3 2h16zM7 15v5a1 1 0 001 1h2a1 1 0 001-1v-5"/></svg>,
    wrench: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
    laptop: <span>💻</span>, tablet: <span>📱</span>, phone_icon: <span>📱</span>, accessory: <span style={{fontSize:size}}>🎧</span>,
  };
  return icons[name] || <span>{name}</span>;
};

// ============================================================
// STATUS HELPERS
// ============================================================
const StatusBadge = ({ status }) => {
  const map = {
    pending: ["badge-pending", "PENDING"],
    inprogress: ["badge-inprogress", "IN PROGRESS"],
    awaiting: ["badge-awaiting", "AWAITING DEVICE"],
    ready: ["badge-ready", "READY FOR PICKUP"],
    closed: ["badge-closed", "CLOSED"],
  };
  const [cls, label] = map[status] || ["badge-closed", status];
  return <span className={`badge ${cls}`}>{label}</span>;
};

const RoleBadge = ({ role }) => {
  const map = {
    client: "role-client", sales: "role-sales",
    engineer: "role-engineer", admin: "role-admin", superadmin: "role-superadmin",
  };
  return <span className={`badge ${map[role] || ""}`} style={{textTransform:"uppercase",letterSpacing:"0.06em"}}>{role}</span>;
};

// ============================================================
// LANDING PAGE
// ============================================================
const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing page">
      {/* Nav */}
      <nav className="landing-nav">
        <div className="logo-mark">
          <div className="logo-icon">N</div>
          <div>
            <div className="logo-text display-font">NetOne Care</div>
            <div className="logo-sub">Product Support Portal</div>
          </div>
        </div>
        <div className="landing-nav-links">
          {["Features", "How It Works", "Support", "Contact"].map(l => (
            <span key={l} className="landing-nav-link">{l}</span>
          ))}
        </div>
        <div className="landing-nav-cta">
          <button className="btn btn-secondary" onClick={() => onNavigate("login")}>Sign In</button>
          <button className="btn btn-primary" onClick={() => onNavigate("register")}>Register Device</button>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div className="animate-fadeUp">
          <div className="hero-tag"><span className="hero-tag-dot"/> NetOne Product Support</div>
          <h1 className="hero-title display-font">
            YOUR DEVICE.<br/>
            <span>FULLY</span><br/>
            SUPPORTED.
          </h1>
          <p className="hero-desc">
            Report faults, track repairs, and get expert help for your Neo laptop, tablet, phone, or accessory — all in one place.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary" style={{fontSize:"15px",padding:"12px 28px"}} onClick={() => onNavigate("register")}>
              <Icon name="plus" size={16}/> Report a Problem
            </button>
            <button className="btn btn-secondary" style={{fontSize:"15px",padding:"12px 28px"}} onClick={() => onNavigate("login")}>
              Track My Ticket
            </button>
          </div>
          <div className="hero-stats">
            {[["2,400+","Tickets Resolved"],["98%","Customer Satisfaction"],["<24h","Avg Response Time"]].map(([n,l]) => (
              <div key={l}>
                <div className="hero-stat-num display-font">{n}</div>
                <div className="hero-stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mock UI cards */}
        <div className="hero-visual animate-fadeUp delay-3">
          <div className="hero-card-stack">
            <div className="hero-mock-card animate-glow" style={{top:0,left:20,right:0,zIndex:3}}>
              <div className="flex items-center gap-2 mb-3">
                <StatusBadge status="inprogress"/>
                <span style={{fontSize:12,color:"var(--text-muted)"}}>NC-2024-0041</span>
              </div>
              <div style={{fontWeight:600,marginBottom:4}}>Neo Laptop 15 Pro — Overheating</div>
              <div style={{fontSize:12,color:"var(--text-secondary)"}}>Engineer Brian M. is working on your device</div>
              <div className="progress-bar mt-3" style={{marginTop:12}}>
                <div className="progress-fill" style={{width:"65%",background:"var(--amber)"}}/>
              </div>
            </div>
            <div className="hero-mock-card" style={{top:100,left:0,right:30,zIndex:2,opacity:0.7}}>
              <div style={{fontSize:12,color:"var(--text-muted)",marginBottom:8}}>TICKET ACTIVITY</div>
              <div className="flex items-center gap-2 mb-2">
                <div style={{width:8,height:8,background:"var(--green)",borderRadius:"50%"}}/>
                <span style={{fontSize:12}}>Device checked in — 2 Dec 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <div style={{width:8,height:8,background:"var(--amber)",borderRadius:"50%"}}/>
                <span style={{fontSize:12}}>Warranty confirmed active</span>
              </div>
            </div>
            <div className="hero-mock-card" style={{top:195,left:40,right:0,zIndex:1,opacity:0.4}}>
              <div style={{fontSize:11,color:"var(--text-muted)"}}>SELF-HELP AI</div>
              <div style={{fontSize:13,marginTop:6,color:"var(--teal)"}}>💡 Try these 3 steps first...</div>
            </div>
          </div>
        </div>
      </div>

      {/* Announcement */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 60px"}}>
        {ANNOUNCEMENTS.map(a => (
          <div key={a.id} className="announcement-strip">
            <span className="announcement-tag">{a.tag}</span>
            <span style={{fontSize:13,fontWeight:600}}>{a.title}</span>
            <span style={{fontSize:12,color:"var(--text-secondary)",marginLeft:8}}>{a.body}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="features">
        <div className="section-title display-font">HOW NETONE CARE WORKS</div>
        <div className="section-sub">From fault report to device collection in 4 simple steps</div>
        <div className="features-grid" style={{maxWidth:1200,margin:"40px auto 0"}}>
          {[
            {icon:"📝",color:"rgba(245,158,11,0.15)",title:"1. Register & Report",desc:"Create your account, select your device, describe the problem, or use our AI assistant for instant self-help guidance."},
            {icon:"🔍",color:"rgba(14,165,233,0.15)",title:"2. Warranty Verified",desc:"Our sales team validates your device serial number and confirms warranty status, letting you know of any applicable charges."},
            {icon:"🔧",color:"rgba(16,185,129,0.15)",title:"3. Engineer Assigned",desc:"A NetOne engineer reviews your ticket, provides remote support or requests device drop-off for physical repair."},
            {icon:"📦",color:"rgba(139,92,246,0.15)",title:"4. Device Returned",desc:"You receive an email when your device is fixed and ready for collection. Rate our service to help us improve."},
            {icon:"🤖",color:"rgba(14,165,233,0.15)",title:"AI Self-Help",desc:"Gemini-powered assistant guides you through troubleshooting steps specific to your device model and problem type."},
            {icon:"📊",color:"rgba(245,158,11,0.15)",title:"Full Transparency",desc:"Track every status change in real-time. Every communication, note, and update is logged and visible to you."},
          ].map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{background:f.color}}>{f.icon}</div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:20,fontWeight:700,marginBottom:8}}>{f.title}</div>
              <div style={{fontSize:13,color:"var(--text-secondary)",lineHeight:1.6}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{background:"var(--navy-mid)",borderTop:"1px solid var(--navy-border)",padding:"32px 60px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div className="logo-mark">
          <div className="logo-icon">N</div>
          <div>
            <div className="logo-text display-font">NetOne Care</div>
            <div className="logo-sub">© 2024 NetOne Zimbabwe</div>
          </div>
        </div>
        <div style={{fontSize:12,color:"var(--text-muted)"}}>support@netone.co.zw {"\u00a0|\u00a0"} +263 4 700 0000</div>
      </div>
    </div>
  );
};

// ============================================================
// AUTH PAGES
// ============================================================
const AuthLayout = ({ children, title, subtitle }) => (
  <div className="auth-shell">
    {/* Left decorative panel */}
    <div className="auth-left" style={{background:"var(--navy-mid)",borderRight:"1px solid var(--navy-border)",flexDirection:"column",gap:32,maxWidth:500}}>
      {/* Geometric decorations */}
      <div style={{position:"absolute",top:60,left:60,width:300,height:300,borderRadius:"50%",border:"1px solid rgba(245,158,11,0.08)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",top:100,left:100,width:200,height:200,borderRadius:"50%",border:"1px solid rgba(245,158,11,0.06)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:80,left:40,width:180,height:180,border:"1px solid rgba(14,165,233,0.08)",transform:"rotate(45deg)",pointerEvents:"none"}}/>

      <div style={{position:"relative",zIndex:2}}>
        <div className="logo-mark" style={{marginBottom:40}}>
          <div className="logo-icon" style={{width:48,height:48,fontSize:24}}>N</div>
          <div>
            <div className="logo-text display-font" style={{fontSize:28}}>NetOne Care</div>
            <div className="logo-sub">Product Support Portal</div>
          </div>
        </div>
        <h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:52,fontWeight:800,lineHeight:1,marginBottom:16}}>
          DEVICE<br/><span style={{color:"var(--amber)"}}>SUPPORT</span><br/>SIMPLIFIED.
        </h2>
        <p style={{fontSize:15,color:"var(--text-secondary)",lineHeight:1.7,maxWidth:360}}>
          Report faults, track repairs, and get expert assistance for all your NetOne products — from one secure portal.
        </p>
        <div style={{marginTop:32,display:"flex",gap:24}}>
          {[["🔒","Secure"],["⚡","Fast"],["📧","Email Updates"]].map(([e,l]) => (
            <div key={l} style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"var(--text-secondary)"}}>
              <span>{e}</span> {l}
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Right form panel */}
    <div className="auth-right">
      <div style={{marginBottom:32}}>
        <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:32,fontWeight:800,marginBottom:6}}>{title}</h3>
        <p style={{fontSize:14,color:"var(--text-secondary)"}}>{subtitle}</p>
      </div>
      {children}
    </div>
  </div>
);

const LoginPage = ({ onNavigate, onLogin }) => {
  const [role, setRole] = useState("client");
  const roles = [
    {value:"client",label:"Customer"},
    {value:"sales",label:"Sales Team"},
    {value:"engineer",label:"Engineer"},
    {value:"admin",label:"Admin"},
  ];
  return (
    <AuthLayout title="WELCOME BACK" subtitle="Sign in to your NetOne Care account">
      <div>
        <div className="form-group">
          <div className="tabs" style={{marginBottom:20}}>
            {roles.map(r => (
              <div key={r.value} className={`tab ${role===r.value?"active":""}`} onClick={() => setRole(r.value)}>{r.label}</div>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input className="form-input" type="email" placeholder="you@example.com" defaultValue={`demo@${role}.com`}/>
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" defaultValue="demo1234"/>
        </div>
        <div className="flex justify-between items-center mb-4" style={{marginBottom:20}}>
          <label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"var(--text-secondary)",cursor:"pointer"}}>
            <input type="checkbox" style={{accentColor:"var(--amber)"}}/> Remember me
          </label>
          <span style={{fontSize:13,color:"var(--amber)",cursor:"pointer"}}>Forgot password?</span>
        </div>
        <button className="btn btn-primary btn-full" style={{padding:"13px",fontSize:15}} onClick={() => onLogin(role)}>
          Sign In as {roles.find(r=>r.value===role)?.label}
        </button>
        <div className="hr-label" style={{margin:"20px 0"}}><span>Don't have an account?</span></div>
        <button className="btn btn-secondary btn-full" onClick={() => onNavigate("register")}>Create Account</button>
      </div>
    </AuthLayout>
  );
};

const RegisterPage = ({ onNavigate }) => {
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(["","","","","",""]);
  const otpRefs = useRef([]);

  const handleOtpChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[i] = val.slice(-1);
    setOtp(newOtp);
    if (val && i < 5) otpRefs.current[i+1]?.focus();
  };

  if (step === 2) return (
    <AuthLayout title="VERIFY EMAIL" subtitle="We sent a 6-digit code to your email">
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:48,marginBottom:12}}>📧</div>
        <p style={{fontSize:14,color:"var(--text-secondary)",marginBottom:4}}>Code sent to</p>
        <p style={{fontSize:15,fontWeight:600,color:"var(--amber)"}}>t***e@gmail.com</p>
        <div className="info-box" style={{margin:"16px 0",textAlign:"left"}}>
          <span>ℹ️</span>
          <span>Your OTP expires in <strong>10:00</strong>. NetOne will never ask for this code by phone.</span>
        </div>
        <div className="otp-inputs">
          {otp.map((v,i) => (
            <input
              key={i} ref={el => otpRefs.current[i] = el}
              className={`otp-box ${v?"filled":""}`}
              maxLength={1} value={v}
              onChange={e => handleOtpChange(i, e.target.value)}
              onKeyDown={e => { if(e.key==="Backspace" && !v && i>0) otpRefs.current[i-1]?.focus(); }}
            />
          ))}
        </div>
        <button className="btn btn-primary btn-full" style={{padding:13,fontSize:15,marginBottom:12}} onClick={() => onNavigate("login")}>
          <Icon name="check" size={16}/> Verify & Create Account
        </button>
        <button className="btn btn-ghost btn-full" style={{fontSize:13}}>
          Resend Code (60s)
        </button>
        <button className="btn btn-ghost btn-full" style={{fontSize:13,color:"var(--text-muted)"}} onClick={() => setStep(1)}>
          ← Back to Registration
        </button>
      </div>
    </AuthLayout>
  );

  return (
    <AuthLayout title="CREATE ACCOUNT" subtitle="Register to access NetOne Care support">
      <div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="Tinashe"/></div>
          <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Moyo"/></div>
        </div>
        <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" placeholder="tinashe@gmail.com"/></div>
        <div className="form-group"><label className="form-label">Phone Number</label>
          <div style={{display:"flex",gap:8}}>
            <select className="form-input form-select" style={{width:90}}><option>+263</option><option>+27</option><option>+44</option></select>
            <input className="form-input" style={{flex:1}} placeholder="77 123 4567"/>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••"/></div>
          <div className="form-group"><label className="form-label">Confirm Password</label><input className="form-input" type="password" placeholder="••••••••"/></div>
        </div>
        <label style={{display:"flex",alignItems:"flex-start",gap:8,fontSize:13,color:"var(--text-secondary)",cursor:"pointer",marginBottom:20}}>
          <input type="checkbox" style={{accentColor:"var(--amber)",marginTop:2}}/>
          I agree to NetOne Care's <span style={{color:"var(--amber)",marginLeft:4}}>Terms of Service</span>
        </label>
        <button className="btn btn-primary btn-full" style={{padding:13,fontSize:15,marginBottom:12}} onClick={() => setStep(2)}>
          <Icon name="mail" size={16}/> Continue — Send Verification Code
        </button>
        <div className="hr-label"><span>Already registered?</span></div>
        <button className="btn btn-secondary btn-full" onClick={() => onNavigate("login")}>Sign In</button>
      </div>
    </AuthLayout>
  );
};

// ============================================================
// SHARED LAYOUT SHELL
// ============================================================
const AppShell = ({ role, currentPage, onNavigate, onLogout, children }) => {
  const [showNotif, setShowNotif] = useState(false);

  const navSections = {
    client: [
      { label:"Overview", items:[
        { icon:"dashboard", label:"My Dashboard", page:"client-dashboard" },
        { icon:"ticket", label:"My Tickets", page:"client-tickets", badge:2 },
        { icon:"book", label:"Self-Help Hub", page:"client-selfhelp" },
      ]},
    ],
    sales: [
      { label:"Work Queue", items:[
        { icon:"dashboard", label:"Dashboard", page:"sales-dashboard" },
        { icon:"inbox", label:"Pending Inbox", page:"sales-inbox", badge:3 },
        { icon:"ticket", label:"All Tickets", page:"sales-tickets" },
      ]},
    ],
    engineer: [
      { label:"Work Queue", items:[
        { icon:"dashboard", label:"Dashboard", page:"engineer-dashboard" },
        { icon:"wrench", label:"My Tickets", page:"engineer-tickets", badge:4 },
      ]},
    ],
    admin: [
      { label:"Overview", items:[
        { icon:"dashboard", label:"Dashboard", page:"admin-dashboard" },
        { icon:"ticket", label:"All Tickets", page:"admin-tickets" },
        { icon:"asset", label:"Asset Registry", page:"admin-assets" },
      ]},
      { label:"Management", items:[
        { icon:"users", label:"User Management", page:"admin-users" },
        { icon:"plus", label:"Create Ticket", page:"admin-create-ticket" },
        { icon:"megaphone", label:"Announcements", page:"admin-announcements" },
        { icon:"report", label:"Reports & Analytics", page:"admin-reports" },
      ]},
    ],
  };

  const sections = navSections[role] || navSections.client;
  const roleColors = { client:"var(--teal)", sales:"var(--purple)", engineer:"var(--green)", admin:"var(--amber)" };
  const roleLabels = { client:"Customer", sales:"Sales Team", engineer:"Engineer", admin:"Super Admin" };
  const userNames = { client:"Tinashe Moyo", sales:"Chipo Zvobgo", engineer:"Brian Mutasa", admin:"Admin User" };

  const notifications = [
    { text:"Ticket NC-2024-0041 updated to IN PROGRESS", time:"2 min ago", unread:true },
    { text:"Engineer assigned to your ticket", time:"1 hr ago", unread:true },
    { text:"Warranty verified — No charges apply", time:"3 hrs ago", unread:false },
  ];

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">
            <div className="logo-icon">N</div>
            <div>
              <div className="logo-text display-font">NetOne Care</div>
              <div className="logo-sub">Support Portal</div>
            </div>
          </div>
        </div>

        {sections.map(s => (
          <div key={s.label} className="sidebar-section">
            <div className="sidebar-label">{s.label}</div>
            {s.items.map(item => (
              <div
                key={item.page}
                className={`nav-item ${currentPage===item.page?"active":""}`}
                onClick={() => onNavigate(item.page)}
              >
                <span className="nav-icon"><Icon name={item.icon} size={16}/></span>
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}

        <div className="sidebar-section">
          <div className="sidebar-label">Account</div>
          <div className="nav-item" onClick={() => onNavigate("profile")}>
            <span className="nav-icon"><Icon name="settings" size={16}/></span>
            Profile Settings
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="user-pill">
            <div className="user-avatar" style={{background:roleColors[role]+"33",color:roleColors[role]}}>
              {userNames[role]?.charAt(0)}
            </div>
            <div className="user-info">
              <div className="user-name">{userNames[role]}</div>
              <div className="user-role">{roleLabels[role]}</div>
            </div>
            <div style={{cursor:"pointer",color:"var(--text-muted)"}} onClick={onLogout} title="Logout">
              <Icon name="logout" size={16}/>
            </div>
          </div>
        </div>
      </div>

      {/* Main area */}
      <div className="main-area">
        {/* Topbar */}
        <div className="topbar">
          <div className="topbar-title display-font">{currentPage.replace(/-/g," ").toUpperCase()}</div>
          <div className="topbar-actions">
            <div className="icon-btn" style={{position:"relative"}} onClick={() => setShowNotif(v=>!v)}>
              <Icon name="bell" size={18}/>
              <span className="notif-dot"/>
              {showNotif && (
                <div className="notif-panel">
                  <div style={{padding:"12px 16px",borderBottom:"1px solid var(--navy-border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:13,fontWeight:600}}>Notifications</span>
                    <span style={{fontSize:11,color:"var(--amber)",cursor:"pointer"}}>Mark all read</span>
                  </div>
                  {notifications.map((n,i) => (
                    <div key={i} className={`notif-item ${n.unread?"unread":""}`}>
                      <div style={{fontSize:13,color:"var(--text-primary)",marginBottom:3}}>{n.text}</div>
                      <div style={{fontSize:11,color:"var(--text-muted)"}}>{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="icon-btn"><Icon name="search" size={18}/></div>
            <div style={{padding:"4px 12px",borderRadius:"var(--radius)",fontSize:12,fontWeight:600,background:roleColors[role]+"22",color:roleColors[role],cursor:"default"}}>
              {roleLabels[role].toUpperCase()}
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// CLIENT PAGES
// ============================================================
const ClientDashboard = ({ onNavigate }) => {
  const [deviceType, setDeviceType] = useState("");
  const [problem, setProblem] = useState("");
  const [helpMode, setHelpMode] = useState("guide");
  const [chatMessages, setChatMessages] = useState([
    { role:"ai", text:"**Hello!** I'm the NetOne Care AI Assistant.\n\nTell me about your device issue and I'll guide you through troubleshooting steps before you submit a ticket." }
  ]);
  const [chatInput, setChatInput] = useState("");

  const problemsByDevice = {
    laptop: ["Overheating","Wi-Fi / Driver Issue","Screen Fault","Battery Not Charging","Keyboard / Touchpad","Slow Performance","Mic / Camera Failure","USB Ports Not Working","Hinge Damage","OS / Software Error"],
    tablet: ["Touch Screen Unresponsive","Charging Port Fault","Speaker Issue","App Crashes","Wi-Fi Not Working","Camera Fault"],
    phone: ["Screen / Display Issue","Battery Drain","Charging Problem","Speaker / Mic Fault","Call Quality","Software / OS Issue"],
    accessory: ["Not Recognised by PC","Physically Damaged","Connectivity Issue","No Power"],
  };

  const handleChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.toLowerCase();
    setChatMessages(m => [...m, { role:"user", text:chatInput }]);
    setChatInput("");
    setTimeout(() => {
      const resp = msg.includes("overheat") || msg.includes("hot") ? CHAT_RESPONSES.overheating
        : msg.includes("wifi") || msg.includes("wi-fi") || msg.includes("internet") ? CHAT_RESPONSES.wifi
        : msg.includes("screen") || msg.includes("display") ? CHAT_RESPONSES.screen
        : CHAT_RESPONSES.default;
      setChatMessages(m => [...m, { role:"ai", text:resp }]);
    }, 800);
  };

  return (
    <div className="page">
      {/* Announcement */}
      <div className="announcement-strip">
        <span className="announcement-tag">Advisory</span>
        <span style={{fontSize:13}}>{ANNOUNCEMENTS[1].title} — {ANNOUNCEMENTS[1].body}</span>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 380px",gap:20}}>
        {/* LEFT — Report Form */}
        <div className="card animate-fadeUp">
          <div className="card-header">
            <div className="card-title display-font">REPORT A PROBLEM</div>
            <StatusBadge status="pending"/>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Device Type</label>
              <select className="form-input form-select" value={deviceType} onChange={e => { setDeviceType(e.target.value); setProblem(""); }}>
                <option value="">Select device type...</option>
                <option value="laptop">Neo Laptop</option>
                <option value="tablet">Neo Tablet</option>
                <option value="phone">Neo Phone</option>
                <option value="accessory">Accessory</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Device Model</label>
              <input className="form-input" placeholder="e.g. Neo Laptop 15 Pro"/>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Serial Number <span style={{color:"var(--amber)"}}>*</span></label>
            <input className="form-input" placeholder="e.g. NL15-2023-88241 (found on device underside)"/>
          </div>

          <div className="form-group">
            <label className="form-label">Problem Category</label>
            <select className="form-input form-select" value={problem} onChange={e => setProblem(e.target.value)} disabled={!deviceType}>
              <option value="">{deviceType ? "Select problem type..." : "Select device type first"}</option>
              {(problemsByDevice[deviceType] || []).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Describe Your Issue</label>
            <textarea className="form-input" placeholder="Describe what's happening — when it started, how often it occurs, any error messages you've seen..." style={{minHeight:100}}/>
          </div>

          <div className="form-group">
            <label className="form-label">Attach Photos (Optional)</label>
            <div style={{border:"2px dashed var(--navy-border)",borderRadius:"var(--radius)",padding:"20px",textAlign:"center",cursor:"pointer",transition:"border-color 0.2s"}}
              onMouseEnter={e => e.currentTarget.style.borderColor="var(--amber)"}
              onMouseLeave={e => e.currentTarget.style.borderColor="var(--navy-border)"}
            >
              <div style={{fontSize:24,marginBottom:6}}>📎</div>
              <div style={{fontSize:13,color:"var(--text-secondary)"}}>Click to upload or drag & drop</div>
              <div style={{fontSize:11,color:"var(--text-muted)",marginTop:4}}>PNG, JPG up to 5MB — max 3 files</div>
            </div>
          </div>

          <div className="info-box mb-4">
            <span>ℹ️</span>
            <span>Once submitted, our sales team will verify your warranty (usually within 2–4 hours) and update your ticket status.</span>
          </div>

          <button className="btn btn-primary btn-full" style={{padding:13,fontSize:15}} onClick={() => onNavigate("client-tickets")}>
            <Icon name="send" size={16}/> Submit Problem Report
          </button>
        </div>

        {/* RIGHT — Self Help */}
        <div className="flex-col" style={{gap:16}}>
          <div className="card">
            <div className="tabs">
              <div className={`tab ${helpMode==="guide"?"active":""}`} onClick={() => setHelpMode("guide")}>📖 Guides</div>
              <div className={`tab ${helpMode==="ai"?"active":""}`} onClick={() => setHelpMode("ai")}>🤖 AI Help</div>
            </div>

            {helpMode === "guide" ? (
              <div>
                <input className="form-input mb-3" placeholder="🔍  Search guides..." style={{marginBottom:12}}/>
                {GUIDES.map(g => (
                  <div key={g.id} style={{padding:"12px",border:"1px solid var(--navy-border)",borderRadius:"var(--radius)",marginBottom:8,cursor:"pointer",transition:"all 0.2s"}}
                    onMouseEnter={e => e.currentTarget.style.borderColor="var(--amber)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor="var(--navy-border)"}
                  >
                    <div style={{fontWeight:600,fontSize:13,marginBottom:4}}>{g.title}</div>
                    <div style={{display:"flex",gap:6}}>
                      <span className="badge" style={{background:"rgba(14,165,233,0.1)",color:"var(--teal)"}}>{g.device}</span>
                      <span className="badge" style={{background:"rgba(245,158,11,0.1)",color:"var(--amber)"}}>{g.category}</span>
                    </div>
                    <div style={{marginTop:10}}>
                      {g.steps.map((s,i) => (
                        <div key={i} style={{display:"flex",gap:8,marginBottom:6,fontSize:12,color:"var(--text-secondary)"}}>
                          <span style={{width:18,height:18,background:"var(--navy-light)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:10,fontWeight:700,color:"var(--amber)"}}>{i+1}</span>
                          {s}
                        </div>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:8,marginTop:10}}>
                      <button className="btn btn-success btn-sm">✓ Solved it!</button>
                      <button className="btn btn-ghost btn-sm" style={{fontSize:11}}>Still not fixed</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="info-box mb-3" style={{marginBottom:12}}>
                  <span>🤖</span>
                  <span style={{fontSize:12}}>Powered by Gemini AI — context-aware help for your device</span>
                </div>
                <div className="chat-area">
                  <div className="chat-messages">
                    {chatMessages.map((m,i) => (
                      <div key={i} className={`chat-bubble ${m.role}`}>
                        {m.text.split('\n').map((line,j) => (
                          <span key={j}>
                            {line.split(/\*\*(.*?)\*\*/g).map((p,k) => k%2===1 ? <strong key={k}>{p}</strong> : p)}
                            {j < m.text.split('\n').length-1 && <br/>}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="chat-input-row">
                    <input className="form-input" style={{flex:1,padding:"8px 12px"}} placeholder="Describe your problem..."
                      value={chatInput} onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => e.key==="Enter" && handleChat()}
                    />
                    <button className="btn btn-primary btn-icon" onClick={handleChat}><Icon name="send" size={15}/></button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick stats */}
          <div className="card">
            <div style={{fontSize:12,color:"var(--text-muted)",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>MY DEVICES</div>
            {[
              {icon:"💻",model:"Neo Laptop 15 Pro",serial:"NL15-2023-88241",warranty:"active"},
            ].map(d => (
              <div key={d.serial} style={{display:"flex",alignItems:"center",gap:12,padding:"10px",background:"var(--navy)",borderRadius:"var(--radius)"}}>
                <span style={{fontSize:24}}>{d.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600}}>{d.model}</div>
                  <div style={{fontSize:11,color:"var(--text-muted)",fontFamily:"monospace"}}>{d.serial}</div>
                </div>
                <span className={`badge badge-${d.warranty==="active"?"warranty":"expired"}`}>{d.warranty}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ClientTicketsPage = ({ onNavigate }) => (
  <div className="page">
    <div className="section-header">
      <div>
        <h2 className="display-font" style={{fontSize:28,fontWeight:800}}>MY SUPPORT TICKETS</h2>
        <p style={{fontSize:13,color:"var(--text-secondary)",marginTop:4}}>Track the status of all your reported issues</p>
      </div>
      <button className="btn btn-primary" onClick={() => onNavigate("client-dashboard")}>
        <Icon name="plus" size={15}/> Report New Issue
      </button>
    </div>

    {/* Status filter */}
    <div style={{display:"flex",gap:8,marginBottom:16}}>
      {["All","Pending","In Progress","Awaiting Device","Ready for Pickup","Closed"].map(f => (
        <button key={f} className={`btn btn-sm ${f==="All"?"btn-primary":"btn-secondary"}`}>{f}</button>
      ))}
    </div>

    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticket ID</th><th>Device</th><th>Problem</th><th>Status</th><th>Engineer</th><th>Last Updated</th><th></th>
          </tr>
        </thead>
        <tbody>
          {MOCK_TICKETS.slice(0,4).map(t => (
            <tr key={t.id} style={{cursor:"pointer"}} onClick={() => onNavigate("client-ticket-detail")}>
              <td className="td-mono">{t.id}</td>
              <td className="td-primary">{t.device}</td>
              <td>{t.category}</td>
              <td><StatusBadge status={t.status}/></td>
              <td>{t.engineer}</td>
              <td style={{color:"var(--text-muted)",fontSize:12}}>{t.updated}</td>
              <td><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();onNavigate("client-ticket-detail")}}>View →</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ClientTicketDetail = () => (
  <div className="page">
    <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
          <span className="td-mono" style={{fontSize:16}}>NC-2024-0041</span>
          <StatusBadge status="inprogress"/>
          <span className="badge badge-warranty">Warranty Active</span>
        </div>
        <h2 className="display-font" style={{fontSize:28,fontWeight:800}}>OVERHEATING — NEO LAPTOP 15 PRO</h2>
      </div>
    </div>

    <div className="ticket-split">
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        {/* Description */}
        <div className="card">
          <div className="card-title display-font mb-3">PROBLEM DESCRIPTION</div>
          <p style={{fontSize:14,color:"var(--text-secondary)",lineHeight:1.7}}>
            Laptop gets extremely hot after 10 minutes of use, fans running at max speed constantly. Thermal throttling occurring — CPU drops to 400MHz when hot. This happens even with light tasks like browsing.
          </p>
          <div style={{marginTop:16,display:"flex",gap:12,flexWrap:"wrap"}}>
            <div><span style={{fontSize:11,color:"var(--text-muted)",display:"block",marginBottom:3}}>DEVICE</span><span style={{fontSize:13,fontWeight:600}}>Neo Laptop 15 Pro</span></div>
            <div><span style={{fontSize:11,color:"var(--text-muted)",display:"block",marginBottom:3}}>SERIAL</span><span style={{fontSize:13,fontFamily:"monospace",color:"var(--amber)"}}>NL15-2023-88241</span></div>
            <div><span style={{fontSize:11,color:"var(--text-muted)",display:"block",marginBottom:3}}>SUBMITTED</span><span style={{fontSize:13}}>2024-12-01</span></div>
          </div>
        </div>

        {/* Communication thread */}
        <div className="card">
          <div className="card-title display-font mb-4">SUPPORT THREAD</div>
          <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:16}}>
            {[
              {from:"Brian Mutasa (Engineer)",time:"Dec 2, 2:30 PM",msg:"Hello Tinashe, I've reviewed your ticket. This sounds like a dust-blocked heatsink issue common on the 15 Pro. Could you first try blowing compressed air into the left vent? Let me know if the temperature improves.",type:"engineer"},
              {from:"You",time:"Dec 2, 3:15 PM",msg:"Hi Brian, I tried the compressed air and it helped a little but it's still getting very hot after about 20 minutes. A lot of dust came out.",type:"client"},
              {from:"Brian Mutasa (Engineer)",time:"Dec 2, 4:00 PM",msg:"Thanks for trying that. Given how much dust came out, I'd recommend bringing the device in for a full heatsink clean and thermal paste replacement. This will be covered under your active warranty at no charge. Can you bring it in Monday–Friday 8am–5pm?",type:"engineer"},
            ].map((m,i) => (
              <div key={i} style={{display:"flex",flexDirection:"column",alignItems:m.type==="client"?"flex-end":"flex-start"}}>
                <div style={{fontSize:11,color:"var(--text-muted)",marginBottom:4}}>{m.from} · {m.time}</div>
                <div style={{maxWidth:"75%",padding:"10px 14px",borderRadius:12,fontSize:13,lineHeight:1.6,
                  background:m.type==="client"?"rgba(245,158,11,0.12)":"var(--navy-light)",
                  border:`1px solid ${m.type==="client"?"rgba(245,158,11,0.2)":"var(--navy-border)"}`,
                  color:m.type==="client"?"var(--text-primary)":"var(--text-secondary)"}}>
                  {m.msg}
                </div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            <input className="form-input" style={{flex:1}} placeholder="Reply to engineer..."/>
            <button className="btn btn-primary"><Icon name="send" size={15}/></button>
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div className="card">
          <div className="card-title display-font mb-3" style={{fontSize:15}}>TICKET TIMELINE</div>
          <div className="timeline">
            {[
              {dot:"timeline-dot-amber",icon:"📋",title:"Ticket Submitted",meta:"Dec 1, 9:00 AM"},
              {dot:"timeline-dot-teal",icon:"🔍",title:"Warranty Verified",meta:"Dec 1, 11:30 AM",body:"Device confirmed under warranty. No charges applicable."},
              {dot:"timeline-dot-teal",icon:"👤",title:"Engineer Assigned",meta:"Dec 1, 2:00 PM",body:"Brian Mutasa assigned to your ticket."},
              {dot:"timeline-dot-purple",icon:"💬",title:"Engineer Replied",meta:"Dec 2, 2:30 PM"},
            ].map((t,i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${t.dot}`}>{t.icon}</div>
                <div className="timeline-content">
                  <div className="timeline-title">{t.title}</div>
                  <div className="timeline-meta">{t.meta}</div>
                  {t.body && <div className="timeline-body">{t.body}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{fontSize:12,color:"var(--text-muted)",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>ASSIGNED ENGINEER</div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:40,height:40,borderRadius:"50%",background:"rgba(16,185,129,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"var(--green)"}}>B</div>
            <div>
              <div style={{fontSize:14,fontWeight:600}}>Brian Mutasa</div>
              <div style={{fontSize:12,color:"var(--text-muted)"}}>Senior Engineer · NetOne Care</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================
// SALES PAGES
// ============================================================
const SalesDashboard = ({ onNavigate }) => (
  <div className="page">
    <div className="kpi-grid">
      {[
        {label:"Pending Verification",num:"3",color:"kpi-amber"},
        {label:"Verified Today",num:"7",color:"kpi-teal"},
        {label:"Assigned to Engineers",num:"12",color:"kpi-green"},
        {label:"Out of Warranty Cases",num:"2",color:"kpi-red"},
      ].map(k => (
        <div key={k.label} className={`kpi-card ${k.color}`}>
          <div className="kpi-number display-font">{k.num}</div>
          <div className="kpi-label">{k.label}</div>
        </div>
      ))}
    </div>

    <div className="card">
      <div className="card-header">
        <div className="card-title display-font">🔴 PENDING VERIFICATION QUEUE</div>
        <button className="btn btn-secondary btn-sm"><Icon name="refresh" size={14}/> Refresh</button>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Ticket ID</th><th>Client</th><th>Phone</th><th>Device</th><th>Serial Number</th><th>Problem</th><th>Submitted</th><th>Action</th></tr></thead>
          <tbody>
            {MOCK_TICKETS.filter(t=>t.status==="pending").map(t => (
              <tr key={t.id}>
                <td className="td-mono">{t.id}</td>
                <td className="td-primary">{t.client}</td>
                <td style={{fontSize:12,color:"var(--text-muted)"}}>+263 77 123 4567</td>
                <td>{t.device}</td>
                <td className="td-mono">{t.serial}</td>
                <td>{t.category}</td>
                <td style={{fontSize:12,color:"var(--text-muted)"}}>{t.created}</td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => onNavigate("sales-inbox")}>
                    Verify →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const SalesInboxPage = () => {
  const [warrantyStatus, setWarrantyStatus] = useState("");
  const t = MOCK_TICKETS[2];
  return (
    <div className="page">
      <div className="card mb-4" style={{marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div>
            <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:6}}>
              <span className="td-mono" style={{fontSize:15}}>{t.id}</span>
              <StatusBadge status="pending"/>
            </div>
            <h2 className="display-font" style={{fontSize:26}}>{t.category.toUpperCase()} — {t.device.toUpperCase()}</h2>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,padding:"16px",background:"var(--navy)",borderRadius:"var(--radius)"}}>
          {[["Client",t.client],["Phone","+263 77 234 5678"],["Email","kudakwashe@gmail.com"],["Submitted",t.created]].map(([l,v]) => (
            <div key={l}><div style={{fontSize:11,color:"var(--text-muted)",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div><div style={{fontSize:13,fontWeight:600}}>{v}</div></div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {/* Warranty check */}
        <div className="card">
          <div className="card-title display-font mb-4">WARRANTY VERIFICATION</div>
          <div style={{padding:"14px",background:"var(--navy)",borderRadius:"var(--radius)",marginBottom:16}}>
            <div style={{fontSize:11,color:"var(--text-muted)",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.08em"}}>Serial Number to Verify</div>
            <div style={{fontFamily:"monospace",fontSize:18,fontWeight:700,color:"var(--amber)"}}>{t.serial}</div>
          </div>
          <div style={{fontSize:13,color:"var(--text-secondary)",marginBottom:16}}>Cross-check this serial against the asset registry:</div>
          <div style={{display:"flex",gap:8,marginBottom:16}}>
            <button className={`btn btn-success ${warrantyStatus==="active"?"":"btn-secondary"}`} style={{flex:1}} onClick={() => setWarrantyStatus("active")}>
              <Icon name="check" size={14}/> Under Warranty
            </button>
            <button className={`btn btn-danger ${warrantyStatus==="expired"?"":"btn-secondary"}`} style={{flex:1}} onClick={() => setWarrantyStatus("expired")}>
              <Icon name="close" size={14}/> Out of Warranty
            </button>
          </div>
          {warrantyStatus==="expired" && (
            <div className="form-group">
              <label className="form-label">Charge Note to Customer</label>
              <textarea className="form-input" placeholder="e.g. Device out of warranty. Estimated repair cost: $45–$60 for battery replacement. Confirm with customer before proceeding." style={{minHeight:80}}/>
            </div>
          )}
          {warrantyStatus && (
            <div>
              <div className="form-group">
                <label className="form-label">Assign Engineer</label>
                <select className="form-input form-select">
                  <option>Brian Mutasa (2 active tickets)</option>
                  <option>Farai Ncube (1 active ticket)</option>
                </select>
              </div>
              <button className="btn btn-primary btn-full">
                Confirm Verification & Assign to Engineer →
              </button>
            </div>
          )}
        </div>

        {/* Problem details */}
        <div className="card">
          <div className="card-title display-font mb-4">PROBLEM DETAILS</div>
          <div style={{fontSize:14,color:"var(--text-secondary)",lineHeight:1.7,marginBottom:16}}>{t.desc}</div>
          <div className="divider"/>
          <div style={{fontSize:12,color:"var(--text-muted)",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>SALES TEAM NOTE</div>
          <textarea className="form-input" placeholder="Add internal note for the engineering team..." style={{minHeight:80}}/>
          <div style={{marginTop:12}}>
            <div className="info-box">
              <span>📞</span>
              <span style={{fontSize:12}}>Remember to call or message the client to confirm charges if device is out of warranty before assigning.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ENGINEER PAGES
// ============================================================
const EngineerDashboard = ({ onNavigate }) => (
  <div className="page">
    <div className="kpi-grid">
      {[
        {label:"Active Assignments",num:"4",color:"kpi-teal"},
        {label:"Awaiting Device",num:"1",color:"kpi-purple"},
        {label:"Resolved This Week",num:"6",color:"kpi-green"},
        {label:"SLA Breaches",num:"0",color:"kpi-amber"},
      ].map(k => (
        <div key={k.label} className={`kpi-card ${k.color}`}>
          <div className="kpi-number display-font">{k.num}</div>
          <div className="kpi-label">{k.label}</div>
        </div>
      ))}
    </div>

    <div className="card">
      <div className="card-header">
        <div className="card-title display-font">MY ASSIGNED TICKETS</div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-secondary btn-sm"><Icon name="filter" size={14}/> Filter</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Ticket ID</th><th>Client</th><th>Device</th><th>Problem</th><th>Warranty</th><th>Status</th><th>SLA</th><th>Action</th></tr></thead>
          <tbody>
            {MOCK_TICKETS.filter(t=>t.engineer==="Brian Mutasa"&&t.status!=="closed").map(t => (
              <tr key={t.id}>
                <td className="td-mono">{t.id}</td>
                <td className="td-primary">{t.client}</td>
                <td style={{fontSize:12}}>{t.device}</td>
                <td>{t.category}</td>
                <td><span className={`badge ${t.warranty==="active"?"badge-warranty":"badge-expired"}`}>{t.warranty}</span></td>
                <td><StatusBadge status={t.status}/></td>
                <td><span className={`sla-${t.sla>24?"breach":t.sla>8?"warn":"ok"}`} style={{fontSize:12,fontWeight:600}}>{t.sla}h</span></td>
                <td><button className="btn btn-teal btn-sm" onClick={() => {}}>Work →</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const EngineerTicketsPage = ({ onNavigate }) => {
  const [activeTicket, setActiveTicket] = useState(MOCK_TICKETS[0]);
  const [note, setNote] = useState("");
  const [reply, setReply] = useState("");

  return (
    <div className="page">
      <div style={{display:"grid",gridTemplateColumns:"320px 1fr",gap:16,height:"calc(100vh - 160px)"}}>
        {/* Ticket list panel */}
        <div className="card" style={{overflow:"auto",padding:0}}>
          <div style={{padding:"16px",borderBottom:"1px solid var(--navy-border)",position:"sticky",top:0,background:"var(--navy-mid)"}}>
            <div className="card-title display-font" style={{fontSize:16}}>TICKET QUEUE</div>
          </div>
          {MOCK_TICKETS.filter(t=>t.engineer==="Brian Mutasa"&&t.status!=="closed").map(t => (
            <div key={t.id} onClick={() => setActiveTicket(t)}
              style={{padding:"14px 16px",borderBottom:"1px solid var(--navy-border)",cursor:"pointer",
                background:activeTicket.id===t.id?"rgba(245,158,11,0.06)":"transparent",
                borderLeft:activeTicket.id===t.id?"3px solid var(--amber)":"3px solid transparent",
                transition:"all 0.15s"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{fontFamily:"monospace",fontSize:11,color:"var(--amber)"}}>{t.id}</span>
                <StatusBadge status={t.status}/>
              </div>
              <div style={{fontSize:13,fontWeight:600,marginBottom:3}}>{t.client}</div>
              <div style={{fontSize:12,color:"var(--text-secondary)"}}>{t.category} · {t.device.split(" ").slice(0,3).join(" ")}</div>
              <div style={{fontSize:11,color:"var(--text-muted)",marginTop:4}}>SLA: <span className={`sla-${t.sla>24?"breach":t.sla>8?"warn":"ok"}`}>{t.sla}h elapsed</span></div>
            </div>
          ))}
        </div>

        {/* Work area */}
        <div style={{display:"flex",flexDirection:"column",gap:14,overflow:"auto"}}>
          {/* Ticket header */}
          <div className="card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:6}}>
                  <span className="td-mono">{activeTicket.id}</span>
                  <StatusBadge status={activeTicket.status}/>
                  <span className={`badge ${activeTicket.warranty==="active"?"badge-warranty":"badge-expired"}`}>{activeTicket.warranty}</span>
                </div>
                <h3 className="display-font" style={{fontSize:22}}>{activeTicket.category.toUpperCase()} — {activeTicket.client}</h3>
                <p style={{fontSize:13,color:"var(--text-secondary)",marginTop:4,maxWidth:600}}>{activeTicket.desc}</p>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"flex-end"}}>
                <button className="btn btn-secondary btn-sm"><Icon name="phone" size={14}/> Call Client</button>
                <button className="btn btn-teal btn-sm"><Icon name="mail" size={14}/> Request Drop-Off</button>
                <button className="btn btn-success btn-sm"><Icon name="check" size={14}/> Mark Fixed</button>
              </div>
            </div>

            {/* Client details */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginTop:16,padding:"12px",background:"var(--navy)",borderRadius:"var(--radius)"}}>
              {[["Client",activeTicket.client],["Phone","+263 77 123 4567"],["Email","client@gmail.com"],["Serial",activeTicket.serial]].map(([l,v]) => (
                <div key={l}><div style={{fontSize:10,color:"var(--text-muted)",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div>
                <div style={{fontSize:12,fontWeight:600,fontFamily:l==="Serial"?"monospace":"inherit",color:l==="Serial"?"var(--amber)":"inherit"}}>{v}</div></div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div className="card">
              <div style={{fontSize:12,fontWeight:600,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>🔒 INTERNAL NOTE (Team Only)</div>
              <textarea className="form-input" placeholder="e.g. Waiting for replacement thermal paste. Client notified of 2-day delay." style={{minHeight:80}} value={note} onChange={e=>setNote(e.target.value)}/>
              <button className="btn btn-secondary btn-sm" style={{marginTop:8}}>Save Internal Note</button>
            </div>
            <div className="card">
              <div style={{fontSize:12,fontWeight:600,color:"var(--teal)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>💬 PUBLIC REPLY (Visible to Client)</div>
              <textarea className="form-input" placeholder="Reply visible to the client. Be professional and clear about next steps." style={{minHeight:80}} value={reply} onChange={e=>setReply(e.target.value)}/>
              <button className="btn btn-teal btn-sm" style={{marginTop:8}}><Icon name="send" size={13}/> Send to Client</button>
            </div>
          </div>

          {/* Resolution form - shown when marking fixed */}
          <div className="card" style={{border:"1px solid rgba(16,185,129,0.3)"}}>
            <div className="card-title display-font mb-3" style={{color:"var(--green)"}}>✓ RESOLUTION SUMMARY</div>
            <div className="form-group">
              <label className="form-label">What was done to fix the device?</label>
              <textarea className="form-input" defaultValue="Opened device, found heatsink and fan 80% blocked with dust. Replaced thermal paste (used Thermal Grizzly Kryonaut), cleaned all heat pipes and fan blades. Tested under full CPU load for 20 minutes — temps stable at 72°C max." style={{minHeight:90}}/>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn btn-success"><Icon name="check" size={15}/> Close Ticket — Send Pickup Email to Client</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// ADMIN PAGES
// ============================================================
const AdminDashboard = ({ onNavigate }) => {
  const barData = [
    {label:"Overheating",val:28,color:"var(--amber)"},
    {label:"Wi-Fi",val:21,color:"var(--teal)"},
    {label:"Battery",val:18,color:"var(--green)"},
    {label:"Screen",val:14,color:"var(--purple)"},
    {label:"Keyboard",val:9,color:"var(--orange)"},
    {label:"Charging",val:7,color:"var(--red)"},
  ];
  const maxVal = Math.max(...barData.map(d=>d.val));

  return (
    <div className="page">
      <div className="kpi-grid">
        {[
          {label:"Total Open Tickets",num:"16",trend:"+3 today",up:true,color:"kpi-amber"},
          {label:"Pending Verification",num:"3",trend:"Action needed",up:false,color:"kpi-red"},
          {label:"In Progress",num:"9",trend:"Across 2 engineers",up:true,color:"kpi-teal"},
          {label:"Resolved This Month",num:"47",trend:"+12% vs last month",up:true,color:"kpi-green"},
          {label:"Avg Resolution Time",num:"22h",trend:"-4h improvement",up:true,color:"kpi-purple"},
        ].map(k => (
          <div key={k.label} className={`kpi-card ${k.color} animate-fadeUp`}>
            <div className="kpi-number display-font">{k.num}</div>
            <div className="kpi-label">{k.label}</div>
            <div className={`kpi-trend ${k.up?"trend-up":"trend-down"}`}>{k.up?"↑":"↓"} {k.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Top faults chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title display-font">TOP FAULTS THIS MONTH</div>
            <span style={{fontSize:11,color:"var(--text-muted)"}}>December 2024</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {barData.map(d => (
              <div key={d.label} style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:90,fontSize:12,color:"var(--text-secondary)",flexShrink:0}}>{d.label}</div>
                <div style={{flex:1,height:22,background:"var(--navy)",borderRadius:4,overflow:"hidden"}}>
                  <div style={{width:`${(d.val/maxVal)*100}%`,height:"100%",background:d.color,borderRadius:4,display:"flex",alignItems:"center",paddingLeft:8,fontSize:11,fontWeight:700,color:d.color==="var(--amber)"?"var(--navy)":"white",transition:"width 0.8s ease"}}>{d.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="card">
          <div className="card-title display-font mb-4">RECENT ACTIVITY</div>
          <div className="timeline">
            {[
              {dot:"timeline-dot-amber",icon:"🆕",title:"New ticket NC-2024-0039 submitted",meta:"2 min ago · Kudakwashe Dube"},
              {dot:"timeline-dot-teal",icon:"✓",title:"NC-2024-0038 warranty verified",meta:"45 min ago · Chipo Zvobgo (Sales)"},
              {dot:"timeline-dot-green",icon:"🔧",title:"NC-2024-0037 marked fixed",meta:"2 hrs ago · Farai Ncube"},
              {dot:"timeline-dot-purple",icon:"📦",title:"NC-2024-0036 device picked up",meta:"4 hrs ago · Ticket closed"},
            ].map((t,i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${t.dot}`}>{t.icon}</div>
                <div className="timeline-content">
                  <div className="timeline-title">{t.title}</div>
                  <div className="timeline-meta">{t.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SLA alerts */}
      <div className="card" style={{marginTop:16,border:"1px solid rgba(239,68,68,0.2)"}}>
        <div className="card-header">
          <div className="card-title display-font" style={{color:"var(--red)"}}>⚠ SLA ALERTS</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {MOCK_TICKETS.filter(t=>t.sla>16&&t.status!=="closed").map(t => (
            <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",background:"rgba(239,68,68,0.05)",borderRadius:"var(--radius)",border:"1px solid rgba(239,68,68,0.15)"}}>
              <Icon name="warning" size={16} color="var(--red)"/>
              <span style={{fontSize:13,flex:1}}><strong>{t.id}</strong> — {t.client} · {t.category}</span>
              <span className="sla-breach" style={{fontSize:12,fontWeight:700}}>{t.sla}h elapsed</span>
              <StatusBadge status={t.status}/>
              <button className="btn btn-danger btn-sm">Escalate</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminTicketsPage = () => (
  <div className="page">
    <div className="section-header">
      <h2 className="display-font" style={{fontSize:28}}>ALL SYSTEM TICKETS</h2>
      <div style={{display:"flex",gap:8}}>
        <button className="btn btn-secondary btn-sm"><Icon name="filter" size={14}/> Filter</button>
        <button className="btn btn-secondary btn-sm"><Icon name="download" size={14}/> Export</button>
      </div>
    </div>

    <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
      {["All (16)","Pending (3)","In Progress (9)","Awaiting Device (1)","Ready (1)","Closed (2)"].map(f => (
        <button key={f} className={`btn btn-sm ${f.startsWith("All")?"btn-primary":"btn-secondary"}`}>{f}</button>
      ))}
    </div>

    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr><th>Ticket ID</th><th>Client</th><th>Device</th><th>Problem</th><th>Warranty</th><th>Status</th><th>Engineer</th><th>SLA</th><th>Source</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {MOCK_TICKETS.map(t => (
            <tr key={t.id}>
              <td className="td-mono">{t.id}</td>
              <td className="td-primary">{t.client}</td>
              <td style={{fontSize:12}}>{t.device}</td>
              <td>{t.category}</td>
              <td><span className={`badge ${t.warranty==="active"?"badge-warranty":"badge-expired"}`}>{t.warranty}</span></td>
              <td><StatusBadge status={t.status}/></td>
              <td style={{fontSize:12}}>{t.engineer}</td>
              <td><span className={`sla-${t.sla>24?"breach":t.sla>8?"warn":"ok"}`} style={{fontSize:12,fontWeight:600}}>{t.sla>0?t.sla+"h":"—"}</span></td>
              <td><span className="badge" style={{background:"rgba(74,90,122,0.3)",color:"var(--text-secondary)"}}>Web</span></td>
              <td style={{display:"flex",gap:6}}>
                <button className="btn btn-ghost btn-sm" style={{fontSize:11}}>View</button>
                <button className="btn btn-ghost btn-sm" style={{fontSize:11}}>Reassign</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminUsersPage = () => (
  <div className="page">
    <div className="section-header">
      <h2 className="display-font" style={{fontSize:28}}>USER MANAGEMENT</h2>
      <button className="btn btn-primary"><Icon name="plus" size={15}/> Create Staff Account</button>
    </div>

    <div className="kpi-grid" style={{marginBottom:20}}>
      {[["Clients",4,"kpi-teal"],["Engineers",2,"kpi-green"],["Sales",1,"kpi-purple"],["Admins",1,"kpi-amber"]].map(([l,n,c]) => (
        <div key={l} className={`kpi-card ${c}`}>
          <div className="kpi-number display-font">{n}</div>
          <div className="kpi-label">{l}</div>
        </div>
      ))}
    </div>

    <div className="table-wrap">
      <table className="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>
          {MOCK_USERS.map(u => (
            <tr key={u.id}>
              <td><div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:30,height:30,borderRadius:"50%",background:"rgba(245,158,11,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"var(--amber)"}}>{u.name.charAt(0)}</div>
                <span className="td-primary">{u.name}</span>
              </div></td>
              <td style={{fontSize:12}}>{u.email}</td>
              <td style={{fontSize:12,color:"var(--text-muted)"}}>{u.phone}</td>
              <td><RoleBadge role={u.role}/></td>
              <td><span className="badge badge-warranty">Active</span></td>
              <td style={{fontSize:12,color:"var(--text-muted)"}}>{u.joined}</td>
              <td style={{display:"flex",gap:6}}>
                <button className="btn btn-ghost btn-sm" style={{fontSize:11}}>Edit</button>
                <button className="btn btn-danger btn-sm" style={{fontSize:11}}>Deactivate</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminAssetsPage = () => (
  <div className="page">
    <div className="section-header">
      <h2 className="display-font" style={{fontSize:28}}>ASSET REGISTRY</h2>
      <div style={{display:"flex",gap:8}}>
        <button className="btn btn-secondary"><Icon name="download" size={15}/> Export Excel</button>
        <button className="btn btn-primary"><Icon name="plus" size={15}/> Register New Asset</button>
      </div>
    </div>
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr><th>Serial Number</th><th>Type</th><th>Model</th><th>Assigned Client</th><th>Purchase Date</th><th>Warranty Expiry</th><th>Status</th><th>Tickets</th></tr></thead>
        <tbody>
          {MOCK_ASSETS.map(a => (
            <tr key={a.id}>
              <td className="td-mono">{a.id}</td>
              <td style={{fontSize:20}}>{a.type==="Laptop"?"💻":a.type==="Tablet"?"📱":"📱"}</td>
              <td className="td-primary">{a.model}</td>
              <td>{a.client}</td>
              <td style={{fontSize:12,color:"var(--text-muted)"}}>{a.purchased}</td>
              <td style={{fontSize:12,fontWeight:600,color:a.status==="expired"?"var(--red)":"var(--text-primary)"}}>{a.expiry}</td>
              <td><span className={`badge ${a.status==="active"?"badge-warranty":"badge-expired"}`}>{a.status}</span></td>
              <td><button className="btn btn-ghost btn-sm" style={{fontSize:11}}>View History</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminCreateTicketPage = () => (
  <div className="page">
    <div style={{maxWidth:800}}>
      <h2 className="display-font" style={{fontSize:28,marginBottom:6}}>CREATE TICKET ON BEHALF</h2>
      <p style={{fontSize:13,color:"var(--text-secondary)",marginBottom:24}}>For walk-in clients or phone-in reports. All tickets are recorded for analytics regardless of source.</p>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Ticket Source</label>
          <div style={{display:"flex",gap:10}}>
            {["Walk-In","Phone Call","Web (Assisted)"].map(s => (
              <label key={s} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 16px",border:"1px solid var(--navy-border)",borderRadius:"var(--radius)",cursor:"pointer",fontSize:13,transition:"all 0.2s"}}>
                <input type="radio" name="source" style={{accentColor:"var(--amber)"}}/> {s}
              </label>
            ))}
          </div>
        </div>

        <div className="divider"/>
        <div style={{fontSize:12,fontWeight:600,color:"var(--amber)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:16}}>Client Information</div>

        <div style={{display:"flex",gap:8,marginBottom:16}}>
          <input className="form-input" style={{flex:1}} placeholder="Search existing client by email or phone..."/>
          <button className="btn btn-secondary"><Icon name="search" size={15}/></button>
          <button className="btn btn-ghost" style={{fontSize:13,color:"var(--amber)"}}>+ New Client Record</button>
        </div>

        <div className="form-row">
          <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="Tinashe"/></div>
          <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Moyo"/></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" placeholder="email@example.com"/></div>
          <div className="form-group"><label className="form-label">Phone</label><input className="form-input" placeholder="+263 77 123 4567"/></div>
        </div>

        <div className="divider"/>
        <div style={{fontSize:12,fontWeight:600,color:"var(--amber)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:16}}>Device & Problem</div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Device Type</label>
            <select className="form-input form-select"><option>Neo Laptop</option><option>Neo Tablet</option><option>Neo Phone</option><option>Accessory</option></select>
          </div>
          <div className="form-group"><label className="form-label">Serial Number</label><input className="form-input" placeholder="e.g. NL15-2023-88241"/></div>
        </div>
        <div className="form-group">
          <label className="form-label">Problem Category</label>
          <select className="form-input form-select"><option>Overheating</option><option>Wi-Fi / Driver Issue</option><option>Screen Fault</option><option>Battery Issue</option></select>
        </div>
        <div className="form-group">
          <label className="form-label">Problem Description</label>
          <textarea className="form-input" placeholder="Detailed description of the reported issue..."/>
        </div>

        <div className="divider"/>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-primary" style={{flex:1,padding:13}}><Icon name="plus" size={15}/> Create Ticket & Notify Sales Team</button>
          <button className="btn btn-secondary">Save as Draft</button>
        </div>
      </div>
    </div>
  </div>
);

const AdminReportsPage = () => {
  const [excelTab, setExcelTab] = useState(0);
  const sheets = ["Summary","Full Ticket Log","Engineer Performance","Warranty Analysis"];

  const chartBars = [
    {month:"Jul",val:32},{month:"Aug",val:28},{month:"Sep",val:41},{month:"Oct",val:35},{month:"Nov",val:52},{month:"Dec",val:47},
  ];
  const maxBar = Math.max(...chartBars.map(b=>b.val));

  return (
    <div className="page">
      <div className="section-header">
        <h2 className="display-font" style={{fontSize:28}}>REPORTS & ANALYTICS</h2>
        <button className="btn btn-primary" style={{gap:8}}>
          <Icon name="download" size={15}/> Download Excel Report
        </button>
      </div>

      <div className="kpi-grid" style={{marginBottom:20}}>
        {[["Total Tickets (Dec)",47,"kpi-amber"],["Warranty Claims",38,"kpi-green"],["Out of Warranty",9,"kpi-red"],["Avg Rating","4.7 ★","kpi-teal"]].map(([l,n,c]) => (
          <div key={l} className={`kpi-card ${c}`}>
            <div className="kpi-number display-font">{n}</div>
            <div className="kpi-label">{l}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Volume chart */}
        <div className="card">
          <div className="card-title display-font mb-4">TICKET VOLUME TREND</div>
          <div style={{display:"flex",alignItems:"flex-end",gap:12,height:160,padding:"0 8px"}}>
            {chartBars.map(b => (
              <div key={b.month} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                <span style={{fontSize:11,fontWeight:700,color:"var(--amber)"}}>{b.val}</span>
                <div style={{width:"100%",background:"var(--amber)",borderRadius:"4px 4px 0 0",height:`${(b.val/maxBar)*120}px`,transition:"height 0.8s ease",opacity:b.month==="Dec"?1:0.6}}/>
                <span style={{fontSize:11,color:"var(--text-muted)"}}>{b.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Device distribution */}
        <div className="card">
          <div className="card-title display-font mb-4">FAULT DISTRIBUTION BY DEVICE</div>
          {[["Neo Laptop",68,"var(--amber)"],["Neo Phone",21,"var(--teal)"],["Neo Tablet",8,"var(--purple)"],["Accessory",3,"var(--green)"]].map(([d,p,c]) => (
            <div key={d} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{fontSize:13}}>{d}</span>
                <span style={{fontSize:13,fontWeight:700,color:c}}>{p}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width:`${p}%`,background:c}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engineer performance */}
      <div className="card" style={{marginTop:16}}>
        <div className="card-title display-font mb-4">ENGINEER PERFORMANCE — DECEMBER 2024</div>
        <table className="data-table">
          <thead><tr><th>Engineer</th><th>Assigned</th><th>Resolved</th><th>Avg Resolution</th><th>Satisfaction</th><th>Status</th></tr></thead>
          <tbody>
            {[
              {name:"Brian Mutasa",assigned:14,resolved:12,avg:"19h",rating:"4.8 ★"},
              {name:"Farai Ncube",assigned:11,resolved:9,avg:"24h",rating:"4.5 ★"},
            ].map(e => (
              <tr key={e.name}>
                <td><div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:30,height:30,borderRadius:"50%",background:"rgba(16,185,129,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"var(--green)"}}>{e.name.charAt(0)}</div>
                  <span className="td-primary">{e.name}</span>
                </div></td>
                <td>{e.assigned}</td>
                <td style={{color:"var(--green)",fontWeight:700}}>{e.resolved}</td>
                <td>{e.avg}</td>
                <td style={{color:"var(--amber)",fontWeight:700}}>{e.rating}</td>
                <td><span className="badge badge-warranty">Active</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Excel preview */}
      <div className="card" style={{marginTop:16}}>
        <div className="card-title display-font mb-4">📊 EXCEL EXPORT PREVIEW</div>
        <div className="excel-preview">
          <div className="excel-tabs">
            {sheets.map((s,i) => (
              <div key={s} className={`excel-tab ${excelTab===i?"active":""}`} onClick={() => setExcelTab(i)}>📄 {s}</div>
            ))}
          </div>
          <div style={{padding:16,fontSize:12,color:"var(--text-secondary)"}}>
            {excelTab===0 && <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:12}}>
                {[["Total Tickets","47"],["Warranty Claims","38 (80.9%)"],["Out of Warranty","9 (19.1%)"],["Avg Resolution","22 hours"]].map(([k,v]) => (
                  <div key={k} style={{background:"var(--navy-light)",padding:"8px 12px",borderRadius:"var(--radius)"}}>
                    <div style={{fontSize:10,color:"var(--text-muted)",marginBottom:4}}>{k}</div>
                    <div style={{fontWeight:700,color:"var(--green)"}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{color:"var(--text-muted)",fontSize:11}}>Sheet 1 of 4 — Summary statistics for December 2024. Download to access all sheets.</div>
            </div>}
            {excelTab===1 && <div style={{overflowX:"auto"}}>
              <table style={{borderCollapse:"collapse",minWidth:700,fontSize:11}}>
                <thead><tr style={{background:"rgba(16,185,129,0.1)"}}>
                  {["Ticket ID","Date","Client","Device","Serial No.","Problem","Engineer","Status","Resolution Time","Rating"].map(h => (
                    <th key={h} style={{padding:"6px 10px",textAlign:"left",borderBottom:"1px solid var(--navy-border)",color:"var(--green)",fontWeight:600}}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {MOCK_TICKETS.slice(0,3).map(t => (
                    <tr key={t.id} style={{borderBottom:"1px solid var(--navy-border)"}}>
                      {[t.id,t.created,t.client,t.device.slice(0,12),t.serial,t.category,t.engineer,t.status,t.sla+"h",t.rating||"—"].map((v,i) => (
                        <td key={i} style={{padding:"6px 10px",color:"var(--text-secondary)"}}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>}
            {excelTab===2 && <div style={{color:"var(--text-muted)"}}>Engineer performance data — tickets assigned, resolved, average resolution times, and customer satisfaction scores.</div>}
            {excelTab===3 && <div style={{color:"var(--text-muted)"}}>Warranty analysis — warranty vs out-of-warranty breakdown, most common faults per device model, repeat offenders for manufacturing review.</div>}
          </div>
        </div>
        <button className="btn btn-success" style={{marginTop:12,gap:8}}>
          <Icon name="download" size={15}/> Download Full Excel Report (.xlsx)
        </button>
      </div>
    </div>
  );
};

const AdminAnnouncementsPage = () => (
  <div className="page">
    <div className="section-header">
      <h2 className="display-font" style={{fontSize:28}}>ANNOUNCEMENTS & NEWS</h2>
      <button className="btn btn-primary"><Icon name="plus" size={15}/> New Announcement</button>
    </div>
    <div className="grid-2">
      <div>
        {ANNOUNCEMENTS.map(a => (
          <div key={a.id} className="card mb-4" style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <span className="announcement-tag">{a.tag}</span>
              <span style={{fontSize:11,color:"var(--text-muted)"}}>{a.date}</span>
            </div>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:18,fontWeight:700,marginBottom:8}}>{a.title}</div>
            <div style={{fontSize:13,color:"var(--text-secondary)",lineHeight:1.6}}>{a.body}</div>
            <div style={{display:"flex",gap:8,marginTop:12}}>
              <button className="btn btn-ghost btn-sm" style={{fontSize:11}}>Edit</button>
              <button className="btn btn-danger btn-sm" style={{fontSize:11}}>Archive</button>
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{height:"fit-content"}}>
        <div className="card-title display-font mb-4">NEW ANNOUNCEMENT</div>
        <div className="form-group">
          <label className="form-label">Tag / Category</label>
          <select className="form-input form-select"><option>Product Update</option><option>Service Advisory</option><option>Maintenance Notice</option><option>Promotion</option></select>
        </div>
        <div className="form-group"><label className="form-label">Title</label><input className="form-input" placeholder="Announcement title..."/></div>
        <div className="form-group"><label className="form-label">Body</label><textarea className="form-input" placeholder="Announcement body text..." style={{minHeight:100}}/></div>
        <div className="form-group"><label className="form-label">Publish Date</label><input className="form-input" type="date"/></div>
        <button className="btn btn-primary btn-full"><Icon name="megaphone" size={15}/> Publish Announcement</button>
      </div>
    </div>
  </div>
);

// ============================================================
// ROOT APP
// ============================================================
export default function App() {
  const [page, setPage] = useState("landing");
  const [role, setRole] = useState(null);

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    const defaultPages = { client:"client-dashboard", sales:"sales-dashboard", engineer:"engineer-dashboard", admin:"admin-dashboard" };
    setPage(defaultPages[selectedRole] || "client-dashboard");
  };

  const handleLogout = () => { setRole(null); setPage("landing"); };

  // Public pages
  if (page === "landing") return <LandingPage onNavigate={setPage}/>;
  if (page === "login") return <LoginPage onNavigate={setPage} onLogin={handleLogin}/>;
  if (page === "register") return <RegisterPage onNavigate={setPage}/>;

  // Authenticated pages
  const pageComponents = {
    "client-dashboard": <ClientDashboard onNavigate={setPage}/>,
    "client-tickets": <ClientTicketsPage onNavigate={setPage}/>,
    "client-ticket-detail": <ClientTicketDetail/>,
    "client-selfhelp": <div className="page"><div className="card"><div className="card-title display-font mb-4">SELF-HELP HUB</div><p style={{color:"var(--text-secondary)"}}>Browse all troubleshooting guides or use the AI assistant from your dashboard.</p></div></div>,
    "sales-dashboard": <SalesDashboard onNavigate={setPage}/>,
    "sales-inbox": <SalesInboxPage/>,
    "sales-tickets": <AdminTicketsPage/>,
    "engineer-dashboard": <EngineerDashboard onNavigate={setPage}/>,
    "engineer-tickets": <EngineerTicketsPage onNavigate={setPage}/>,
    "admin-dashboard": <AdminDashboard onNavigate={setPage}/>,
    "admin-tickets": <AdminTicketsPage/>,
    "admin-assets": <AdminAssetsPage/>,
    "admin-users": <AdminUsersPage/>,
    "admin-create-ticket": <AdminCreateTicketPage/>,
    "admin-announcements": <AdminAnnouncementsPage/>,
    "admin-reports": <AdminReportsPage/>,
    "profile": <div className="page"><div className="card"><div className="card-title display-font mb-4">PROFILE SETTINGS</div><p style={{color:"var(--text-secondary)"}}>Manage your account details and password.</p></div></div>,
  };

  return (
    <AppShell role={role} currentPage={page} onNavigate={setPage} onLogout={handleLogout}>
      {pageComponents[page] || <div className="page"><div className="empty-state"><div className="empty-state-icon">🔍</div><p>Page not found</p></div></div>}
    </AppShell>
  );
}
