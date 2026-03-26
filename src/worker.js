// ECHO PRIME Unified Command Dashboard v2.0
// Updated: 2026-02-07 | Commander Bobby Don McWilliams II | Authority 11.0
// 24 Workers | 9 D1 | 20 KV | 8 R2 | 128 Engines

const ENGINE_REGISTRY = {
  tiers: [
    { id: "T01", name: "CORE INFRASTRUCTURE", color: "#FF6B35", engines: [
      { id: "ECHO-PRIME", name: "Echo Prime Core", mode: "ORCHESTRATOR", s: "X", note: "Master control loop" },
      { id: "GS343", name: "GS343 Error Foundation", mode: "PATTERNS", s: "X", note: "45,962+ error templates" },
      { id: "PHOENIX", name: "Phoenix Auto-Heal", mode: "RECOVERY", s: "X", note: "Self-repair protocol" },
      { id: "PROMETHEUS", name: "Prometheus Prime", mode: "SECURITY", s: "X", note: "AES-256-GCM vault" },
      { id: "CRYSTAL", name: "Crystal Memory EKM", mode: "MEMORY", s: "X", note: "165K+ crystals, 9 layers" },
      { id: "OMEGA-SYNC", name: "Omniscient Sync", mode: "CLOUD", s: "X", note: "27 policies, infinite KV" },
      { id: "SENSORY", name: "Omega Sensory v4", mode: "PERCEPTION", s: "X", note: "4-monitor OCR, webcam, voice" },
      { id: "VOICE-HUB", name: "Voice Synthesis Hub", mode: "TTS", s: "X", note: "6 voices, ElevenLabs v3" }
    ]},
    { id: "T02", name: "COMMUNICATION", color: "#4ECDC4", engines: [
      { id: "ECHO-TALK", name: "Echo Talk Gateway", mode: "VOICE-AI", s: "B", note: "12 personalities, streaming" },
      { id: "DISCORD", name: "Discord Bot", mode: "CHAT", s: "B", note: "echo-prime-discord worker" },
      { id: "EMAIL", name: "Email System", mode: "SMTP", s: "X", note: "Zoho SMTP direct" },
      { id: "TWILIO", name: "Twilio Voice", mode: "PHONE", s: "B", note: "+1-432-224-8166" }
    ]},
    { id: "T03", name: "KNOWLEDGE & SEARCH", color: "#9B59B6", engines: [
      { id: "EMBED", name: "Embedding Pipeline", mode: "VECTORS", s: "B", note: "Nomic/BAAI embeddings" },
      { id: "SEMANTIC", name: "Semantic Search", mode: "SEARCH", s: "B", note: "Vector similarity" },
      { id: "GRAPH", name: "Knowledge Graph", mode: "GRAPH", s: "B", note: "Entity relationships" },
      { id: "CONSOLIDATOR", name: "Memory Consolidator", mode: "MERGE", s: "B", note: "Crystal dedup" },
      { id: "DOC-SEARCH", name: "Doc Tag Search", mode: "INDEX", s: "X", note: "5,280 docs, 268 tags" }
    ]},
    { id: "T04", name: "DATA ACQUISITION", color: "#E74C3C", engines: [
      { id: "SHADOW", name: "ShadowGlass Scraper", mode: "SCRAPE", s: "X", note: "v7 WarpSpeed, 47+ TX counties" },
      { id: "SHADOW-CP", name: "Shadow Control Plane", mode: "ORCHESTRATE", s: "B", note: "Scraper coordinator" },
      { id: "SHADOW-TYLER", name: "ShadowGlass Tyler", mode: "SCRAPE", s: "B", note: "Tyler Tech CSV export" },
      { id: "SHADOW-PS", name: "ShadowGlass PublicSearch", mode: "SCRAPE", s: "B", note: "PublicSearch.us adapter" },
      { id: "HOT-DROP", name: "Hot Drop Ingester", mode: "INGEST", s: "B", note: "Real-time R2 uploads" },
      { id: "HARVESTER", name: "Data Harvester", mode: "COLLECT", s: "P", note: "Multi-source collection" },
      { id: "DAP", name: "Data Acquisition Pipeline", mode: "ETL", s: "B", note: "Unified ingestion" }
    ]},
    { id: "T05", name: "LANDMAN CORE", color: "#F39C12", engines: [
      { id: "LM01", name: "Title Chain Analyzer", mode: "ANALYSIS", s: "B", note: "Deed chain parsing" },
      { id: "LM02", name: "Mineral Rights Tracker", mode: "TRACKING", s: "P", note: "Ownership genealogy" },
      { id: "LM03", name: "Lease Abstractor", mode: "EXTRACT", s: "B", note: "Clause extraction" },
      { id: "LM04", name: "Lease Form Generator", mode: "GENERATE", s: "P", note: "Template library needed" },
      { id: "LM05", name: "Division Order Calc", mode: "COMPUTE", s: "P", note: "NRI/WI computation" },
      { id: "LM06", name: "Runsheet Builder", mode: "COMPILE", s: "P", note: "Auto-generated runsheets" },
      { id: "LM07", name: "PLSS Mapper", mode: "GEO", s: "P", note: "Survey/section mapping" },
      { id: "LM08", name: "Legal Description Parser", mode: "PARSE", s: "P", note: "Metes & bounds" }
    ]},
    { id: "T06", name: "LANDMAN ADVANCED", color: "#E67E22", engines: [
      { id: "LM09", name: "Production Allocator", mode: "ALLOCATE", s: "P", note: "RRC data needed" },
      { id: "LM10", name: "Well Spacing Analyzer", mode: "SPATIAL", s: "P", note: "Setback/spacing rules" },
      { id: "LM11", name: "Curative Expert", mode: "CURE", s: "P", note: "Title defect resolution" },
      { id: "LM12", name: "Due Diligence Engine", mode: "AUDIT", s: "P", note: "Acquisition analysis" },
      { id: "LM13", name: "ROW Negotiator", mode: "NEGOTIATE", s: "P", note: "Right-of-way" },
      { id: "LM14", name: "Surface Damage Calc", mode: "COMPUTE", s: "P", note: "Surface use agreements" },
      { id: "LM15", name: "County Clerk Bridge", mode: "CONNECT", s: "P", note: "E-filing integration" },
      { id: "LM16", name: "Instrument Classifier", mode: "CLASSIFY", s: "B", note: "15 instrument types" }
    ]},
    { id: "T07", name: "LANDMAN INTELLIGENCE", color: "#D35400", engines: [
      { id: "LM17", name: "Lease Comp Analyzer", mode: "COMPARE", s: "P", note: "Market rate analysis" },
      { id: "LM18", name: "Division Order Auditor", mode: "AUDIT", s: "P", note: "Payment verification" },
      { id: "LM19", name: "RRC Integration", mode: "API", s: "P", note: "TX Railroad Commission" },
      { id: "LM20", name: "Production Reporter", mode: "REPORT", s: "P", note: "Well production data" },
      { id: "LM21", name: "Pooling Analyst", mode: "ANALYZE", s: "P", note: "Force pooling/unitization" },
      { id: "LM22", name: "Probate Navigator", mode: "LEGAL", s: "P", note: "Multi-state probate" }
    ]},
    { id: "T08", name: "PLATFORM & APPS", color: "#2ECC71", engines: [
      { id: "P01", name: "Echo Beta Portal", mode: "WEB", s: "B", note: "Public-facing portal" },
      { id: "P02", name: "Barking Lot Sanctuary", mode: "WEB", s: "B", note: "barkinglot.org" },
      { id: "P03", name: "RAH Midland", mode: "WEB", s: "P", note: "rah-midland.com" },
      { id: "P04", name: "Brees Cleaning", mode: "WEB", s: "P", note: "Business site" }
    ]},
    { id: "T09", name: "RESEARCH & ANALYSIS", color: "#1ABC9C", engines: [
      { id: "R01", name: "Multi-LLM Router", mode: "INFERENCE", s: "B", note: "Together/Groq/OpenAI" },
      { id: "R02", name: "Research Agent", mode: "RESEARCH", s: "P", note: "Deep web research" },
      { id: "R03", name: "Report Generator", mode: "REPORT", s: "P", note: "Auto-formatted reports" }
    ]},
    { id: "T10", name: "EDGE COMPUTE", color: "#3498DB", engines: [
      { id: "E01", name: "Cloudflare Workers", mode: "EDGE", s: "X", note: "24 active workers" },
      { id: "E02", name: "D1 Databases", mode: "SQL", s: "X", note: "9 databases" },
      { id: "E03", name: "KV Storage", mode: "KV", s: "X", note: "20 namespaces" },
      { id: "E04", name: "R2 Storage", mode: "OBJECT", s: "X", note: "8 buckets, 324GB+" },
      { id: "E05", name: "Durable Objects", mode: "STATE", s: "P", note: "Planned" }
    ]},
    { id: "T11", name: "SECURITY & AUTH", color: "#8E44AD", engines: [
      { id: "S01", name: "Prometheus Vault", mode: "ENCRYPT", s: "B", note: "AES-256-GCM" },
      { id: "S02", name: "Trust System", mode: "AUTH", s: "P", note: "Biometric + behavioral" },
      { id: "S03", name: "Audit Logger", mode: "LOG", s: "P", note: "Immutable audit trail" }
    ]},
    { id: "T12", name: "WORKFLOW & AUTOMATION", color: "#16A085", engines: [
      { id: "W01", name: "Task Orchestrator", mode: "WORKFLOW", s: "P", note: "n8n/custom flows" },
      { id: "W02", name: "Browser Automation", mode: "BROWSER", s: "P", note: "Playwright/Puppeteer" },
      { id: "W03", name: "Cron Scheduler", mode: "SCHEDULE", s: "P", note: "Timed triggers" }
    ]},
    { id: "T13", name: "GOVERNANCE & COMPLIANCE", color: "#7F8C8D", engines: [
      { id: "GOV01", name: "CFPB Complaint Gen", mode: "LEGAL", s: "B", note: "Shellpoint case" },
      { id: "GOV02", name: "Legal Doc Builder", mode: "LEGAL", s: "B", note: "Federal complaint" },
      { id: "GOV03", name: "Compliance Monitor", mode: "MONITOR", s: "P", note: "RESPA/TILA tracking" },
      { id: "GOV04", name: "Evidence Vault", mode: "STORE", s: "B", note: "R2 evidence archive" }
    ]}
  ]
};

const KNOWLEDGE_GAPS = [
  { id:"GAP-001",title:"RRC Production Data",severity:"CRITICAL",category:"DATA",desc:"Texas Railroad Commission well production data not yet ingested. Needed for LM09, LM10, LM19, LM20.",engines:["LM09","LM10","LM19","LM20"],bucket:"echo-prime-knowledge",prefix:"rrc-production/",status:"MISSING" },
  { id:"GAP-002",title:"PLSS/Survey Master Data",severity:"CRITICAL",category:"DATA",desc:"Public Land Survey System grid data for section/township/range mapping.",engines:["LM07","LM08","LM15"],bucket:"echo-prime-knowledge",prefix:"plss-survey/",status:"MISSING" },
  { id:"GAP-003",title:"Lease Form Templates",severity:"HIGH",category:"TEMPLATES",desc:"Standard O&G lease forms, JOA templates, division order forms.",engines:["LM04","LM19","LM21"],bucket:"echo-prime-knowledge",prefix:"lease-templates/",status:"MISSING" },
  { id:"GAP-004",title:"Division Order Forms",severity:"HIGH",category:"TEMPLATES",desc:"Standard division order forms and calculation templates.",engines:["LM09","LM18"],bucket:"echo-prime-knowledge",prefix:"division-orders/",status:"MISSING" },
  { id:"GAP-005",title:"Multi-State Probate Rules",severity:"MEDIUM",category:"LEGAL",desc:"Probate procedures for 10 O&G states. Only TX exists.",engines:["LM22"],bucket:"echo-prime-knowledge",prefix:"probate-rules/",status:"PARTIAL" },
  { id:"GAP-006",title:"O&G Case Law Corpus",severity:"MEDIUM",category:"LEGAL",desc:"Depth severance, Pugh clauses, force pooling case law.",engines:["LM11","LM21"],bucket:"echo-prime-knowledge",prefix:"case-law/",status:"MISSING" },
  { id:"GAP-007",title:"Crystal Memory Upload",severity:"HIGH",category:"SYSTEM",desc:"165K+ crystals from local M:\\MEMORY_ORCHESTRATION need upload to R2.",engines:["CRYSTAL"],bucket:"echo-prime-crystals",prefix:"",status:"EMPTY_BUCKET" },
  { id:"GAP-008",title:"Media/TTS Cache",severity:"LOW",category:"SYSTEM",desc:"Voice synthesis cache and media assets not yet in R2.",engines:["VOICE-HUB"],bucket:"echo-prime-media",prefix:"",status:"EMPTY_BUCKET" },
  { id:"GAP-009",title:"System Backups",severity:"MEDIUM",category:"SYSTEM",desc:"No cloud backups configured yet for critical system data.",engines:["OMEGA-SYNC"],bucket:"echo-prime-backups",prefix:"",status:"EMPTY_BUCKET" }
];

const SCRAPER_STATES = {
  TX:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#FF6B35", plays:["Permian Basin","Eagle Ford","Barnett Shale","Haynesville"],
    counties:{ MIDLAND:"complete",REAGAN:"in-progress",REEVES:"in-progress",ECTOR:"pending",MARTIN:"pending",HOWARD:"pending",GLASSCOCK:"pending",UPTON:"pending",ANDREWS:"pending",CRANE:"pending",WARD:"pending",WINKLER:"pending",LOVING:"pending",PECOS:"pending",BREWSTER:"pending",PRESIDIO:"pending",JEFF_DAVIS:"pending",CULBERSON:"pending",HUDSPETH:"pending" }
  },
  NM:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#4ECDC4", plays:["Permian Basin (Delaware)"], counties:{} },
  OK:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#9B59B6", plays:["SCOOP/STACK","Anadarko"], counties:{} },
  LA:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#E74C3C", plays:["Haynesville"], counties:{} },
  ND:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#F39C12", plays:["Bakken/Three Forks"], counties:{} },
  CO:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#2ECC71", plays:["DJ Basin/Niobrara"], counties:{} },
  WY:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#3498DB", plays:["Powder River"], counties:{} },
  PA:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#8E44AD", plays:["Marcellus/Utica"], counties:{} },
  WV:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#1ABC9C", plays:["Marcellus"], counties:{} },
  OH:{ flag:"\u{1F1FA}\u{1F1F8}", color:"#D35400", plays:["Utica"], counties:{} }
};

// === R2 BUCKET BINDINGS & METADATA ===
const BUCKET_MAP = {
  "echo-omega-prime-archive":"R2_ARCHIVE","echo-prime-knowledge":"R2_KNOWLEDGE",
  "echo-prime-crystals":"R2_CRYSTALS","echo-prime-media":"R2_MEDIA",
  "echo-prime-backups":"R2_BACKUPS","echo-prime-storage":"R2_STORAGE",
  "echo-prime-vault":"R2_VAULT","echo-prime-master-vault":"R2_MASTER_VAULT"
};
const BUCKET_META = {
  "echo-omega-prime-archive":{ icon:"\u{1F5C4}\uFE0F", desc:"Primary archive — evidence, county records, structured data", color:"#FF6B35" },
  "echo-prime-knowledge":{ icon:"\u{1F4DA}", desc:"Knowledge corpus — law, landman data, enriched intelligence", color:"#4ECDC4" },
  "echo-prime-crystals":{ icon:"\u{1F48E}", desc:"Crystal Memory — 165K+ memory crystals from EKM", color:"#9B59B6" },
  "echo-prime-media":{ icon:"\u{1F399}\uFE0F", desc:"Media assets — TTS cache, voice samples, images", color:"#E74C3C" },
  "echo-prime-backups":{ icon:"\u{1F4BE}", desc:"System backups — configs, databases, snapshots", color:"#F39C12" },
  "echo-prime-storage":{ icon:"\u{1F4E6}", desc:"General storage — temp files, uploads, misc", color:"#2ECC71" },
  "echo-prime-vault":{ icon:"\u{1F512}", desc:"Encrypted vault — secrets, keys, sensitive data", color:"#8E44AD" },
  "echo-prime-master-vault":{ icon:"\u{1F3DB}\uFE0F", desc:"Master vault — system-critical persistent state", color:"#D35400" }
};

// === API HANDLERS ===
function jsonResponse(data, cors, status=200) {
  return new Response(JSON.stringify(data, null, 2), { status, headers:{"Content-Type":"application/json",...cors} });
}

async function listBuckets(env) {
  const results = [];
  for (const [bucketName, bindingName] of Object.entries(BUCKET_MAP)) {
    const bucket = env[bindingName];
    const meta = BUCKET_META[bucketName] || { icon:"\u{1F4C1}", desc:"", color:"#666" };
    if (bucket) {
      try {
        const prefixList = await bucket.list({ delimiter:"/", limit:1000 });
        results.push({ name:bucketName, ...meta, accessible:true,
          topPrefixes:(prefixList.delimitedPrefixes||[]).map(p=>p.replace(/\/$/,"")),
          topLevelObjects:(prefixList.objects||[]).length, truncated:prefixList.truncated });
      } catch(e) { results.push({ name:bucketName, ...meta, accessible:false, error:e.message }); }
    } else { results.push({ name:bucketName, ...meta, accessible:false, error:"No binding" }); }
  }
  return results;
}

async function browseBucket(env, path) {
  const parts = path.replace("/api/r2/browse/","").split("/");
  const bucketName = parts[0], prefix = parts.slice(1).join("/");
  const bindingName = BUCKET_MAP[bucketName];
  if (!bindingName || !env[bindingName]) return { error:`Bucket ${bucketName} not bound` };
  const bucket = env[bindingName];
  const list = await bucket.list({ prefix:prefix?(prefix+(prefix.endsWith("/")?"":'/')):undefined, delimiter:"/", limit:500 });
  return { bucket:bucketName, prefix:prefix||"/",
    folders:(list.delimitedPrefixes||[]).map(p=>({ name:p.replace(prefix?prefix+'/':'','').replace(/\/$/,''), fullPath:p })),
    objects:(list.objects||[]).map(o=>({ key:o.key, size:o.size, modified:o.uploaded, name:o.key.split("/").pop() })),
    truncated:list.truncated };
}

async function analyzeGaps(env) {
  const gaps = [...KNOWLEDGE_GAPS];
  for (const gap of gaps) {
    const bName = BUCKET_MAP[gap.bucket];
    if (bName && env[bName]) {
      try {
        const list = await env[bName].list({ prefix:gap.prefix||undefined, limit:1 });
        gap.actualObjects = list.objects?list.objects.length:0;
        gap.hasData = gap.actualObjects > 0;
      } catch(e) { gap.actualObjects=0; gap.hasData=false; gap.checkError=e.message; }
    }
  }
  let total=0,production=0,built=0,planned=0;
  ENGINE_REGISTRY.tiers.forEach(t=>t.engines.forEach(e=>{ total++; if(e.s==='X')production++; else if(e.s==='B')built++; else planned++; }));
  return { gaps, engineSummary:{total,production,built,planned},
    criticalGaps:gaps.filter(g=>g.severity==='CRITICAL').length,
    highGaps:gaps.filter(g=>g.severity==='HIGH').length,
    mediumGaps:gaps.filter(g=>g.severity==='MEDIUM').length,
    lowGaps:gaps.filter(g=>g.severity==='LOW').length };
}

async function getInfraStatus(env) {
  return {
    workers: 24, d1Databases: 9, kvNamespaces: 20, r2Buckets: 8,
    systems: [
      { name:"Omniscient Sync v3.6", status:"LIVE", type:"Worker", url:"omniscient-sync.bmcii1976.workers.dev" },
      { name:"ShadowGlass v35", status:"LIVE", type:"Worker", url:"shadowglass-v35.bmcii1976.workers.dev" },
      { name:"ShadowGlass v7 Command", status:"LIVE", type:"Worker", note:"WarpSpeed orchestrator" },
      { name:"ShadowGlass v7 Tyler", status:"LIVE", type:"Worker", note:"Tyler Tech CSV export" },
      { name:"ShadowGlass v7 PublicSearch", status:"LIVE", type:"Worker", note:"PublicSearch.us adapter" },
      { name:"Shadow Control Plane", status:"LIVE", type:"Worker" },
      { name:"Echo Prime Dashboard", status:"LIVE", type:"Worker", note:"This dashboard" },
      { name:"Echo Talk Gateway", status:"LIVE", type:"Worker" },
      { name:"Echo Talk Pipeline", status:"LIVE", type:"Worker" },
      { name:"Embedding Pipeline", status:"LIVE", type:"Worker" },
      { name:"Graph Query Engine", status:"LIVE", type:"Worker" },
      { name:"Memory Orchestrator", status:"LIVE", type:"Worker" },
      { name:"Memory Consolidator", status:"LIVE", type:"Worker" },
      { name:"Crystal Memory Engine", status:"LIVE", type:"Worker" },
      { name:"EKM Query Engine", status:"LIVE", type:"Worker" },
      { name:"Engine Matrix", status:"LIVE", type:"Worker", note:"128-engine registry" },
      { name:"Data Acquisition Pipeline", status:"LIVE", type:"Worker" },
      { name:"Prometheus Prime", status:"LIVE", type:"Worker" },
      { name:"Echo Beta Portal", status:"LIVE", type:"Worker" },
      { name:"API Router", status:"LIVE", type:"Worker" },
      { name:"Grok Bridge", status:"LIVE", type:"Worker" },
      { name:"Daedalus Forge", status:"LIVE", type:"Worker" },
      { name:"Echo Prime Discord", status:"LIVE", type:"Worker" },
      { name:"Echo Prime Relay", status:"LIVE", type:"Worker" },
      { name:"Desktop Commander", status:"LIVE", type:"MCP Server" },
      { name:"MEGA Gateway", status:"LIVE", type:"MCP Server", tools:35809 },
      { name:"Crystal Memory (Local)", status:"LIVE", type:"Local", crystals:"165K+" },
      { name:"Voice Synthesis Hub", status:"LIVE", type:"Local" }
    ]
  };
}

// === DASHBOARD HTML ===
const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ECHO PRIME — Unified Command Dashboard v2</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--bg:#0a0a0f;--bg2:#12121a;--bg3:#1a1a28;--bg4:#22223a;--orange:#FF6B35;--teal:#4ECDC4;--purple:#9B59B6;--green:#2ECC71;--red:#E74C3C;--yellow:#F39C12;--blue:#3498DB;--pink:#E91E63;--text:#e8e8f0;--dim:#7a7a9a;--border:#2a2a44;--glow:0 0 20px rgba(78,205,196,0.15)}
html,body{height:100%;overflow:hidden;background:var(--bg);color:var(--text);font-family:'JetBrains Mono',monospace}
.app{display:flex;height:100vh}
.sidebar{width:64px;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column;align-items:center;padding:12px 0;gap:4px;flex-shrink:0;z-index:10}
.sidebar .logo{font-size:20px;margin-bottom:12px;cursor:pointer}
.sidebar .logo:hover{transform:scale(1.1);transition:.2s}
.nav-btn{width:44px;height:44px;border:none;background:transparent;color:var(--dim);font-size:18px;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s;position:relative}
.nav-btn:hover{background:var(--bg3);color:var(--text)}
.nav-btn.active{background:linear-gradient(135deg,rgba(78,205,196,0.15),rgba(155,89,182,0.15));color:var(--teal);box-shadow:var(--glow)}
.nav-btn .count-badge{position:absolute;top:0;right:0;min-width:16px;height:16px;border-radius:8px;background:var(--red);color:#fff;font-size:9px;display:flex;align-items:center;justify-content:center;padding:0 3px}
.main{flex:1;overflow-y:auto;padding:20px 28px;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.main::-webkit-scrollbar{width:6px}.main::-webkit-scrollbar-track{background:transparent}.main::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.header h1{font-family:'Outfit',sans-serif;font-weight:800;font-size:22px;background:linear-gradient(135deg,var(--teal),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.header .clock{font-size:12px;color:var(--dim);letter-spacing:1px}
.header .status-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--green);margin-right:8px;animation:pulse 2s infinite}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:24px}
.stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:16px;transition:.2s}
.stat-card:hover{border-color:var(--teal);box-shadow:var(--glow)}
.stat-card .label{font-size:10px;text-transform:uppercase;letter-spacing:2px;color:var(--dim);margin-bottom:6px}
.stat-card .value{font-family:'Outfit',sans-serif;font-size:28px;font-weight:700}
.stat-card .sub{font-size:11px;color:var(--dim);margin-top:4px}
.card{background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:20px;margin-bottom:16px;transition:.2s}
.card h3{font-family:'Outfit',sans-serif;font-weight:600;font-size:15px;margin-bottom:12px;display:flex;align-items:center;gap:8px}
.card h3 .icon{font-size:18px}
.bucket-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px}
.bucket-card{background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:18px;cursor:pointer;transition:.3s}
.bucket-card:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,0,0,0.4)}
.bucket-card .bucket-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.bucket-card .bucket-icon{font-size:28px}
.bucket-card .bucket-name{font-family:'Outfit',sans-serif;font-weight:600;font-size:14px}
.bucket-card .bucket-desc{font-size:11px;color:var(--dim);margin-top:2px}
.bucket-card .bucket-stats{display:flex;gap:16px;margin-top:10px;font-size:11px;color:var(--dim)}
.bucket-card .prefix-list{margin-top:12px;border-top:1px solid var(--border);padding-top:10px}
.prefix-item{padding:5px 8px;font-size:12px;border-radius:6px;cursor:pointer;display:flex;align-items:center;gap:6px;transition:.15s}
.prefix-item:hover{background:var(--bg3)}
.engine-tier{margin-bottom:20px}
.tier-header{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;cursor:pointer;transition:.2s;margin-bottom:8px}
.tier-header:hover{background:var(--bg3)}
.tier-header .tier-dot{width:12px;height:12px;border-radius:50%;flex-shrink:0}
.tier-header .tier-name{font-family:'Outfit',sans-serif;font-weight:600;font-size:14px}
.tier-header .tier-count{font-size:11px;color:var(--dim);margin-left:auto}
.engine-row{display:grid;grid-template-columns:110px 1fr 90px 80px;gap:8px;padding:8px 14px;font-size:12px;border-radius:6px;transition:.15s;align-items:center}
.engine-row:hover{background:var(--bg3)}
.engine-id{font-weight:600;color:var(--teal)}
.engine-mode{font-size:10px;padding:2px 8px;border-radius:4px;background:var(--bg3);color:var(--dim);text-align:center}
.status-badge{font-size:10px;padding:3px 10px;border-radius:6px;font-weight:600;text-align:center}
.status-X{background:rgba(46,204,113,0.15);color:var(--green)}
.status-B{background:rgba(52,152,219,0.15);color:var(--blue)}
.status-P{background:rgba(127,140,141,0.15);color:var(--dim)}
.gap-card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:10px;transition:.2s;display:flex;gap:14px;align-items:flex-start}
.gap-card:hover{border-color:var(--yellow)}
.gap-severity{font-size:10px;font-weight:700;padding:4px 10px;border-radius:6px;flex-shrink:0;text-align:center;min-width:70px}
.sev-CRITICAL{background:rgba(231,76,60,0.2);color:var(--red)}.sev-HIGH{background:rgba(243,156,18,0.2);color:var(--yellow)}.sev-MEDIUM{background:rgba(52,152,219,0.2);color:var(--blue)}.sev-LOW{background:rgba(127,140,141,0.15);color:var(--dim)}
.gap-info h4{font-size:13px;font-family:'Outfit',sans-serif;font-weight:600}
.gap-info p{font-size:11px;color:var(--dim);margin-top:4px;line-height:1.5}
.gap-engines{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
.gap-engines span{font-size:9px;padding:2px 6px;border-radius:4px;background:var(--bg4);color:var(--teal)}
.state-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.state-card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:16px;cursor:pointer;transition:.2s}
.state-card:hover{border-color:var(--orange);transform:translateY(-1px)}
.state-name{font-family:'Outfit',sans-serif;font-weight:700;font-size:16px;display:flex;align-items:center;gap:8px}
.play-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
.play-tag{font-size:10px;padding:2px 8px;border-radius:4px;background:var(--bg4);color:var(--dim)}
.county-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px;margin-top:12px}
.county-chip{font-size:11px;padding:6px 10px;border-radius:6px;text-align:center;font-weight:500}
.county-complete{background:rgba(46,204,113,0.15);color:var(--green)}
.county-in-progress{background:rgba(243,156,18,0.15);color:var(--yellow)}
.county-pending{background:rgba(127,140,141,0.1);color:var(--dim)}
.infra-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.infra-item{background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;display:flex;justify-content:space-between;align-items:center}
.infra-item .name{font-size:12px;font-weight:500}.infra-item .type{font-size:10px;color:var(--dim)}
.infra-status{font-size:10px;padding:3px 10px;border-radius:6px;background:rgba(46,204,113,0.15);color:var(--green);font-weight:600}
.filter-bar{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}
.filter-btn{padding:6px 14px;border:1px solid var(--border);border-radius:8px;background:transparent;color:var(--dim);font-size:11px;font-family:'JetBrains Mono',monospace;cursor:pointer;transition:.2s}
.filter-btn:hover,.filter-btn.active{background:var(--bg3);color:var(--text);border-color:var(--teal)}
.filter-btn .dot{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:6px}
.progress{height:4px;background:var(--bg3);border-radius:2px;overflow:hidden;margin-top:8px}
.progress-fill{height:100%;border-radius:2px;transition:width .5s ease}
.breadcrumb{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dim);margin-bottom:16px}
.breadcrumb a{color:var(--teal);text-decoration:none;cursor:pointer}.breadcrumb a:hover{text-decoration:underline}
.section-title{font-family:'Outfit',sans-serif;font-weight:700;font-size:17px;margin-bottom:16px;display:flex;align-items:center;gap:10px}
.loading{display:flex;align-items:center;justify-content:center;padding:40px;color:var(--dim)}
.spinner{width:20px;height:20px;border:2px solid var(--border);border-top-color:var(--teal);border-radius:50%;animation:spin .8s linear infinite;margin-right:10px}
[data-tip]{position:relative}[data-tip]:hover::after{content:attr(data-tip);position:absolute;left:calc(100% + 8px);top:50%;transform:translateY(-50%);background:var(--bg4);color:var(--text);padding:4px 10px;border-radius:6px;font-size:10px;white-space:nowrap;z-index:100;pointer-events:none}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.fade-in{animation:fadeIn .3s ease}.hidden{display:none!important}
</style>
</head>
<body>
<div class="app">
  <nav class="sidebar">
    <div class="logo" data-tip="ECHO PRIME">\u26A1</div>
    <button class="nav-btn active" data-page="home" data-tip="Dashboard">\u{1F3E0}</button>
    <button class="nav-btn" data-page="r2" data-tip="R2 Storage">\u2601\uFE0F</button>
    <button class="nav-btn" data-page="engines" data-tip="Engines">\u2699\uFE0F</button>
    <button class="nav-btn" data-page="gaps" data-tip="Knowledge Gaps"><span>\u26A0\uFE0F</span><span class="count-badge" id="gap-count">9</span></button>
    <button class="nav-btn" data-page="scraper" data-tip="County Scraper">\u{1F50D}</button>
    <button class="nav-btn" data-page="infra" data-tip="Infrastructure">\u{1F5A5}\uFE0F</button>
    <div style="margin-top:auto"></div>
    <button class="nav-btn" onclick="loadAll()" data-tip="Refresh">\u{1F504}</button>
  </nav>
  <div class="main" id="main">
    <div class="header">
      <h1>\u26A1 ECHO PRIME COMMAND v2</h1>
      <div class="clock"><span class="status-dot"></span><span id="clock"></span></div>
    </div>
    <div id="page-home" class="page">
      <div class="stats" id="home-stats"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="card"><h3><span class="icon">\u2601\uFE0F</span> R2 Storage Buckets</h3><div id="home-buckets"></div></div>
        <div class="card"><h3><span class="icon">\u26A0\uFE0F</span> Critical Gaps</h3><div id="home-gaps"></div></div>
      </div>
      <div class="card"><h3><span class="icon">\u2699\uFE0F</span> Engine Status Overview</h3><div id="home-engines"></div></div>
    </div>
    <div id="page-r2" class="page hidden"><div class="section-title">\u2601\uFE0F R2 Object Storage</div><div id="r2-breadcrumb" class="breadcrumb hidden"></div><div id="r2-content"><div class="loading"><div class="spinner"></div>Loading buckets...</div></div></div>
    <div id="page-engines" class="page hidden"><div class="section-title">\u2699\uFE0F Engine Matrix</div><div class="filter-bar" id="engine-filters"><button class="filter-btn active" data-filter="ALL">ALL</button><button class="filter-btn" data-filter="X"><span class="dot" style="background:var(--green)"></span>PRODUCTION</button><button class="filter-btn" data-filter="B"><span class="dot" style="background:var(--blue)"></span>BUILT</button><button class="filter-btn" data-filter="P"><span class="dot" style="background:var(--dim)"></span>PLANNED</button></div><div id="engines-content"></div></div>
    <div id="page-gaps" class="page hidden"><div class="section-title">\u26A0\uFE0F Knowledge & System Gaps</div><div class="stats" id="gap-stats"></div><div id="gaps-content"></div></div>
    <div id="page-scraper" class="page hidden"><div class="section-title">\u{1F50D} County Document Scraper</div><div class="stats" id="scraper-stats"></div><div id="scraper-content"></div></div>
    <div id="page-infra" class="page hidden"><div class="section-title">\u{1F5A5}\uFE0F Infrastructure Status</div><div class="stats" id="infra-stats"></div><div id="infra-content"></div></div>
  </div>
</div>
<script>
let bucketsData=[],enginesData=null,gapsData=null,scraperData=null,infraData=null;
let currentFilter="ALL",r2BrowsePath=null;

document.querySelectorAll('.nav-btn[data-page]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
    const page=document.getElementById('page-'+btn.dataset.page);
    if(page){page.classList.remove('hidden');page.classList.add('fade-in')}
  });
});

function updateClock(){
  const now=new Date();
  document.getElementById('clock').textContent=now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+' '+now.toLocaleTimeString('en-US',{hour12:false});
}
setInterval(updateClock,1000);updateClock();

async function api(path){return(await fetch(path)).json()}
async function loadAll(){loadBuckets();loadEngines();loadGaps();loadScraper();loadInfra()}

async function loadBuckets(){bucketsData=await api('/api/r2/buckets');renderHomeBuckets();renderR2Page()}
async function loadEngines(){enginesData=await api('/api/engines');renderEngines();renderHomeEngines()}
async function loadGaps(){gapsData=await api('/api/gaps');renderGaps();renderHomeGaps();renderHomeStats();document.getElementById('gap-count').textContent=gapsData.gaps.length}
async function loadScraper(){scraperData=await api('/api/scraper');renderScraper()}
async function loadInfra(){infraData=await api('/api/infra');renderInfra()}
</script>
<script>
function renderHomeStats(){
  if(!gapsData||!enginesData)return;
  const es=gapsData.engineSummary;
  document.getElementById('home-stats').innerHTML=
    '<div class="stat-card"><div class="label">Total Engines</div><div class="value">'+es.total+'</div><div class="sub">'+es.production+' prod / '+es.built+' built / '+es.planned+' planned</div></div>'+
    '<div class="stat-card"><div class="label">R2 Buckets</div><div class="value">'+bucketsData.length+'</div><div class="sub">'+bucketsData.filter(b=>b.accessible).length+' accessible</div></div>'+
    '<div class="stat-card"><div class="label">Knowledge Gaps</div><div class="value" style="color:var(--red)">'+gapsData.gaps.length+'</div><div class="sub">'+gapsData.criticalGaps+' critical / '+gapsData.highGaps+' high</div></div>'+
    '<div class="stat-card"><div class="label">Workers Live</div><div class="value" style="color:var(--green)">24</div><div class="sub">All operational</div></div>'+
    '<div class="stat-card"><div class="label">D1 Databases</div><div class="value">9</div><div class="sub">Active</div></div>'+
    '<div class="stat-card"><div class="label">KV Namespaces</div><div class="value">20</div><div class="sub">12 active policies</div></div>';
}

function renderHomeBuckets(){
  document.getElementById('home-buckets').innerHTML=bucketsData.map(function(b){
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">'+
      '<span style="font-size:20px">'+b.icon+'</span>'+
      '<div style="flex:1"><div style="font-size:12px;font-weight:500">'+b.name+'</div>'+
      '<div style="font-size:10px;color:var(--dim)">'+(b.topPrefixes?b.topPrefixes.length+' prefixes':'Not bound')+'</div></div>'+
      '<span style="font-size:10px;padding:3px 8px;border-radius:4px;background:'+(b.accessible?'rgba(46,204,113,0.15)':'rgba(231,76,60,0.15)')+';color:'+(b.accessible?'var(--green)':'var(--red)')+'">'+(b.accessible?'LIVE':'OFFLINE')+'</span></div>';
  }).join('');
}

function renderHomeGaps(){
  if(!gapsData)return;
  document.getElementById('home-gaps').innerHTML=gapsData.gaps.filter(function(g){return g.severity==='CRITICAL'||g.severity==='HIGH'}).map(function(g){
    return '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);align-items:flex-start">'+
      '<span class="gap-severity sev-'+g.severity+'">'+g.severity+'</span>'+
      '<div><div style="font-size:12px;font-weight:500">'+g.title+'</div><div style="font-size:10px;color:var(--dim);margin-top:2px">'+g.engines.join(', ')+'</div></div></div>';
  }).join('');
}

function renderHomeEngines(){
  if(!enginesData)return;
  var total=0,prod=0,built=0;
  enginesData.tiers.forEach(function(t){t.engines.forEach(function(e){total++;if(e.s==='X')prod++;else if(e.s==='B')built++})});
  var pct=Math.round((prod+built)/total*100);
  document.getElementById('home-engines').innerHTML=
    '<div style="display:flex;gap:20px;align-items:center;margin-bottom:12px">'+
    '<div style="font-family:Outfit,sans-serif;font-size:36px;font-weight:800">'+pct+'%</div>'+
    '<div style="flex:1"><div style="font-size:11px;color:var(--dim);margin-bottom:4px">'+(prod+built)+' of '+total+' engines active</div>'+
    '<div class="progress" style="height:6px"><div class="progress-fill" style="width:'+pct+'%;background:linear-gradient(90deg,var(--teal),var(--purple))"></div></div></div></div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap">'+enginesData.tiers.map(function(t){
      return '<div style="padding:6px 10px;border-radius:8px;background:var(--bg3);font-size:11px;display:flex;align-items:center;gap:6px">'+
        '<span style="width:8px;height:8px;border-radius:50%;background:'+t.color+'"></span>'+
        t.name.split(' ').slice(0,2).join(' ')+' <span style="color:var(--dim)">'+t.engines.length+'</span></div>';
    }).join('')+'</div>';
}
</script>
<script>
function renderR2Page(){
  if(r2BrowsePath){renderR2Browse();return}
  document.getElementById('r2-breadcrumb').classList.add('hidden');
  document.getElementById('r2-content').innerHTML='<div class="bucket-grid">'+bucketsData.map(function(b){
    var prefixHtml='';
    if(b.topPrefixes&&b.topPrefixes.length){
      prefixHtml='<div class="prefix-list">'+b.topPrefixes.map(function(p){return '<div class="prefix-item"><span style="color:var(--dim);font-size:10px">\\u25B8</span>\\u{1F4C1} '+p+'</div>'}).join('')+'</div>';
    } else {
      prefixHtml='<div style="margin-top:12px;font-size:11px;color:var(--dim);text-align:center;padding:10px;background:rgba(231,76,60,0.05);border-radius:8px">\\u26A0\\uFE0F Empty bucket</div>';
    }
    return '<div class="bucket-card" onclick="browseR2(\''+b.name+'\')" style="border-left:3px solid '+(b.color||'var(--border)')+'">'+
      '<div class="bucket-header"><span class="bucket-icon">'+b.icon+'</span><div><div class="bucket-name">'+b.name+'</div><div class="bucket-desc">'+b.desc+'</div></div></div>'+
      '<div class="bucket-stats"><span>'+(b.accessible?'\\u2705 Connected':'\\u274C No binding')+'</span><span>'+(b.topPrefixes?b.topPrefixes.length+' top-level folders':'')+'</span></div>'+
      prefixHtml+'</div>';
  }).join('')+'</div>';
}

async function browseR2(bucket,prefix){
  prefix=prefix||'';
  r2BrowsePath={bucket:bucket,prefix:prefix};
  document.getElementById('r2-content').innerHTML='<div class="loading"><div class="spinner"></div>Browsing...</div>';
  var path='/api/r2/browse/'+bucket+(prefix?'/'+prefix:'');
  var data=await api(path);
  var bc=document.getElementById('r2-breadcrumb');
  bc.classList.remove('hidden');
  var parts=prefix?prefix.split('/').filter(Boolean):[];
  bc.innerHTML='<a onclick="r2BrowsePath=null;renderR2Page()">\\u2601\\uFE0F Buckets</a> / <a onclick="browseR2(\''+bucket+'\')">'+bucket+'</a>'+
    parts.map(function(p,i){return ' / <a onclick="browseR2(\''+bucket+'\',\''+parts.slice(0,i+1).join('/')+'\/\')">'+p+'</a>'}).join('');
  var html='';
  if(data.folders&&data.folders.length){
    html+='<div style="margin-bottom:16px">';
    data.folders.forEach(function(f){
      html+='<div class="prefix-item" onclick="browseR2(\''+bucket+'\',\''+f.fullPath+'\')" style="padding:10px 12px;margin-bottom:4px;background:var(--bg2);border:1px solid var(--border);border-radius:8px;cursor:pointer"><span style="font-size:16px">\\u{1F4C1}</span><span style="font-weight:500">'+f.name+'</span><span style="margin-left:auto;color:var(--dim);font-size:10px">\\u25B8</span></div>';
    });
    html+='</div>';
  }
  if(data.objects&&data.objects.length){
    html+='<div style="font-size:11px;color:var(--dim);margin-bottom:8px">'+data.objects.length+' object'+(data.objects.length>1?'s':'')+'</div>';
    html+='<table style="width:100%;border-collapse:collapse;font-size:12px"><tr style="border-bottom:1px solid var(--border);color:var(--dim)"><th style="text-align:left;padding:8px">Name</th><th style="text-align:right;padding:8px">Size</th><th style="text-align:right;padding:8px">Modified</th></tr>';
    data.objects.forEach(function(o){
      html+='<tr style="border-bottom:1px solid var(--border)"><td style="padding:8px">\\u{1F4C4} '+o.name+'</td><td style="text-align:right;padding:8px">'+formatSize(o.size)+'</td><td style="text-align:right;padding:8px;color:var(--dim)">'+(o.modified?new Date(o.modified).toLocaleDateString():'-')+'</td></tr>';
    });
    html+='</table>';
  }
  if((!data.folders||!data.folders.length)&&(!data.objects||!data.objects.length)){
    html='<div style="text-align:center;padding:40px;color:var(--dim)">\\u{1F4ED} Empty prefix</div>';
  }
  if(data.truncated)html+='<div style="text-align:center;padding:12px;color:var(--yellow);font-size:11px">\\u26A0\\uFE0F Results truncated</div>';
  document.getElementById('r2-content').innerHTML=html;
}

function formatSize(bytes){
  if(!bytes||bytes===0)return '0 B';
  var k=1024,s=['B','KB','MB','GB','TB'];
  var i=Math.floor(Math.log(bytes)/Math.log(k));
  return parseFloat((bytes/Math.pow(k,i)).toFixed(1))+' '+s[i];
}
</script>
<script>
function renderEngines(){
  if(!enginesData)return;
  var filterBtns='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">'+
    '<button class="filter-btn'+(currentFilter==='ALL'?' active':'')+'" onclick="setFilter(\'ALL\')">ALL</button>'+
    '<button class="filter-btn'+(currentFilter==='X'?' active':'')+'" onclick="setFilter(\'X\')" style="--fc:var(--green)">⚡ Production</button>'+
    '<button class="filter-btn'+(currentFilter==='B'?' active':'')+'" onclick="setFilter(\'B\')" style="--fc:var(--blue)">🔧 Built</button>'+
    '<button class="filter-btn'+(currentFilter==='P'?' active':'')+'" onclick="setFilter(\'P\')" style="--fc:var(--yellow)">📐 Planned</button></div>';
  var html=filterBtns;
  enginesData.tiers.forEach(function(t){
    var engines=t.engines.filter(function(e){return currentFilter==='ALL'||e.s===currentFilter});
    if(!engines.length)return;
    html+='<div style="margin-bottom:20px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">'+
      '<span style="width:10px;height:10px;border-radius:50%;background:'+t.color+'"></span>'+
      '<span style="font-size:13px;font-weight:600">'+t.name+'</span>'+
      '<span style="font-size:10px;color:var(--dim);margin-left:auto">'+engines.length+' engines</span></div>';
    html+='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px">';
    engines.forEach(function(e){
      var sc=e.s==='X'?'var(--green)':e.s==='B'?'var(--blue)':'var(--yellow)';
      var sl=e.s==='X'?'PROD':e.s==='B'?'BUILT':'PLANNED';
      html+='<div style="padding:10px 12px;background:var(--bg2);border:1px solid var(--border);border-radius:8px;border-left:3px solid '+sc+'">'+
        '<div style="display:flex;justify-content:space-between;align-items:center">'+
        '<span style="font-size:12px;font-weight:500">'+e.n+'</span>'+
        '<span style="font-size:9px;padding:2px 6px;border-radius:3px;background:rgba(255,255,255,0.05);color:'+sc+'">'+sl+'</span></div></div>';
    });
    html+='</div></div>';
  });
  document.getElementById('engine-content').innerHTML=html;
}
function setFilter(f){currentFilter=f;renderEngines()}

function renderGaps(){
  if(!gapsData)return;
  var html='<div style="display:grid;gap:12px">';
  gapsData.gaps.forEach(function(g){
    var sevColor=g.severity==='CRITICAL'?'var(--red)':g.severity==='HIGH'?'var(--orange)':g.severity==='MEDIUM'?'var(--yellow)':'var(--dim)';
    html+='<div style="padding:14px;background:var(--bg2);border:1px solid var(--border);border-radius:10px;border-left:3px solid '+sevColor+'">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'+
      '<span style="font-size:13px;font-weight:600">'+g.title+'</span>'+
      '<span class="gap-severity sev-'+g.severity+'">'+g.severity+'</span></div>'+
      '<div style="font-size:11px;color:var(--text);margin-bottom:8px;line-height:1.5">'+g.desc+'</div>'+
      '<div style="display:flex;gap:6px;flex-wrap:wrap">'+g.engines.map(function(e){
        return '<span style="font-size:10px;padding:2px 8px;border-radius:4px;background:var(--bg3);color:var(--dim)">'+e+'</span>';
      }).join('')+'</div></div>';
  });
  html+='</div>';
  document.getElementById('gap-content').innerHTML=html;
}

function renderScraper(){
  if(!scraperData)return;
  var html='<div style="display:grid;gap:10px">';
  Object.entries(scraperData).forEach(function(entry){
    var k=entry[0],v=entry[1];
    var sc=v.status==='active'?'var(--green)':v.status==='ready'?'var(--blue)':v.status==='error'?'var(--red)':'var(--yellow)';
    html+='<div style="padding:12px;background:var(--bg2);border:1px solid var(--border);border-radius:10px;display:flex;align-items:center;gap:12px">'+
      '<span style="font-size:22px">'+v.icon+'</span>'+
      '<div style="flex:1"><div style="font-size:12px;font-weight:500">'+v.name+'</div>'+
      '<div style="font-size:10px;color:var(--dim)">'+v.desc+'</div></div>'+
      '<span style="padding:3px 10px;border-radius:4px;font-size:10px;font-weight:600;background:rgba(255,255,255,0.05);color:'+sc+'">'+v.status.toUpperCase()+'</span></div>';
  });
  html+='</div>';
  document.getElementById('scraper-content').innerHTML=html;
}

function renderInfra(){
  if(!infraData)return;
  var html='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px">';
  infraData.systems.forEach(function(s){
    var sc=s.status==='LIVE'?'var(--green)':s.status==='DEGRADED'?'var(--yellow)':'var(--red)';
    html+='<div style="padding:14px;background:var(--bg2);border:1px solid var(--border);border-radius:10px">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'+
      '<span style="font-size:12px;font-weight:600">'+s.name+'</span>'+
      '<span style="width:8px;height:8px;border-radius:50%;background:'+sc+';box-shadow:0 0 6px '+sc+'"></span></div>'+
      '<div style="font-size:10px;color:var(--dim)">'+s.type+'</div>'+
      '<div style="font-size:10px;color:var(--teal);margin-top:4px">'+(s.note||s.url||'')+'</div></div>';
  });
  html+='</div>';
  document.getElementById('infra-content').innerHTML=html;
}

loadAll();
</script>
<script>
function renderEngines(){
  if(!enginesData)return;
  var filterBtns='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">'+
    '<button class="nav-btn'+(currentFilter==='ALL'?' active':'')+'" onclick="currentFilter=\'ALL\';renderEngines()">ALL</button>'+
    '<button class="nav-btn'+(currentFilter==='X'?' active':'')+'" onclick="currentFilter=\'X\';renderEngines()" style="color:var(--green)">\\u26A1 Production</button>'+
    '<button class="nav-btn'+(currentFilter==='B'?' active':'')+'" onclick="currentFilter=\'B\';renderEngines()" style="color:var(--blue)">\\u{1F6E0}\\uFE0F Built</button>'+
    '<button class="nav-btn'+(currentFilter==='P'?' active':'')+'" onclick="currentFilter=\'P\';renderEngines()" style="color:var(--yellow)">\\u{1F4CB} Planned</button>'+
    '</div>';
  var html=filterBtns;
  enginesData.tiers.forEach(function(t){
    var engines=t.engines.filter(function(e){return currentFilter==='ALL'||e.s===currentFilter});
    if(!engines.length)return;
    html+='<div style="margin-bottom:20px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">'+
      '<div style="width:10px;height:10px;border-radius:50%;background:'+t.color+'"></div>'+
      '<span style="font-weight:600;font-size:13px">'+t.name+'</span>'+
      '<span style="color:var(--dim);font-size:11px">'+engines.length+' engines</span></div>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px">';
    engines.forEach(function(e){
      var sc=e.s==='X'?'var(--green)':e.s==='B'?'var(--blue)':'var(--yellow)';
      var sl=e.s==='X'?'PROD':e.s==='B'?'BUILT':'PLAN';
      html+='<div style="padding:8px 10px;background:var(--bg2);border:1px solid var(--border);border-radius:8px;border-left:3px solid '+sc+'">'+
        '<div style="font-size:11px;font-weight:500">'+e.n+'</div>'+
        '<div style="display:flex;justify-content:space-between;margin-top:4px">'+
        '<span style="font-size:9px;color:var(--dim)">'+t.name.split(' ')[0]+'</span>'+
        '<span style="font-size:9px;padding:1px 6px;border-radius:3px;background:rgba(0,0,0,0.3);color:'+sc+'">'+sl+'</span></div></div>';
    });
    html+='</div></div>';
  });
  document.getElementById('engines-content').innerHTML=html;
}
</script>
<script>
function renderGaps(){
  if(!gapsData)return;
  var html='<div style="display:flex;gap:12px;margin-bottom:16px">'+
    '<div class="stat-card" style="flex:1"><div class="label">Total Gaps</div><div class="value" style="color:var(--red)">'+gapsData.gaps.length+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">Critical</div><div class="value" style="color:#e74c3c">'+gapsData.criticalGaps+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">High</div><div class="value" style="color:#e67e22">'+gapsData.highGaps+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">Medium</div><div class="value" style="color:var(--yellow)">'+gapsData.mediumGaps+'</div></div></div>';
  gapsData.gaps.forEach(function(g){
    html+='<div style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;margin-bottom:10px;border-left:3px solid '+(g.severity==='CRITICAL'?'#e74c3c':g.severity==='HIGH'?'#e67e22':'var(--yellow)')+'">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'+
      '<span style="font-weight:600;font-size:13px">'+g.title+'</span>'+
      '<span class="gap-severity sev-'+g.severity+'">'+g.severity+'</span></div>'+
      '<div style="font-size:11px;color:var(--dim);margin-bottom:8px">'+g.desc+'</div>'+
      '<div style="display:flex;gap:6px;flex-wrap:wrap">'+g.engines.map(function(e){
        return '<span style="font-size:10px;padding:2px 8px;border-radius:4px;background:rgba(255,255,255,0.05);border:1px solid var(--border)">'+e+'</span>';
      }).join('')+'</div></div>';
  });
  document.getElementById('gaps-content').innerHTML=html;
}

function renderScraper(){
  if(!scraperData)return;
  var html='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px">';
  scraperData.states.forEach(function(s){
    var sc=s.status==='RUNNING'?'var(--green)':s.status==='QUEUED'?'var(--yellow)':s.status==='IDLE'?'var(--dim)':'var(--blue)';
    html+='<div style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:14px;border-top:3px solid '+sc+'">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'+
      '<span style="font-weight:600;font-size:13px">'+s.name+'</span>'+
      '<span style="font-size:10px;padding:2px 8px;border-radius:4px;background:rgba(0,0,0,0.3);color:'+sc+'">'+s.status+'</span></div>'+
      '<div style="font-size:11px;color:var(--dim);margin-bottom:6px">'+s.desc+'</div>'+
      '<div class="progress" style="height:4px;margin-bottom:6px"><div class="progress-fill" style="width:'+s.progress+'%;background:'+sc+'"></div></div>'+
      '<div style="display:flex;justify-content:space-between;font-size:10px;color:var(--dim)"><span>'+s.progress+'%</span><span>'+s.lastRun+'</span></div></div>';
  });
  html+='</div>';
  document.getElementById('scraper-content').innerHTML=html;
}
</script>
<script>
function renderInfra(){
  if(!infraData)return;
  var html='<div style="display:flex;gap:12px;margin-bottom:16px">'+
    '<div class="stat-card" style="flex:1"><div class="label">Total Systems</div><div class="value" style="color:var(--teal)">'+infraData.totalSystems+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">Operational</div><div class="value" style="color:var(--green)">'+infraData.operational+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">Uptime</div><div class="value">'+infraData.uptime+'</div></div>'+
    '<div class="stat-card" style="flex:1"><div class="label">Warnings</div><div class="value" style="color:var(--yellow)">'+infraData.warnings+'</div></div></div>';
  var cats={};
  infraData.systems.forEach(function(s){if(!cats[s.category])cats[s.category]=[];cats[s.category].push(s)});
  Object.keys(cats).forEach(function(cat){
    html+='<div style="margin-bottom:16px"><div style="font-weight:600;font-size:13px;margin-bottom:8px;color:var(--purple)">'+cat+'</div>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px">';
    cats[cat].forEach(function(s){
      var sc=s.status==='\\u2705'?'var(--green)':s.status==='\\u26A0\\uFE0F'?'var(--yellow)':'var(--red)';
      html+='<div style="padding:10px 12px;background:var(--bg2);border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;gap:10px">'+
        '<span style="font-size:16px">'+s.status+'</span>'+
        '<div style="flex:1"><div style="font-size:12px;font-weight:500">'+s.name+'</div>'+
        '<div style="font-size:10px;color:var(--dim)">'+s.detail+'</div></div></div>';
    });
    html+='</div></div>';
  });
  document.getElementById('infra-content').innerHTML=html;
}

// Boot
loadAll();
</script>
</body></html>`;

// === MAIN FETCH HANDLER ===
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const cors = { "Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type" };
    if (request.method === "OPTIONS") return new Response(null, { headers:cors });
    try {
      if (path === "/api/r2/buckets") return jsonResponse(await listBuckets(env), cors);
      if (path.startsWith("/api/r2/browse/")) return jsonResponse(await browseBucket(env, path), cors);
      if (path === "/api/engines") return jsonResponse(ENGINE_REGISTRY, cors);
      if (path === "/api/gaps") return jsonResponse(await analyzeGaps(env), cors);
      if (path === "/api/scraper") return jsonResponse(SCRAPER_STATES, cors);
      if (path === "/api/infra") return jsonResponse(await getInfraStatus(env), cors);
      if (path === "/health") return jsonResponse({ status:"OPERATIONAL", ts:new Date().toISOString(), version:"2.0.0", workers:24, engines:ENGINE_REGISTRY.tiers.reduce((a,t)=>a+t.engines.length,0) }, cors);
      return new Response(DASHBOARD_HTML, { headers:{"Content-Type":"text/html; charset=utf-8",...cors} });
    } catch(err) { return jsonResponse({ error:err.message, stack:err.stack }, cors, 500); }
  }
};
