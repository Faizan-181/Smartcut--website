import { useState, useEffect, useRef } from "react";
import {
  Phone, MapPin, Clock, Star, Menu, X,
  MessageCircle, Navigation, Calendar, CheckCircle,
  Award, Users, Shield, Zap, Instagram, Facebook,
  Youtube, Quote, Scissors, Sparkles, Gem, Heart
} from "lucide-react";

/* ─── TOKENS ─────────────────────────────────────────── */
const C = {
  cream:"#FAF7F2", cream2:"#F0EAE0", cream3:"#E2D9CE",
  green:"#183828", greenM:"#2A5E44", greenL:"#E6EFE9",
  terra:"#C25A38", ink:"#0F0E0C", stone:"#6B6257", mist:"#A89E94",
};

/* ══════════════════════════════════════════════════════
   SVG LOGO COMPONENT
══════════════════════════════════════════════════════ */
function ScissorsMark({ fg = "#FAF7F2", size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <line x1="14" y1="12" x2="4"  y2="2"  stroke={fg} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="14" y1="12" x2="24" y2="2"  stroke={fg} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="14" cy="12" r="1.7" fill={fg}/>
      <line x1="14" y1="12" x2="8"  y2="20" stroke={fg} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="6.5" cy="23.5" r="3.5" stroke={fg} strokeWidth="1.8" fill="none"/>
      <line x1="14" y1="12" x2="20" y2="20" stroke={fg} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="21.5" cy="23.5" r="3.5" stroke={fg} strokeWidth="1.8" fill="none"/>
    </svg>
  );
}

function Logo({ onDark = false }) {
  const bg    = onDark ? "rgba(250,247,242,.1)" : C.green;
  const fg    = C.cream;
  const text  = onDark ? C.cream : C.ink;
  const bdr   = onDark ? "1px solid rgba(250,247,242,.18)" : "none";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ width:40, height:40, borderRadius:9, background:bg, border:bdr, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, position:"relative", overflow:"hidden", boxShadow: onDark?"none":"0 2px 12px rgba(24,56,40,.25)" }}>
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:C.terra }}/>
        <ScissorsMark fg={fg} size={22}/>
      </div>
      <div>
        <div style={{ fontFamily:"'Cormorant Garant',serif", fontSize:17, fontWeight:700, color:text, letterSpacing:1.5, textTransform:"uppercase", lineHeight:1.05 }}>Smartcut</div>
        <div style={{ fontSize:8.5, letterSpacing:3.5, textTransform:"uppercase", color:C.terra, fontWeight:700, marginTop:2, fontFamily:"'Jost',sans-serif" }}>Men Salon · Faisalabad</div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   VISUAL CARD — CSS-based image panels (no external URLs)
══════════════════════════════════════════════════════ */
const THEMES = [
  { bg:"linear-gradient(145deg,#0D1A10 0%,#1C3422 100%)", accent:"rgba(42,94,68,.6)",   symbol:"✂",  label:"HAIRCUT"   },
  { bg:"linear-gradient(145deg,#1C1208 0%,#2C1E10 100%)", accent:"rgba(90,60,30,.5)",   symbol:"—",  label:"BEARD"     },
  { bg:"linear-gradient(145deg,#08101C 0%,#101C30 100%)", accent:"rgba(30,60,100,.5)",  symbol:"〜", label:"STYLING"   },
  { bg:"linear-gradient(145deg,#0C1A0E 0%,#162618 100%)", accent:"rgba(34,80,46,.5)",   symbol:"○",  label:"GROOMING"  },
  { bg:"linear-gradient(145deg,#1A1408 0%,#28200E 100%)", accent:"rgba(80,60,20,.5)",   symbol:"◆",  label:"PACKAGE"   },
  { bg:"linear-gradient(145deg,#1E0C06 0%,#2E140A 100%)", accent:"rgba(194,90,56,.35)", symbol:"✦",  label:"EID DEAL"  },
];

function VisualCard({ idx = 0, height = 200, children, style = {} }) {
  const t = THEMES[idx % THEMES.length];
  return (
    <div style={{ height, background:t.bg, position:"relative", overflow:"hidden", ...style }}>
      {/* Diagonal stripe pattern */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.018) 0px,rgba(255,255,255,.018) 1px,transparent 1px,transparent 14px)" }}/>
      {/* Radial glow */}
      <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 70% 70% at 30% 50%, ${t.accent} 0%, transparent 100%)` }}/>
      {/* Giant watermark SC */}
      <div style={{ position:"absolute", right:-12, bottom:-28, fontSize:130, fontWeight:800, color:"rgba(255,255,255,.03)", fontFamily:"'Cormorant Garant',serif", lineHeight:1, userSelect:"none", pointerEvents:"none" }}>SC</div>
      {/* Label */}
      <div style={{ position:"absolute", top:14, left:16, fontSize:10, fontWeight:700, letterSpacing:3.5, textTransform:"uppercase", color:"rgba(250,247,242,.4)", fontFamily:"'Jost',sans-serif" }}>{t.label}</div>
      {/* Main symbol */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ fontSize:64, color:"rgba(250,247,242,.07)", lineHeight:1, userSelect:"none" }}>{t.symbol}</div>
      </div>
      {children}
    </div>
  );
}

/* Hero visual panel (right side) */
function HeroVisual() {
  return (
    <div style={{ width:"100%", height:"100%", background:"linear-gradient(160deg,#0A0E0C 0%,#101A12 40%,#080C08 100%)", position:"relative", overflow:"hidden" }}>
      {/* Grid lines */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(250,247,242,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(250,247,242,.03) 1px,transparent 1px)", backgroundSize:"48px 48px" }}/>
      {/* Green glow centre */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 65% 65% at 50% 45%, rgba(24,56,40,.7) 0%, transparent 70%)" }}/>
      {/* Large decorative scissors */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ opacity:.12 }}>
          <ScissorsMark fg="#FAF7F2" size={240}/>
        </div>
      </div>
      {/* Bottom info card */}
      <div style={{ position:"absolute", bottom:32, left:32, right:32, background:"rgba(250,247,242,.06)", border:"1px solid rgba(250,247,242,.1)", backdropFilter:"blur(12px)", borderRadius:16, padding:"20px 22px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div>
            <div style={{ fontFamily:"'Cormorant Garant',serif", fontSize:18, fontWeight:600, color:C.cream }}>Batala Colony Branch</div>
            <div style={{ fontSize:12, color:"rgba(250,247,242,.5)", marginTop:3 }}>Faisalabad, Pakistan</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ display:"flex", alignItems:"center", gap:5, justifyContent:"flex-end" }}>
              <Star size={16} fill={C.terra} stroke="none"/>
              <span style={{ fontFamily:"'Cormorant Garant',serif", fontSize:26, fontWeight:600, color:C.terra }}>4.7</span>
            </div>
            <div style={{ fontSize:11, color:"rgba(250,247,242,.4)" }}>432 reviews</div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[
            [<MapPin size={12}/>, "22A Batala Colony Main Blvd, beside Punjab College"],
            [<Clock size={12}/>, "Open Now — Closes 1:00 AM"],
            [<Phone size={12}/>, "0301 1271122"],
          ].map(([icon, text], i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:9, fontSize:12, color:"rgba(250,247,242,.55)" }}>
              <span style={{ color:"rgba(194,90,56,.8)", flexShrink:0 }}>{icon}</span>{text}
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:10, marginTop:16 }}>
          <a href="tel:03011271122" style={{ flex:1, padding:"9px 14px", borderRadius:8, background:C.terra, color:"#fff", fontFamily:"'Jost',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6, textDecoration:"none" }}>
            <Phone size={13}/> Call Now
          </a>
          <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" style={{ flex:1, padding:"9px 14px", borderRadius:8, background:"rgba(250,247,242,.08)", border:"1px solid rgba(250,247,242,.15)", color:C.cream, fontFamily:"'Jost',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6, textDecoration:"none" }}>
            <Navigation size={13}/> Directions
          </a>
        </div>
      </div>
      {/* Corner logo watermark */}
      <div style={{ position:"absolute", top:28, right:28, opacity:.25 }}>
        <ScissorsMark fg="#FAF7F2" size={36}/>
      </div>
    </div>
  );
}

/* Gallery visual panels */
const GAL_THEMES = [
  { bg:"linear-gradient(135deg,#0D1A10,#1C3422)", title:"Precision Cuts", sub:"Expert barbers" },
  { bg:"linear-gradient(135deg,#1C1208,#2C1E10)", title:"Beard Styling", sub:"Sharp & clean" },
  { bg:"linear-gradient(135deg,#08101C,#101C30)", title:"Hair Styling",   sub:"Modern looks" },
  { bg:"linear-gradient(135deg,#0C1A0E,#162618)", title:"Hygienic Env.", sub:"Fresh tools" },
  { bg:"linear-gradient(135deg,#1A1408,#28200E)", title:"Full Packages",  sub:"Best value" },
  { bg:"linear-gradient(135deg,#1E0C06,#2E140A)", title:"Eid Specials",   sub:"Look your best" },
];

function GalPanel({ idx, height = 220, wide = false }) {
  const t = GAL_THEMES[idx % GAL_THEMES.length];
  return (
    <div style={{ height, background:t.bg, borderRadius:12, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.015) 0px,rgba(255,255,255,.015) 1px,transparent 1px,transparent 14px)" }}/>
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"20px 18px", background:"linear-gradient(to top,rgba(0,0,0,.65) 0%,transparent 100%)" }}>
        <div style={{ fontFamily:"'Cormorant Garant',serif", fontSize: wide ? 20 : 16, fontWeight:600, color:C.cream }}>{t.title}</div>
        <div style={{ fontSize:11, color:"rgba(250,247,242,.55)", marginTop:3, letterSpacing:.5 }}>{t.sub}</div>
      </div>
      <div style={{ position:"absolute", top:14, right:14 }}>
        <ScissorsMark fg="rgba(250,247,242,.12)" size={28}/>
      </div>
    </div>
  );
}

/* Location map panel */
function MapPanel() {
  return (
    <div style={{ height:420, background:"linear-gradient(145deg,#0D1A10 0%,#142010 100%)", borderRadius:20, position:"relative", overflow:"hidden" }}>
      {/* Grid */}
      <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(rgba(42,94,68,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(42,94,68,.18) 1px,transparent 1px)`, backgroundSize:"44px 44px" }}/>
      {/* Roads */}
      <div style={{ position:"absolute", top:"47%", left:0, right:0, height:34, background:"rgba(42,94,68,.12)", borderTop:"1px solid rgba(42,94,68,.25)", borderBottom:"1px solid rgba(42,94,68,.25)" }}/>
      <div style={{ position:"absolute", left:"32%", top:0, bottom:0, width:28, background:"rgba(42,94,68,.08)", borderLeft:"1px solid rgba(42,94,68,.2)", borderRight:"1px solid rgba(42,94,68,.2)" }}/>
      {/* Glow at pin */}
      <div style={{ position:"absolute", top:"38%", left:"38%", width:80, height:80, background:"radial-gradient(circle,rgba(194,90,56,.45) 0%,transparent 70%)", borderRadius:"50%", transform:"translate(-50%,-50%)" }}/>
      {/* Pin */}
      <div style={{ position:"absolute", top:"38%", left:"38%", transform:"translate(-50%,-50%)", display:"flex", flexDirection:"column", alignItems:"center" }}>
        <div style={{ width:44, height:44, borderRadius:"50%", background:C.green, border:`3px solid ${C.terra}`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 20px rgba(0,0,0,.5)" }}>
          <MapPin size={20} color={C.cream}/>
        </div>
        <div style={{ width:2, height:16, background:C.terra, marginTop:2 }}/>
        <div style={{ width:8, height:8, borderRadius:"50%", background:C.terra, opacity:.6 }}/>
      </div>
      {/* Info overlay */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"28px 28px", background:"linear-gradient(to top,rgba(8,14,8,.95) 0%,transparent 100%)" }}>
        <div style={{ fontFamily:"'Cormorant Garant',serif", fontSize:22, fontWeight:600, color:C.cream, marginBottom:8 }}>Batala Colony Branch</div>
        <p style={{ fontSize:13, color:"rgba(250,247,242,.6)", lineHeight:1.7, marginBottom:18 }}>
          22 A Batala Colony Main Boulevard,<br/>Satayana Rd, beside Punjab College,<br/>Faisalabad, 54000
        </p>
        <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank"
          style={{ padding:"11px 22px", borderRadius:9, background:C.terra, color:"#fff", fontFamily:"'Jost',sans-serif", fontWeight:600, fontSize:14, display:"inline-flex", alignItems:"center", gap:7, textDecoration:"none" }}>
          <Navigation size={15}/> Open in Google Maps
        </a>
      </div>
      {/* Rating badge */}
      <div style={{ position:"absolute", top:18, right:18, background:"rgba(8,14,8,.8)", backdropFilter:"blur(8px)", borderRadius:12, padding:"10px 14px", display:"flex", alignItems:"center", gap:7, border:"1px solid rgba(42,94,68,.3)" }}>
        <Star size={15} fill={C.terra} stroke="none"/>
        <span style={{ fontFamily:"'Cormorant Garant',serif", fontSize:20, fontWeight:600, color:C.cream }}>4.7</span>
      </div>
    </div>
  );
}

/* Contact panel visual */
function ContactVisual() {
  return (
    <div style={{ height:200, background:"linear-gradient(145deg,#0A1A0C,#162414)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 14px)" }}/>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 80% 80% at 50% 60%, rgba(24,56,40,.6) 0%, transparent 100%)" }}/>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ opacity:.18 }}><ScissorsMark fg="#FAF7F2" size={120}/></div>
      </div>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Logo onDark/>
      </div>
    </div>
  );
}

/* ─── CSS ─────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garant:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Jost',sans-serif;background:${C.cream};color:${C.ink};overflow-x:hidden;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-track{background:${C.cream};}::-webkit-scrollbar-thumb{background:${C.green};}

@keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes ticker{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}

.h1{opacity:0;animation:fadeUp .85s ease .05s forwards;}
.h2{opacity:0;animation:fadeUp .85s ease .2s forwards;}
.h3{opacity:0;animation:fadeUp .85s ease .35s forwards;}
.h4{opacity:0;animation:fadeUp .85s ease .5s forwards;}
.h5{opacity:0;animation:fadeIn 1s ease .65s forwards;}
.reveal{opacity:0;transform:translateY(20px);transition:opacity .65s ease,transform .65s ease;}
.reveal.in{opacity:1;transform:none;}

.disp{font-family:'Cormorant Garant',serif;}
.italic{font-family:'Cormorant Garant',serif;font-style:italic;}

.btn-ink{background:${C.ink};color:${C.cream};font-family:'Jost',sans-serif;font-weight:600;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-ink:hover{background:${C.green};transform:translateY(-2px);box-shadow:0 10px 28px rgba(24,56,40,.25);}
.btn-green{background:${C.green};color:${C.cream};font-family:'Jost',sans-serif;font-weight:600;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-green:hover{background:${C.greenM};transform:translateY(-2px);}
.btn-out{background:transparent;color:${C.ink};font-family:'Jost',sans-serif;font-weight:600;border:1.5px solid ${C.ink};cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-out:hover{background:${C.ink};color:${C.cream};transform:translateY(-2px);}
.btn-outw{background:transparent;color:${C.cream};font-family:'Jost',sans-serif;font-weight:600;border:1.5px solid rgba(250,247,242,.3);cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-outw:hover{background:rgba(250,247,242,.1);border-color:${C.cream};}
.btn-terra{background:${C.terra};color:#fff;font-family:'Jost',sans-serif;font-weight:600;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-terra:hover{background:#a84a2c;transform:translateY(-2px);}
.btn-wapp{background:#22C55E;color:#fff;font-family:'Jost',sans-serif;font-weight:600;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:all .25s;}
.btn-wapp:hover{background:#16A34A;}

.nav-a{color:${C.stone};font-size:13px;font-weight:500;text-decoration:none;background:none;border:none;cursor:pointer;font-family:'Jost',sans-serif;letter-spacing:.5px;text-transform:uppercase;transition:color .2s;padding:0;}
.nav-a:hover{color:${C.ink};}

.fi{background:#fff;border:1.5px solid ${C.cream3};color:${C.ink};font-family:'Jost',sans-serif;width:100%;padding:12px 16px;border-radius:8px;font-size:15px;transition:border-color .25s;-webkit-appearance:none;appearance:none;}
.fi:focus{outline:none;border-color:${C.green};}
.fi::placeholder{color:${C.mist};}
select.fi option{background:#fff;}

.svc-card{background:#fff;border:1px solid ${C.cream3};border-radius:14px;overflow:hidden;transition:all .3s;}
.svc-card:hover{transform:translateY(-5px);box-shadow:0 20px 48px rgba(24,56,40,.1);}
.svc-card:hover .vc-inner{transform:scale(1.03);}
.vc-inner{transition:transform .5s ease;}

.rev-card{background:#fff;border:1px solid ${C.cream3};border-radius:14px;padding:26px;transition:box-shadow .3s;}
.rev-card:hover{box-shadow:0 10px 32px rgba(17,17,9,.07);}

.why-card{background:#fff;border:1px solid ${C.cream3};border-radius:12px;padding:24px;transition:all .3s;}
.why-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(17,17,9,.07);}

.off-card{border-radius:16px;overflow:hidden;transition:transform .3s;}
.off-card:hover{transform:translateY(-4px);}

.gal-item{transition:transform .3s;border-radius:12px;overflow:hidden;}
.gal-item:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.2);}

.ticker{display:inline-flex;white-space:nowrap;animation:ticker 28s linear infinite;}
.ticker:hover{animation-play-state:paused;}

.stat-n{font-family:'Cormorant Garant',serif;font-size:clamp(44px,6vw,80px);font-weight:600;line-height:1;color:${C.green};}
.slbl{font-size:11px;font-weight:700;letter-spacing:3.5px;text-transform:uppercase;color:${C.terra};font-family:'Jost',sans-serif;}
.bign{font-family:'Cormorant Garant',serif;font-size:clamp(48px,8vw,96px);font-weight:700;color:transparent;-webkit-text-stroke:1.5px ${C.cream3};line-height:1;user-select:none;}
.ibox{width:44px;height:44px;border-radius:10px;background:${C.greenL};display:flex;align-items:center;justify-content:center;color:${C.green};flex-shrink:0;}

/* Hero */
.hero-right{position:absolute;right:0;top:0;bottom:0;width:46%;}
.hero-mask{position:absolute;left:0;top:0;bottom:0;width:56%;background:linear-gradient(to right,${C.cream} 55%,transparent 100%);}

/* Mob bar */
.mob-bar{position:fixed;bottom:0;left:0;right:0;z-index:999;background:${C.ink};display:none;grid-template-columns:1fr 1fr 1fr 1fr;}
.mob-btn{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px 12px;font-size:10px;font-weight:700;font-family:'Jost',sans-serif;text-decoration:none;border:none;cursor:pointer;text-transform:uppercase;transition:opacity .15s;}
.mob-btn:active{opacity:.65;}

/* ════════ RESPONSIVE ════════ */
@media(max-width:1024px){
  .col-3{grid-template-columns:1fr 1fr!important;}
  .why-top{grid-template-columns:1fr 1fr!important;}
  .why-bot{grid-template-columns:1fr 1fr!important;}
  .gal-top{grid-template-columns:1fr 1fr!important;}
  .gal-bot{grid-template-columns:1fr 1fr!important;}
  .off-grid{grid-template-columns:1fr 1fr!important;}
  .footer-g{grid-template-columns:1fr 1fr!important;}
}

@media(max-width:767px){
  body{padding-bottom:72px!important;}
  .mob-bar{display:grid!important;}
  .dsk{display:none!important;}
  .mob-only{display:flex!important;}
  .hero-right{display:none!important;}
  .hero-mask{display:none!important;}
  .hero-left{padding-right:0!important;max-width:100%!important;}
  .hero-mob-bg{display:block!important;}
  .two-col,.col-3,.why-top,.why-bot,.form-split{grid-template-columns:1fr!important;}
  .svc-grid{grid-template-columns:1fr 1fr!important;}
  .gal-top{grid-template-columns:1fr 1fr!important;}
  .gal-bot{grid-template-columns:1fr 1fr!important;}
  .off-grid{grid-template-columns:1fr!important;}
  .col-4{grid-template-columns:1fr 1fr!important;}
  .footer-g{grid-template-columns:1fr!important;}
  .form-2{grid-template-columns:1fr!important;}
  .cta-r a,.cta-r button{width:100%!important;justify-content:center!important;}
  .pad96{padding-top:64px!important;padding-bottom:64px!important;}
  .trust-divider{display:none!important;}
  .trust-row{flex-wrap:wrap!important;gap:12px!important;}
  .h1-big{font-size:36px!important;}
}

@media(max-width:480px){
  .svc-grid{grid-template-columns:1fr!important;}
  .gal-top{grid-template-columns:1fr!important;}
  .h1-big{font-size:32px!important;}
}

.mob-only{display:none!important;}
`;

/* ─── Stars ──────────────────────────────────────────── */
const Stars = ({ n = 5, sz = 14, col = "#C25A38" }) => (
  <span style={{ display:"inline-flex", gap:2 }}>
    {Array.from({ length: n }).map((_, i) => <Star key={i} size={sz} fill={col} stroke="none"/>)}
  </span>
);

/* ─── Reveal ─────────────────────────────────────────── */
function Reveal({ children, delay = 0, style = {}, className = "" }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.07 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${vis?"in":""} ${className}`} style={{ transitionDelay:`${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ─── Section Header ─────────────────────────────────── */
function SH({ num, label, title, sub, light = false }) {
  return (
    <Reveal>
      <div style={{ marginBottom:52 }}>
        <div style={{ display:"flex", alignItems:"flex-end", gap:18, marginBottom:14 }}>
          <span className="bign" style={{ WebkitTextStroke: light ? "1.5px rgba(250,247,242,.2)" : undefined }}>{num}</span>
          <div style={{ paddingBottom:6 }}>
            <div className="slbl" style={{ color: light ? "rgba(250,247,242,.5)" : C.terra, marginBottom:6 }}>{label}</div>
            <h2 className="disp" style={{ fontSize:"clamp(28px,4vw,44px)", fontWeight:600, lineHeight:1.05, color: light ? C.cream : C.ink }}>{title}</h2>
          </div>
        </div>
        {sub && <p style={{ fontSize:15.5, color: light ? "rgba(250,247,242,.58)" : C.stone, maxWidth:500, lineHeight:1.8 }}>{sub}</p>}
      </div>
    </Reveal>
  );
}

/* ─── Data ───────────────────────────────────────────── */
const SVCS = [
  { n:"01", t:"Men's Haircut",       d:"Precision cuts tailored to your face shape, lifestyle, and personal style by our trained professionals.", tag:"Popular" },
  { n:"02", t:"Beard Trim & Styling",d:"Crisp beard shaping and sculpting for a polished, sharp, confident look." },
  { n:"03", t:"Hair Styling",        d:"Modern styling for daily grooming, events, interviews, and every special occasion." },
  { n:"04", t:"Face Grooming",       d:"Refreshing facial care treatments for a clean and well-groomed finish." },
  { n:"05", t:"Grooming Packages",   d:"Full-service combos for the complete grooming experience at excellent value.", tag:"Value" },
  { n:"06", t:"Eid Grooming Deals",  d:"Seasonal specials to look your absolute best for Eid and every celebration.", tag:"Seasonal" },
];

const WHY = [
  { icon:<Star size={18}/>,   t:"4.7★ Google Rating",  d:"Verified by 432+ returning customers who trust our consistent quality." },
  { icon:<Shield size={18}/>, t:"Hygienic Environment", d:"Premium sanitisation at every station — fresh tools for every client." },
  { icon:<Zap size={18}/>,    t:"Affordable Pricing",   d:"Luxury-grade grooming without the luxury price. Quality for every budget." },
  { icon:<Clock size={18}/>,  t:"Open Until 1 AM",      d:"Late-night convenience designed for working professionals and students." },
  { icon:<MapPin size={18}/>, t:"Prime Location",       d:"Batala Colony Main Boulevard beside Punjab College — easy to reach." },
  { icon:<Award size={18}/>,  t:"Professional Staff",   d:"300+ trained professionals across 20 branches delivering excellence." },
];

const REVIEWS = [
  { n:"Usman A.",   t:"2 weeks ago",  s:"Professional staff and clean environment. Great haircut experience. Highly recommend in Faisalabad." },
  { n:"Ali Hassan", t:"1 month ago",  s:"Best men's salon in Batala Colony. Recommended for haircut and beard styling. Very clean and friendly." },
  { n:"Bilal K.",   t:"3 weeks ago",  s:"Good service, economical prices, comfortable setup. The barber understood exactly what I wanted." },
  { n:"Hamza R.",   t:"5 weeks ago",  s:"Found near Punjab College. Clean, hygienic, professional. Great beard trim and reasonable pricing." },
  { n:"Zain M.",    t:"2 months ago", s:"One of the best grooming experiences in Faisalabad. Open late — great for working people." },
  { n:"Tariq S.",   t:"6 weeks ago",  s:"Amazing! Skilled barbers, clean environment, good prices. This is my go-to salon now." },
];

const NAV = ["services","offers","reviews","location","contact"];

/* ══════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════ */
export default function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setSc] = useState(false);
  const [submitted, setSub] = useState(false);
  const [form, setForm] = useState({ name:"", phone:"", service:"", datetime:"", message:"" });

  useEffect(() => {
    const fn = () => setSc(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go  = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); };
  const chg = (e)  => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const sub = (e)  => { e.preventDefault(); setSub(true); };

  return (
    <div style={{ fontFamily:"'Jost',sans-serif", background:C.cream, color:C.ink, minHeight:"100vh" }}>
      <style>{CSS}</style>

      {/* ── HEADER ── */}
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, background: scrolled ? "rgba(250,247,242,.97)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? `1px solid ${C.cream3}` : "none", transition:"all .35s" }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:68 }}>
          <button onClick={() => go("home")} style={{ background:"none", border:"none", cursor:"pointer", padding:0 }}>
            <Logo />
          </button>
          <nav className="dsk" style={{ display:"flex", gap:30, alignItems:"center" }}>
            {NAV.map(n => <button key={n} onClick={() => go(n)} className="nav-a" style={{ textTransform:"capitalize" }}>{n.charAt(0).toUpperCase()+n.slice(1)}</button>)}
          </nav>
          <div className="dsk" style={{ display:"flex", gap:10 }}>
            <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" className="btn-out" style={{ padding:"8px 18px", borderRadius:7, fontSize:13 }}>
              <Navigation size={14}/> Directions
            </a>
            <a href="tel:03011271122" className="btn-green" style={{ padding:"8px 20px", borderRadius:7, fontSize:13 }}>
              <Phone size={14}/> Call Now
            </a>
          </div>
          <div className="mob-only" style={{ gap:10, alignItems:"center" }}>
            <a href="tel:03011271122" className="btn-green" style={{ padding:"8px 14px", borderRadius:7, fontSize:13 }}>
              <Phone size={14}/> Call
            </a>
            <button onClick={() => setMenu(p => !p)} style={{ background:"none", border:"none", color:C.ink, cursor:"pointer", padding:4, display:"flex" }}>
              {menu ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU ── */}
      {menu && (
        <div style={{ position:"fixed", inset:0, zIndex:190, background:C.green, display:"flex", flexDirection:"column", padding:"88px 28px 40px", overflowY:"auto" }}>
          <div style={{ marginBottom:28 }}><Logo onDark/></div>
          <div className="italic" style={{ fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"rgba(250,247,242,.4)", marginBottom:20 }}>Navigation</div>
          {["home",...NAV].map(item => (
            <button key={item} onClick={() => go(item)} style={{ background:"none", border:"none", borderBottom:"1px solid rgba(250,247,242,.1)", color:C.cream, fontSize:26, fontWeight:600, fontFamily:"'Cormorant Garant',serif", padding:"14px 0", textAlign:"left", cursor:"pointer", textTransform:"capitalize" }}>
              {item.charAt(0).toUpperCase()+item.slice(1)}
            </button>
          ))}
          <div style={{ marginTop:32, display:"flex", flexDirection:"column", gap:12 }}>
            <a href="tel:03011271122" className="btn-terra" style={{ padding:"14px 24px", borderRadius:10, fontSize:16, justifyContent:"center" }}><Phone size={18}/> Call: 0301 1271122</a>
            <a href="https://wa.me/923011271122" target="_blank" className="btn-wapp" style={{ padding:"14px 24px", borderRadius:10, fontSize:16, justifyContent:"center" }}><MessageCircle size={18}/> WhatsApp Us</a>
            <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" className="btn-outw" style={{ padding:"14px 24px", borderRadius:10, fontSize:16, justifyContent:"center" }}><Navigation size={18}/> Get Directions</a>
          </div>
        </div>
      )}

      {/* ══ HERO ══ */}
      <section id="home" style={{ minHeight:"100vh", position:"relative", display:"flex", alignItems:"center", background:C.cream, paddingTop:68, overflow:"hidden" }}>
        {/* Right panel — CSS visual (always works, no external image needed) */}
        <div className="hero-right"><HeroVisual/></div>
        <div className="hero-mask"/>

        {/* Mobile: dark bg */}
        <div className="hero-mob-bg" style={{ display:"none", position:"absolute", inset:0, background:"linear-gradient(160deg,#0A0E0C 0%,#101A12 60%,#080C08 100%)", zIndex:0 }}/>
        <div className="hero-mob-bg" style={{ display:"none", position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(250,247,242,.0) 60%,${C.cream} 100%)", zIndex:1 }}/>

        <div style={{ maxWidth:1240, margin:"0 auto", padding:"72px 24px", width:"100%", position:"relative", zIndex:2 }}>
          <div className="hero-left" style={{ maxWidth:580 }}>
            <div className="h1" style={{ marginBottom:18 }}>
              <span style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"5px 14px", background:C.greenL, border:`1px solid rgba(24,56,40,.14)`, borderRadius:100, fontSize:12, fontWeight:600, color:C.green, letterSpacing:.3 }}>
                <span style={{ width:7, height:7, borderRadius:"50%", background:C.greenM }}/>
                Faisalabad's Trusted Men's Salon
              </span>
            </div>
            <h1 className="disp h2 h1-big" style={{ fontSize:"clamp(36px,5.5vw,70px)", fontWeight:600, lineHeight:1.0, marginBottom:6, color:C.ink }}>Look Sharp.</h1>
            <h1 className="italic h3 h1-big" style={{ fontSize:"clamp(36px,5.5vw,70px)", fontWeight:400, lineHeight:1.0, marginBottom:6, color:C.green }}>Feel Confident.</h1>
            <h1 className="disp h2 h1-big" style={{ fontSize:"clamp(36px,5.5vw,70px)", fontWeight:600, lineHeight:1.0, marginBottom:26, color:C.ink }}>Visit Smartcut.</h1>
            <p className="h3" style={{ fontSize:16, color:C.stone, lineHeight:1.8, marginBottom:28, maxWidth:460 }}>
              Professional men's grooming in a hygienic, luxury environment at economical prices — beside Punjab College, Batala Colony, Faisalabad.
            </p>
            <div className="h4 trust-row" style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:16, marginBottom:32, paddingBottom:28, borderBottom:`1px solid ${C.cream3}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <Stars n={5} sz={14} col={C.terra}/>
                <span className="disp" style={{ fontSize:21, fontWeight:600, color:C.terra }}>4.7</span>
                <span style={{ fontSize:13, color:C.mist }}>/ 432 reviews</span>
              </div>
              <div className="trust-divider" style={{ width:1, height:22, background:C.cream3 }}/>
              <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:C.stone }}><Clock size={13} color={C.greenM}/> Open Until 1 AM</div>
              <div className="trust-divider" style={{ width:1, height:22, background:C.cream3 }}/>
              <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:C.stone }}><Award size={13} color={C.greenM}/> 20 Branches · 300+ Staff</div>
            </div>
            <div className="h5 cta-r" style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
              <a href="tel:03011271122" className="btn-ink" style={{ padding:"14px 26px", borderRadius:9, fontSize:15 }}><Phone size={17}/> Call: 0301 1271122</a>
              <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" className="btn-out" style={{ padding:"14px 20px", borderRadius:9, fontSize:15 }}><Navigation size={17}/> Directions</a>
              <button onClick={() => go("contact")} className="btn-out" style={{ padding:"14px 20px", borderRadius:9, fontSize:15 }}><Calendar size={17}/> Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ background:C.ink, padding:"13px 0", overflow:"hidden" }}>
        <div className="ticker">
          {[0,1].map(ri => (
            <div key={ri} style={{ display:"inline-flex", alignItems:"center" }}>
              {["Premium Grooming","Hygienic Environment","Open Until 1 AM","20 Branches","4.7 Stars","Batala Colony","Professional Staff","Economical Prices","Best in Faisalabad"].map((t,i) => (
                <div key={i} style={{ display:"inline-flex", alignItems:"center" }}>
                  <span style={{ fontSize:11.5, fontWeight:600, letterSpacing:2.5, textTransform:"uppercase", color:C.cream2, whiteSpace:"nowrap", padding:"0 24px" }}>{t}</span>
                  <span style={{ color:C.terra }}>✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.cream3}` }}>
        <Reveal>
          <div className="col-4" style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px", display:"grid", gridTemplateColumns:"repeat(4,1fr)", textAlign:"center" }}>
            {[["4.7★","Google Rating"],["432+","Verified Reviews"],["20","Branches"],["300+","Team Members"]].map(([v,l],i) => (
              <div key={l} style={{ padding:"28px 16px", borderRight: i<3?`1px solid ${C.cream3}`:"none" }}>
                <div className="stat-n">{v}</div>
                <div style={{ fontSize:12, color:C.mist, marginTop:6, letterSpacing:.5, textTransform:"uppercase", fontWeight:500 }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ══ SERVICES ══ */}
      <section id="services" className="pad96" style={{ padding:"96px 0", background:C.cream }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="01" label="What We Offer" title="Professional Grooming Services" sub="Expert grooming for every style, occasion, and lifestyle — delivered with precision and care." />
          <div className="svc-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {SVCS.map((s, i) => (
              <Reveal key={s.n} delay={i * 65}>
                <div className="svc-card" style={{ height:"100%", display:"flex", flexDirection:"column" }}>
                  <div className="vc-inner">
                    <VisualCard idx={i} height={190}>
                      <div style={{ position:"absolute", top:12, right:12 }}>
                        {s.tag && <span style={{ background:C.terra, color:"#fff", fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:100, letterSpacing:1, textTransform:"uppercase" }}>{s.tag}</span>}
                      </div>
                    </VisualCard>
                  </div>
                  <div style={{ padding:"22px 22px 24px", flex:1, display:"flex", flexDirection:"column" }}>
                    <div style={{ fontSize:11, fontWeight:700, color:C.mist, letterSpacing:2.5, marginBottom:6 }}>{s.n}</div>
                    <h3 className="disp" style={{ fontSize:20, fontWeight:600, marginBottom:8 }}>{s.t}</h3>
                    <p style={{ fontSize:14, color:C.stone, lineHeight:1.75, marginBottom:18, flex:1 }}>{s.d}</p>
                    <a href="tel:03011271122" className="btn-out" style={{ padding:"9px 16px", borderRadius:7, fontSize:13, alignSelf:"flex-start" }}><Phone size={13}/> Ask for Price</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section className="pad96" style={{ padding:"0 0 96px", background:C.cream }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <Reveal style={{ marginBottom:24 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:12 }}>
              <div>
                <div className="slbl" style={{ marginBottom:8 }}>Our Gallery</div>
                <h3 className="disp" style={{ fontSize:"clamp(22px,3.5vw,34px)", fontWeight:600 }}>Inside Smartcut Men Salon</h3>
              </div>
              <a href="tel:03011271122" className="btn-green" style={{ padding:"10px 22px", borderRadius:8, fontSize:14 }}><Phone size={14}/> Call to Book</a>
            </div>
          </Reveal>
          <div className="gal-top" style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr 1fr", gap:12, marginBottom:12 }}>
            <Reveal delay={0}><div className="gal-item"><GalPanel idx={0} height={320} wide/></div></Reveal>
            <Reveal delay={80}><div className="gal-item"><GalPanel idx={1} height={320}/></div></Reveal>
            <Reveal delay={160}><div className="gal-item"><GalPanel idx={2} height={320}/></div></Reveal>
          </div>
          <div className="gal-bot" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1.6fr", gap:12 }}>
            <Reveal delay={0}><div className="gal-item"><GalPanel idx={3} height={180}/></div></Reveal>
            <Reveal delay={80}><div className="gal-item"><GalPanel idx={4} height={180}/></div></Reveal>
            <Reveal delay={160}><div className="gal-item"><GalPanel idx={5} height={180} wide/></div></Reveal>
          </div>
        </div>
      </section>

      {/* ══ OFFERS ══ */}
      <section id="offers" className="pad96" style={{ padding:"96px 0", background:C.green }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="02" label="Limited Time" title="Latest Haircut & Grooming Offers" light sub="Exclusive promotions for Faisalabad customers. Call to confirm pricing and availability." />
          <div className="off-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:22, marginBottom:28 }}>
            {[
              { tag:"Most Popular", title:"Eid Grooming Deal",  desc:"Full grooming package — haircut, beard styling & face grooming at a special festive price.", idx:0, feat:false },
              { tag:"Limited Time", title:"Haircut Offer",      desc:"Professional men's haircut at our special offer price. Feb 16 – Dec 31. Book your slot now.",   idx:2, feat:true  },
              { tag:"For Students", title:"Student Discount",   desc:"Exclusive deals for students near Punjab College. Show your ID for special pricing on select services.", idx:4, feat:false },
            ].map((o) => (
              <Reveal key={o.title}>
                <div className="off-card" style={{ background: o.feat ? C.terra : "rgba(250,247,242,.06)", border: o.feat?"none":"1px solid rgba(250,247,242,.11)", height:"100%", display:"flex", flexDirection:"column" }}>
                  <VisualCard idx={o.idx} height={180}>
                    <div style={{ position:"absolute", inset:0, background:`linear-gradient(to top, ${o.feat?C.terra:C.green} 30%, transparent 100%)` }}/>
                    <span style={{ position:"absolute", bottom:14, left:16, background:"rgba(255,255,255,.2)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:100, letterSpacing:1, textTransform:"uppercase" }}>{o.tag}</span>
                  </VisualCard>
                  <div style={{ padding:"24px 26px 28px", flex:1, display:"flex", flexDirection:"column" }}>
                    <h3 className="disp" style={{ fontSize:24, fontWeight:600, color:C.cream, marginBottom:10, lineHeight:1.1 }}>{o.title}</h3>
                    <p style={{ fontSize:14, color: o.feat?"rgba(250,247,242,.82)":"rgba(250,247,242,.56)", lineHeight:1.8, marginBottom:22, flex:1 }}>{o.desc}</p>
                    <a href="tel:03011271122" className={o.feat?"btn-ink":"btn-outw"} style={{ padding:"11px 22px", borderRadius:8, fontSize:14, justifyContent:"center" }}>
                      <Phone size={14}/> {o.feat?"Claim Offer":"Ask About Offer"}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal><p style={{ fontSize:12, color:"rgba(250,247,242,.3)", textAlign:"center", letterSpacing:.5 }}>* Offers may vary. Call <a href="tel:03011271122" style={{ color:"rgba(250,247,242,.55)", textDecoration:"none", fontWeight:600 }}>0301 1271122</a> to confirm.</p></Reveal>
        </div>
      </section>

      {/* ══ WHY CHOOSE ══ */}
      <section className="pad96" style={{ padding:"96px 0", background:C.cream2 }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="03" label="Why Smartcut" title="Why Men in Faisalabad Choose Us" sub="Pakistan's fastest-growing salon brand — built on trust, hygiene, and professional grooming." />
          <div className="why-top" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:16, marginBottom:16 }}>
            <Reveal>
              <div style={{ background:C.green, borderRadius:16, overflow:"hidden", position:"relative", minHeight:260 }}>
                {/* CSS barbershop visual */}
                <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 16px)" }}/>
                <div style={{ position:"absolute", right:-10, bottom:-20, opacity:.06 }}><ScissorsMark fg="#FAF7F2" size={180}/></div>
                <div style={{ position:"relative", zIndex:1, padding:32 }}>
                  <div className="stat-n" style={{ color:C.terra }}>4.7</div>
                  <Stars n={5} sz={20} col={C.terra}/>
                  <p className="italic" style={{ fontSize:20, fontWeight:400, color:C.cream, marginTop:16, lineHeight:1.5 }}>
                    "Trusted by 432+ verified customers who return for our consistent quality."
                  </p>
                </div>
              </div>
            </Reveal>
            {[WHY[1],WHY[2]].map((item,i) => (
              <Reveal key={item.t} delay={i*70}>
                <div className="why-card" style={{ height:"100%" }}>
                  <div className="ibox" style={{ marginBottom:14 }}>{item.icon}</div>
                  <h3 style={{ fontSize:16, fontWeight:600, marginBottom:8 }}>{item.t}</h3>
                  <p style={{ fontSize:14, color:C.stone, lineHeight:1.7 }}>{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="why-bot" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 2fr", gap:16 }}>
            {[WHY[3],WHY[4]].map((item,i) => (
              <Reveal key={item.t} delay={i*60}>
                <div className="why-card" style={{ height:"100%" }}>
                  <div className="ibox" style={{ marginBottom:14 }}>{item.icon}</div>
                  <h3 style={{ fontSize:16, fontWeight:600, marginBottom:8 }}>{item.t}</h3>
                  <p style={{ fontSize:14, color:C.stone, lineHeight:1.7 }}>{item.d}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={120}>
              <div style={{ background:C.terra, borderRadius:16, padding:32, display:"flex", alignItems:"center", gap:28, height:"100%", overflow:"hidden", position:"relative" }}>
                <div style={{ position:"absolute", right:-10, bottom:-10, opacity:.1 }}><ScissorsMark fg="#fff" size={120}/></div>
                <div style={{ flex:1, position:"relative", zIndex:1 }}>
                  <div className="ibox" style={{ background:"rgba(255,255,255,.2)", marginBottom:14 }}><Award size={20} color="#fff"/></div>
                  <h3 style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:8 }}>Professional Staff</h3>
                  <p style={{ fontSize:13.5, color:"rgba(255,255,255,.72)", lineHeight:1.7 }}>300+ trained grooming experts across 20 national branches delivering excellence every day.</p>
                </div>
                <div style={{ textAlign:"center", position:"relative", zIndex:1, flexShrink:0 }}>
                  <div className="disp" style={{ fontSize:"clamp(52px,5vw,72px)", fontWeight:600, color:"rgba(255,255,255,.9)", lineHeight:1 }}>20</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,.5)", letterSpacing:2, textTransform:"uppercase", marginTop:4 }}>Branches</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ REVIEWS ══ */}
      <section id="reviews" className="pad96" style={{ padding:"96px 0", background:C.cream }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="04" label="Customer Reviews" title="Rated 4.7 Stars by Local Customers" sub="Real reviews from real customers in Faisalabad — verified on Google." />
          <div className="col-3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}>
            {REVIEWS.map((r,i) => (
              <Reveal key={i} delay={i*55}>
                <div className="rev-card">
                  <div style={{ color:C.terra, marginBottom:12, opacity:.45 }}><Quote size={18}/></div>
                  <p style={{ fontSize:14.5, color:C.stone, lineHeight:1.8, marginBottom:20, fontStyle:"italic" }}>"{r.s}"</p>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:38, height:38, borderRadius:"50%", background:C.greenL, border:`1px solid ${C.cream3}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:C.green }}>{r.n.charAt(0)}</div>
                      <div>
                        <div style={{ fontWeight:600, fontSize:14 }}>{r.n}</div>
                        <div style={{ fontSize:11, color:C.mist }}>{r.t}</div>
                      </div>
                    </div>
                    <Stars n={5} sz={12} col={C.terra}/>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="cta-r" style={{ display:"flex", justifyContent:"center", gap:14, marginTop:44, flexWrap:"wrap" }}>
              <a href="https://search.google.com/local/reviews?placeid=smartcut" target="_blank" className="btn-out" style={{ padding:"12px 26px", borderRadius:8, fontSize:15 }}><Star size={15}/> Read Reviews on Google</a>
              <a href="tel:03011271122" className="btn-green" style={{ padding:"12px 26px", borderRadius:8, fontSize:15 }}><Calendar size={15}/> Call to Book</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ LOCATION ══ */}
      <section id="location" className="pad96" style={{ padding:"96px 0", background:"#fff" }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="05" label="Find Us" title="Visit Smartcut in Batala Colony" sub="Batala Colony Main Boulevard beside Punjab College — easy to find, easy to park." />
          <div className="two-col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:36, alignItems:"start" }}>
            <Reveal><MapPanel/></Reveal>
            <Reveal delay={110}>
              <div>
                {[
                  { icon:<MapPin size={18}/>,  label:"Address",  value:"22 A Batala Colony Main Boulevard, Satayana Rd, beside Punjab College, Faisalabad 54000" },
                  { icon:<Clock size={18}/>,   label:"Hours",    value:"Open Daily — Closes at 1:00 AM" },
                  { icon:<Phone size={18}/>,   label:"Phone",    value:"0301 1271122", link:"tel:03011271122" },
                  { icon:<MapPin size={18}/>,  label:"Landmark", value:"Beside Punjab College on Batala Colony Main Boulevard" },
                ].map((info) => (
                  <div key={info.label} style={{ display:"flex", gap:14, padding:"20px 0", borderBottom:`1px solid ${C.cream3}` }}>
                    <div className="ibox" style={{ width:44, height:44, flexShrink:0 }}>{info.icon}</div>
                    <div>
                      <div style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:C.mist, marginBottom:5 }}>{info.label}</div>
                      {info.link
                        ? <a href={info.link} style={{ fontSize:18, fontWeight:600, color:C.green, textDecoration:"none" }}>{info.value}</a>
                        : <div style={{ fontSize:15, color:C.ink, lineHeight:1.6 }}>{info.value}</div>}
                    </div>
                  </div>
                ))}
                <div className="cta-r" style={{ display:"flex", gap:12, marginTop:26, flexWrap:"wrap" }}>
                  <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" className="btn-ink" style={{ padding:"12px 22px", borderRadius:8, fontSize:14 }}><Navigation size={15}/> Get Directions</a>
                  <a href="tel:03011271122" className="btn-out" style={{ padding:"12px 22px", borderRadius:8, fontSize:14 }}><Phone size={15}/> Call Before Visiting</a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="pad96" style={{ padding:"96px 0", background:C.cream2 }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <SH num="06" label="Book Now" title="Request an Appointment" sub="Fill in your details and we'll confirm your appointment. Or call us directly." />
          <div className="form-split" style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:36, alignItems:"start" }}>
            <Reveal>
              <div style={{ background:C.green, borderRadius:20, overflow:"hidden" }}>
                <ContactVisual/>
                <div style={{ padding:32 }}>
                  <div className="italic" style={{ fontSize:26, fontWeight:400, color:C.cream, lineHeight:1.35, marginBottom:18 }}>"Ready for a fresh look?"</div>
                  <p style={{ fontSize:14, color:"rgba(250,247,242,.6)", lineHeight:1.8, marginBottom:28 }}>Call Smartcut Men Salon today or fill the form. Our team will confirm your appointment shortly.</p>
                  <a href="tel:03011271122" className="btn-terra" style={{ padding:"13px 22px", borderRadius:8, fontSize:15, width:"100%", justifyContent:"center", marginBottom:12 }}><Phone size={17}/> Call: 0301 1271122</a>
                  <a href="https://wa.me/923011271122" target="_blank" className="btn-wapp" style={{ padding:"13px 22px", borderRadius:8, fontSize:15, width:"100%", justifyContent:"center" }}><MessageCircle size={17}/> WhatsApp Us</a>
                  <div style={{ marginTop:24, paddingTop:20, borderTop:"1px solid rgba(250,247,242,.1)", display:"flex", flexDirection:"column", gap:10 }}>
                    {[[<Clock size={13}/>, "Open Daily — Closes 1:00 AM"],[<MapPin size={13}/>, "Batala Colony, Faisalabad"]].map(([icon, text],i) => (
                      <div key={i} style={{ display:"flex", gap:9, alignItems:"center", fontSize:13, color:"rgba(250,247,242,.42)" }}>{icon}{text}</div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              {submitted ? (
                <div style={{ background:"#fff", borderRadius:20, padding:"52px 36px", textAlign:"center", border:`1px solid ${C.cream3}` }}>
                  <div style={{ width:70, height:70, borderRadius:"50%", background:C.greenL, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}><CheckCircle size={32} color={C.green}/></div>
                  <h3 className="disp" style={{ fontSize:28, fontWeight:600, marginBottom:12, color:C.green }}>Appointment Requested!</h3>
                  <p style={{ color:C.stone, fontSize:16, marginBottom:28 }}>Smartcut will contact you shortly to confirm your booking.</p>
                  <a href="tel:03011271122" className="btn-green" style={{ padding:"13px 28px", borderRadius:8, fontSize:15, display:"inline-flex" }}><Phone size={16}/> Or Call Directly</a>
                </div>
              ) : (
                <div style={{ background:"#fff", borderRadius:20, padding:36, border:`1px solid ${C.cream3}` }}>
                  <div className="form-2" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                    {[{n:"name",ph:"Your name",lbl:"Full Name",type:"text"},{n:"phone",ph:"0301 XXXXXXX",lbl:"Phone Number",type:"tel"}].map(f => (
                      <div key={f.n}>
                        <label style={{ display:"block", fontSize:10.5, fontWeight:700, color:C.mist, marginBottom:7, letterSpacing:2, textTransform:"uppercase" }}>{f.lbl}</label>
                        <input name={f.n} value={form[f.n]} onChange={chg} placeholder={f.ph} className="fi" type={f.type}/>
                      </div>
                    ))}
                  </div>
                  <div className="form-2" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                    <div>
                      <label style={{ display:"block", fontSize:10.5, fontWeight:700, color:C.mist, marginBottom:7, letterSpacing:2, textTransform:"uppercase" }}>Service</label>
                      <select name="service" value={form.service} onChange={chg} className="fi">
                        <option value="">Select service...</option>
                        {["Men's Haircut","Beard Trim & Styling","Hair Styling","Face Grooming","Grooming Package","Eid Deal"].map(s=><option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ display:"block", fontSize:10.5, fontWeight:700, color:C.mist, marginBottom:7, letterSpacing:2, textTransform:"uppercase" }}>Date & Time</label>
                      <input name="datetime" value={form.datetime} onChange={chg} type="datetime-local" className="fi"/>
                    </div>
                  </div>
                  <div style={{ marginBottom:24 }}>
                    <label style={{ display:"block", fontSize:10.5, fontWeight:700, color:C.mist, marginBottom:7, letterSpacing:2, textTransform:"uppercase" }}>Message (Optional)</label>
                    <textarea name="message" value={form.message} onChange={chg} placeholder="Special requests or questions..." className="fi" rows={4} style={{ resize:"vertical", minHeight:96 }}/>
                  </div>
                  <button onClick={sub} className="btn-green" style={{ width:"100%", padding:"15px 24px", borderRadius:9, fontSize:16, justifyContent:"center" }}><Calendar size={18}/> Submit Appointment Request</button>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background:C.ink, padding:"56px 0 32px" }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px" }}>
          <div className="footer-g" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:48 }}>
            <div>
              <div style={{ marginBottom:18 }}><Logo onDark/></div>
              <p style={{ fontSize:13.5, color:"rgba(250,247,242,.32)", lineHeight:1.75, maxWidth:280, marginBottom:22 }}>Smartcut Men Salon Faisalabad provides men's haircuts, beard styling, grooming services, and haircut offers near Batala Colony, Satayana Road, and Punjab College Faisalabad.</p>
              <div style={{ display:"flex", gap:8 }}>
                {[[<Facebook size={15}/>,"Facebook"],[<Instagram size={15}/>,"Instagram"],[<Youtube size={15}/>,"YouTube"]].map(([icon,lbl]) => (
                  <a key={lbl} href="#" aria-label={lbl} style={{ width:34, height:34, borderRadius:7, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(250,247,242,.35)", textDecoration:"none" }}>{icon}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:C.mist, marginBottom:18 }}>Quick Links</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {NAV.map(item => <button key={item} onClick={() => go(item)} className="nav-a" style={{ color:"rgba(250,247,242,.3)", textAlign:"left", textTransform:"capitalize", padding:0, fontSize:14 }}>{item.charAt(0).toUpperCase()+item.slice(1)}</button>)}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:C.mist, marginBottom:18 }}>Services</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {["Men's Haircut","Beard Trim","Hair Styling","Face Grooming","Eid Deals"].map(s => <span key={s} style={{ fontSize:14, color:"rgba(250,247,242,.28)" }}>{s}</span>)}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:C.mist, marginBottom:18 }}>Contact</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {[
                  [<MapPin size={13}/>, "22A Batala Colony Main Blvd, beside Punjab College, Faisalabad", null],
                  [<Phone size={13}/>,  "0301 1271122", "tel:03011271122"],
                  [<Clock size={13}/>,  "Open until 1:00 AM daily", null],
                ].map(([icon, text, link]) => (
                  <div key={text} style={{ display:"flex", gap:9, alignItems:"flex-start" }}>
                    <span style={{ color:C.greenM, flexShrink:0, marginTop:1 }}>{icon}</span>
                    {link ? <a href={link} style={{ fontSize:13, color:C.greenM, textDecoration:"none", fontWeight:600 }}>{text}</a>
                           : <span style={{ fontSize:13, color:"rgba(250,247,242,.27)", lineHeight:1.65 }}>{text}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:28, marginBottom:20, display:"flex", justifyContent:"center" }}><Logo onDark/></div>
          <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
            <p style={{ fontSize:12, color:"rgba(255,255,255,.14)" }}>© 2025 Smartcut Men Salon Faisalabad. All rights reserved.</p>
            <p style={{ fontSize:11, color:"rgba(255,255,255,.1)" }}>Men's Salon · Faisalabad · Batala Colony · Satayana Road</p>
          </div>
        </div>
      </footer>

      {/* ══ MOBILE STICKY BAR ══ */}
      <div className="mob-bar">
        <a href="tel:03011271122" className="mob-btn" style={{ background:C.green, color:C.cream }}><Phone size={21}/><span>Call</span></a>
        <a href="https://wa.me/923011271122" target="_blank" className="mob-btn" style={{ background:"#22C55E", color:"#fff" }}><MessageCircle size={21}/><span>WhatsApp</span></a>
        <a href="https://maps.google.com/?q=22+A+Batala+Colony+Faisalabad" target="_blank" className="mob-btn" style={{ background:"rgba(255,255,255,.07)", color:"rgba(250,247,242,.7)" }}><Navigation size={21}/><span>Directions</span></a>
        <button onClick={() => go("contact")} className="mob-btn" style={{ background:C.terra, color:"#fff" }}><Calendar size={21}/><span>Book</span></button>
      </div>
    </div>
  );
}
