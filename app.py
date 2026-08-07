import streamlit as st
import streamlit.components.v1 as components

# 1. Streamlit Page Config
st.set_page_config(
    page_title="Chiron | Skyline Terminal Command",
    page_icon="✈️",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# 2. Complete Aesthetic HTML/CSS Dashboard Code
html_code = """
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Chiron — Skyline Terminal Command</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
  :root {
    --bg-sun: #faf6ee;
    --panel-bg: rgba(255, 253, 248, 0.82);
    --card-bg: #ffffff;
    --golden-base: #d97706;
    --golden-light: #fef3c7;
    --golden-accent: #b45309;
    --golden-glow: #f59e0b;
    --runway-cyan: #0d9488;
    --red-alert: #dc2626;
    --text-primary: #1e293b;
    --text-muted: #64748b;
    --border-golden: rgba(217, 119, 6, 0.22);
    --shadow-soft: 0 14px 30px -5px rgba(180, 83, 9, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03);
    --radius: 8px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  html, body {
    background-color: var(--bg-sun);
    color: var(--text-primary);
    font-family: 'Space Grotesk', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
  }

  /* Aesthetic Aviation & Cloud Background */
  .sky-bg {
    position: fixed;
    top: 0; left: 0; width: 100vw; height: 100vh;
    pointer-events: none;
    z-index: 0;
    background: 
      radial-gradient(circle at 10% 20%, rgba(254, 243, 199, 0.8) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(253, 230, 138, 0.4) 0%, transparent 50%),
      linear-gradient(180deg, #fffbf5 0%, #faf6ee 100%);
  }

  .cloud {
    position: fixed;
    background: rgba(255, 255, 255, 0.65);
    border-radius: 100px;
    filter: blur(12px);
    pointer-events: none;
    z-index: 0;
  }
  .cloud-1 { top: 5%; left: 5%; width: 380px; height: 110px; }
  .cloud-2 { top: 60%; right: -5%; width: 500px; height: 160px; }
  .cloud-3 { bottom: 10%; left: 15%; width: 420px; height: 120px; }

  .hero-airplane {
    position: fixed;
    right: 3%;
    top: 8%;
    width: 48vw;
    max-width: 720px;
    opacity: 0.06;
    pointer-events: none;
    z-index: 0;
    transform: rotate(-8deg);
  }

  .shell {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: 260px 1fr;
    min-height: 100vh;
  }

  .sidebar {
    background: var(--panel-bg);
    border-right: 1px solid var(--border-golden);
    backdrop-filter: blur(16px);
    padding: 32px 22px;
    display: flex;
    flex-direction: column;
    gap: 28px;
    box-shadow: var(--shadow-soft);
  }

  .brand { display: flex; align-items: center; gap: 12px; }
  .brand-mark {
    width: 42px; height: 42px;
    border: 2px solid var(--golden-base);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; color: var(--golden-base);
    background: #ffffff;
    box-shadow: 0 4px 14px rgba(217, 119, 6, 0.18);
  }
  .brand-text .name { font-family: 'Syne', sans-serif; font-size: 22px; letter-spacing: .08em; font-weight: 800; color: var(--golden-accent); }
  .brand-text .sub { font-size: 10.5px; color: var(--text-muted); letter-spacing: .06em; font-weight: 600; text-transform: uppercase; }

  .nav-group { display: flex; flex-direction: column; gap: 6px; }
  .nav-label { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: var(--golden-accent); letter-spacing: .14em; margin: 18px 0 6px 4px; }
  
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    border-radius: var(--radius); font-size: 13.5px; font-weight: 500;
    color: var(--text-muted); cursor: pointer; border-left: 3px solid transparent;
    transition: all .2s ease;
  }
  .nav-item:hover { background: var(--golden-light); color: var(--golden-accent); }
  .nav-item.active { background: #ffffff; color: var(--golden-accent); border-left-color: var(--golden-base); box-shadow: 0 4px 12px rgba(0,0,0,0.03); font-weight: 600; }
  .nav-item .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

  .side-card {
    margin-top: auto;
    background: #ffffff;
    border: 1px solid var(--border-golden);
    border-radius: var(--radius);
    padding: 16px; font-size: 12.5px;
    display: flex; flex-direction: column; gap: 10px;
    box-shadow: 0 4px 14px rgba(217, 119, 6, 0.06);
  }
  .side-row { display: flex; justify-content: space-between; color: var(--text-muted); }
  .side-row b { color: var(--text-primary); font-weight: 600; }

  .led { display: inline-flex; align-items: center; gap: 6px; color: var(--runway-cyan); font-weight: 700; }
  .led::before {
    content: ''; width: 8px; height: 8px; border-radius: 50%;
    background: var(--runway-cyan); box-shadow: 0 0 8px var(--runway-cyan);
  }

  .main { padding: 36px 42px 60px; }

  .headline { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; margin-bottom: 26px; }
  .headline h1 { font-family: 'Syne', sans-serif; font-size: 32px; letter-spacing: -.01em; font-weight: 700; color: #0f172a; }
  .headline p { color: var(--text-muted); font-size: 14.5px; margin-top: 4px; }
  
  .badge {
    font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700;
    color: var(--golden-accent); border: 1px solid var(--golden-base);
    padding: 6px 14px; border-radius: 20px; letter-spacing: .06em;
    background: var(--golden-light); box-shadow: 0 2px 8px rgba(217, 119, 6, 0.1);
  }

  .stat-panel {
    position: relative; overflow: hidden;
    border: 1px solid var(--border-golden);
    border-radius: var(--radius);
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(12px);
    padding: 26px 30px; margin-bottom: 30px;
    box-shadow: var(--shadow-soft);
  }

  .stats { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; z-index: 2; }
  .stat { padding: 0 24px; border-left: 1px dashed rgba(217, 119, 6, 0.25); }
  .stat:first-child { border-left: none; padding-left: 0; }
  
  .stat .label { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: var(--golden-accent); letter-spacing: .12em; text-transform: uppercase; margin-bottom: 10px; }
  
  .flap-row { display: flex; gap: 4px; }
  .flap {
    font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 26px; line-height: 1;
    background: #1e293b; color: #fbbf24; border: 1px solid #0f172a;
    border-radius: 4px; padding: 6px 6px; min-width: 24px; text-align: center;
    box-shadow: inset 0 -8px 10px -6px rgba(255,255,255,0.15), 0 3px 6px rgba(0,0,0,0.15);
  }
  
  .stat .delta { font-size: 12px; font-weight: 600; margin-top: 10px; color: var(--runway-cyan); }
  .stat .delta.down { color: var(--red-alert); }

  .grid { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 24px; align-items: start; }
  @media (max-width: 1080px) { .grid { grid-template-columns: 1fr; } .shell { grid-template-columns: 1fr; } .sidebar { display: none; } }

  .panel {
    background: var(--panel-bg);
    border: 1px solid var(--border-golden);
    border-radius: var(--radius);
    padding: 24px;
    box-shadow: var(--shadow-soft);
    backdrop-filter: blur(12px);
  }
  .panel h2 {
    font-family: 'Syne', sans-serif; font-size: 15px; letter-spacing: .12em; text-transform: uppercase;
    color: var(--golden-accent); margin-bottom: 20px; display: flex; align-items: center; gap: 8px; font-weight: 700;
  }
  .panel h2::before { content: ''; width: 4px; height: 16px; background: var(--golden-base); border-radius: 2px; }

  .ticket {
    position: relative; background: var(--card-bg);
    border: 1px solid rgba(217, 119, 6, 0.15); border-left: 4px solid var(--golden-glow);
    border-radius: var(--radius); padding: 16px; margin-bottom: 14px; cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.02);
    transition: all .2s ease;
  }
  .ticket:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(217, 119, 6, 0.12); border-color: var(--border-golden); }
  .ticket.high { border-left-color: var(--red-alert); }
  .ticket.high .pill { background: #fef2f2; color: var(--red-alert); border-color: rgba(220, 38, 38, 0.3); }
  
  .ticket .pill {
    font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 700; letter-spacing: .1em; padding: 3px 8px; border-radius: 20px;
    border: 1px solid var(--border-golden); color: var(--golden-accent); background: var(--golden-light); display: inline-block; margin-bottom: 10px;
  }
  .ticket .claim-id { font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
  .ticket .meta { font-size: 12.5px; color: var(--text-muted); margin-bottom: 12px; }
  
  .sla-row { display: flex; align-items: center; justify-content: space-between; background: #faf8f5; padding: 8px 10px; border-radius: 4px; border: 1px solid rgba(217,119,6,0.08); }
  .sla-label { font-size: 10px; font-weight: 700; color: var(--text-muted); letter-spacing: .08em; }
  .countdown { display: flex; gap: 2px; }
  .countdown .flap.small { font-size: 13px; padding: 2px 4px; min-width: 14px; background: #0f172a; color: #38bdf8; }
  .ticket.high .countdown .flap.small { color: #f87171; }

  .passenger-row { display: flex; justify-content: space-between; font-size: 14px; font-weight: 600; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px dashed var(--border-golden); }
  .passenger-row div span { display: block; font-size: 10.5px; color: var(--text-muted); letter-spacing: .08em; margin-bottom: 3px; font-weight: 500; }

  .gauge-wrap { display: flex; align-items: center; gap: 18px; margin-bottom: 20px; background: var(--golden-light); padding: 14px 16px; border-radius: var(--radius); border: 1px solid var(--border-golden); }
  .gauge-num { font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: var(--golden-accent); }
  .gauge-cap { font-size: 9.5px; font-weight: 700; color: var(--golden-accent); letter-spacing: .1em; margin-top: 2px; }

  .disclosure {
    border: 1px solid var(--border-golden); border-radius: var(--radius); margin-bottom: 12px; overflow: hidden; background: #ffffff;
  }
  .disclosure summary {
    list-style: none; cursor: pointer; padding: 14px 16px; font-size: 13.5px; font-weight: 600; display: flex; justify-content: space-between; align-items: center; color: var(--text-primary);
  }
  .disclosure summary::-webkit-details-marker { display: none; }
  .disclosure summary::after { content: '+'; color: var(--golden-base); font-size: 16px; font-weight: 700; }
  .disclosure[open] summary::after { content: '–'; }
  .disclosure .body { padding: 0 16px 14px; font-size: 13px; color: var(--text-muted); line-height: 1.6; border-top: 1px solid #f8fafc; }
  .disclosure .body b { color: var(--text-primary); }
  .cite { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--golden-accent); margin-top: 6px; display: block; font-weight: 600; }

  .payout { text-align: center; padding: 22px 12px; border: 1px solid var(--border-golden); border-radius: var(--radius); background: #ffffff; margin-bottom: 20px; box-shadow: inset 0 2px 6px rgba(0,0,0,0.02); }
  .payout .label { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: var(--golden-accent); letter-spacing: .12em; margin-bottom: 6px; }
  .payout .amount { font-family: 'JetBrains Mono', monospace; font-size: 42px; font-weight: 700; color: #0f172a; }
  .payout .dep { font-size: 12px; font-weight: 600; color: var(--red-alert); margin-top: 6px; }

  .btn {
    width: 100%; padding: 14px 16px; border-radius: var(--radius); font-size: 14px; font-weight: 600;
    border: 1px solid var(--border-golden); background: #ffffff; color: var(--text-primary); cursor: pointer;
    margin-bottom: 12px; transition: all .15s ease;
    font-family: 'Space Grotesk', sans-serif; letter-spacing: .01em;
    box-shadow: 0 2px 4px rgba(0,0,0,0.03);
  }
  .btn:active { transform: scale(.98); }
  .btn.primary { background: linear-gradient(135deg, var(--golden-glow) 0%, var(--golden-base) 100%); color: #ffffff; border: none; box-shadow: 0 4px 14px rgba(217, 119, 6, 0.32); }
  .btn.primary:hover { background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%); }
  .btn.ghost:hover { border-color: var(--golden-base); color: var(--golden-accent); background: var(--golden-light); }
  .btn.danger:hover { border-color: var(--red-alert); color: var(--red-alert); background: #fef2f2; }

  .toast {
    position: fixed; bottom: 28px; right: 28px; background: #0f172a; border: 1px solid var(--golden-base);
    color: #ffffff; padding: 14px 22px; border-radius: var(--radius); font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 12px;
    box-shadow: 0 12px 32px rgba(0,0,0,0.22); transform: translateY(20px); opacity: 0; pointer-events: none;
    transition: all .25s cubic-bezier(0.16, 1, 0.3, 1); z-index: 50;
  }
  .toast.show { transform: translateY(0); opacity: 1; }
  .toast .tick { width: 22px; height: 22px; border-radius: 50%; background: var(--golden-glow); color: #000000; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; flex-shrink: 0; }
</style>
</head>
<body>

<div class="sky-bg"></div>
<div class="cloud cloud-1"></div>
<div class="cloud cloud-2"></div>
<div class="cloud cloud-3"></div>

<svg class="hero-airplane" viewBox="0 0 512 512" fill="none" stroke="#d97706" stroke-width="6">
  <path d="M256 32L210 192H64L32 224L176 272L128 384L80 400L96 448L192 416L256 480L320 416L416 448L432 400L384 384L336 272L480 224L448 192H302L256 32Z"/>
</svg>

<div class="shell">
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">✈</div>
      <div class="brand-text">
        <div class="name">CHIRON</div>
        <div class="sub">Skyline Terminal Command</div>
      </div>
    </div>

    <div>
      <div class="nav-label">OPERATIONS</div>
      <div class="nav-group">
        <div class="nav-item active"><span class="dot"></span> Claims Queue</div>
        <div class="nav-item"><span class="dot"></span> Fraud Audit</div>
        <div class="nav-item"><span class="dot"></span> Policy Index</div>
        <div class="nav-item"><span class="dot"></span> Audit Log</div>
      </div>
      <div class="nav-label">SYSTEM</div>
      <div class="nav-group">
        <div class="nav-item"><span class="dot"></span> Agent Health</div>
        <div class="nav-item"><span class="dot"></span> Settings</div>
      </div>
    </div>

    <div class="side-card">
      <div class="side-row"><span>Role</span><b>Ground Manager</b></div>
      <div class="side-row"><span>Terminal</span><b>DEL T3 · Gate 14</b></div>
      <div class="side-row"><span>ADLC Status</span><span class="led">ONLINE</span></div>
      <div class="side-row"><span>Active Timers</span><b>2 Claims</b></div>
    </div>
  </aside>

  <main class="main">
    <div class="headline">
      <div>
        <h1>Airport Ground Operations</h1>
        <p>Live baggage fraud detection &amp; HITL settlement queue</p>
      </div>
      <div class="badge">✈ SKYLINE COMMAND ACTIVE</div>
    </div>

    <section class="stat-panel">
      <div class="stats">
        <div class="stat">
          <div class="label">Total Claims Today</div>
          <div class="flap-row" data-flap="142"></div>
          <div class="delta">▲ 12% vs yesterday</div>
        </div>
        <div class="stat">
          <div class="label">Avg SLA Resolution</div>
          <div class="flap-row" data-flap="8.4m"></div>
          <div class="delta">▼ 1.2m faster</div>
        </div>
        <div class="stat">
          <div class="label">Flagged High Risk</div>
          <div class="flap-row" data-flap="0004"></div>
          <div class="delta down">2 urgent</div>
        </div>
        <div class="stat">
          <div class="label">AI Confidence</div>
          <div class="flap-row" data-flap="96.2"></div>
          <div class="delta">▲ 0.8%</div>
        </div>
      </div>
    </section>

    <div class="grid">
      <section class="panel">
        <h2>Claims Queue</h2>

        <div class="ticket high" data-mins="12">
          <span class="pill">HIGH PRIORITY</span>
          <div class="claim-id">CLAIM #C-8829</div>
          <div class="meta">PNR X7B99Q &nbsp;·&nbsp; Flight AI-102</div>
          <div class="sla-row">
            <span class="sla-label">SLA REMAINING</span>
            <div class="countdown" data-countdown="720"></div>
          </div>
        </div>

        <div class="ticket" data-mins="45">
          <span class="pill">NORMAL</span>
          <div class="claim-id">CLAIM #C-8830</div>
          <div class="meta">PNR Y2A11Z &nbsp;·&nbsp; Flight 6E-204</div>
          <div class="sla-row">
            <span class="sla-label">SLA REMAINING</span>
            <div class="countdown" data-countdown="2700"></div>
          </div>
        </div>

        <div class="ticket" data-mins="118">
          <span class="pill">NORMAL</span>
          <div class="claim-id">CLAIM #C-8831</div>
          <div class="meta">PNR L4T02M &nbsp;·&nbsp; Flight UK-955</div>
          <div class="sla-row">
            <span class="sla-label">SLA REMAINING</span>
            <div class="countdown" data-countdown="7080"></div>
          </div>
        </div>
      </section>

      <section class="panel">
        <h2>Evidence &amp; Risk Audit</h2>

        <div class="passenger-row">
          <div><span>PASSENGER</span>Supriya</div>
          <div><span>BAG TAG</span>BGG-009211</div>
        </div>

        <div class="gauge-wrap">
          <div>
            <div class="gauge-num">45%</div>
            <div class="gauge-cap">FRAUD PROBABILITY</div>
          </div>
          <div style="flex:1; font-size:12px; color: var(--text-primary); border-left: 1px dashed var(--border-golden); padding-left: 14px;">
            <b style="color: var(--golden-accent);">Medium Risk.</b> Valuation within normal bounds but flagged for route history variance.
          </div>
        </div>

        <details class="disclosure" open>
          <summary>Policy Citation — Agent 3</summary>
          <div class="body">
            <b>Matched Clause:</b> Section 4.2.1 — Wheel &amp; Handle Damage Cap $150
            <span class="cite">Retrieval confidence 0.94 · Baggage_Policy_v3.2.pdf</span>
          </div>
        </details>

        <details class="disclosure">
          <summary>Baggage Visual Inspection</summary>
          <div class="body">
            Visual AI match: moderate scuffing detected on wheel assembly. Structural shell intact. No prior tampering found.
          </div>
        </details>
      </section>

      <section class="panel">
        <h2>Action Hub · HITL</h2>

        <div class="payout">
          <div class="label">AI RECOMMENDED PAYOUT</div>
          <div class="amount">$138.00</div>
          <div class="dep">− Depreciation adjustment $12.00</div>
        </div>

        <button class="btn primary" id="approveBtn">Approve payout</button>
        <button class="btn ghost" id="editBtn">Edit payout amount</button>
        <button class="btn danger" id="rejectBtn">Reject claim</button>
      </section>
    </div>
  </main>
</div>

<div class="toast" id="toast">
  <span class="tick">✓</span>
  <span id="toastMsg">Claim approved successfully.</span>
</div>

<script>
  function buildFlaps(container, finalText, small){
    const chars = finalText.split('');
    chars.forEach((ch, i)=>{
      const el = document.createElement('div');
      el.className = 'flap' + (small ? ' small' : '');
      el.textContent = '0';
      container.appendChild(el);
      let ticks = 6 + i*2;
      const glyphs = '0123456789.%m';
      const interval = setInterval(()=>{
        if(ticks <= 0){
          el.textContent = ch;
          clearInterval(interval);
        } else {
          el.textContent = glyphs[Math.floor(Math.random()*glyphs.length)];
          ticks--;
        }
      }, 40);
    });
  }
  
  document.querySelectorAll('[data-flap]').forEach(el=>{
    buildFlaps(el, el.getAttribute('data-flap'), false);
  });

  function formatMMSS(totalSeconds){
    const m = Math.floor(totalSeconds/60).toString().padStart(2,'0');
    const s = Math.floor(totalSeconds%60).toString().padStart(2,'0');
    return m + ':' + s;
  }
  
  document.querySelectorAll('[data-countdown]').forEach(el=>{
    let remaining = parseInt(el.getAttribute('data-countdown'), 10);
    buildFlaps(el, formatMMSS(remaining), true);
    setInterval(()=>{
      remaining = Math.max(0, remaining - 1);
      const text = formatMMSS(remaining);
      const flaps = el.querySelectorAll('.flap');
      text.split('').forEach((ch, i)=>{ if(flaps[i]) flaps[i].textContent = ch; });
    }, 1000);
  });

  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  
  function fireToast(msg){
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(()=> toast.classList.remove('show'), 2800);
  }

  document.getElementById('approveBtn').addEventListener('click', ()=> fireToast('Claim #C-8829 approved — payout released.'));
  document.getElementById('editBtn').addEventListener('click', ()=> fireToast('Payout amount unlocked for manual edit.'));
  document.getElementById('rejectBtn').addEventListener('click', ()=> fireToast('Claim #C-8829 rejected — logging reason.'));

  document.querySelectorAll('.ticket').forEach(t=>{
    t.addEventListener('click', ()=> fireToast('Loaded ' + t.querySelector('.claim-id').textContent + ' into Evidence panel.'));
  });
</script>

</body>
</html>
"""

# 3. Render HTML with Full Height
components.html(html_code, height=950, scrolling=True)