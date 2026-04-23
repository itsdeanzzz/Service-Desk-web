import { useState, useRef, useEffect, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const CURRENT_AGENT = {
  id:"USR-001", first:"Alice", last:"Nguyen", dept:"Technology",
  title:"IT Manager", role:"IT Staff", email:"alice.nguyen@company.com", phone:"0412 000 001"
};

const USERS = [
  { id:"USR-001", first:"Alice",    last:"Nguyen",   dept:"Technology",  office:"Level 3, Sydney HQ", title:"IT Manager",            role:"IT Staff",  email:"alice.nguyen@company.com",   phone:"0412 000 001" },
  { id:"USR-002", first:"Ben",      last:"Okafor",   dept:"Finance",     office:"Level 2, Sydney HQ", title:"Senior Analyst",        role:"End User",  email:"ben.okafor@company.com",     phone:"0412 000 002" },
  { id:"USR-003", first:"Clara",    last:"Smith",    dept:"HR",          office:"Level 4, Sydney HQ", title:"HR Business Partner",   role:"End User",  email:"clara.smith@company.com",    phone:"0412 000 003" },
  { id:"USR-004", first:"David",    last:"Park",     dept:"Technology",  office:"Level 3, Sydney HQ", title:"Systems Administrator", role:"IT Staff",  email:"david.park@company.com",     phone:"0412 000 004" },
  { id:"USR-005", first:"Emma",     last:"Johnson",  dept:"Operations",  office:"Level 1, Melbourne", title:"Operations Manager",    role:"Manager",   email:"emma.johnson@company.com",   phone:"0412 000 005" },
  { id:"USR-006", first:"Frank",    last:"Russo",    dept:"Sales",       office:"Level 5, Sydney HQ", title:"Account Executive",     role:"End User",  email:"frank.russo@company.com",    phone:"0412 000 006" },
  { id:"USR-007", first:"Grace",    last:"Williams", dept:"Marketing",   office:"Level 5, Sydney HQ", title:"Marketing Coordinator", role:"End User",  email:"grace.williams@company.com", phone:"0412 000 007" },
  { id:"USR-008", first:"Henry",    last:"Chen",     dept:"Technology",  office:"Level 3, Sydney HQ", title:"Help Desk Technician",  role:"IT Staff",  email:"henry.chen@company.com",     phone:"0412 000 008" },
  { id:"USR-009", first:"Isabella", last:"Patel",    dept:"Finance",     office:"Level 2, Sydney HQ", title:"CFO",                   role:"Executive", email:"isabella.patel@company.com", phone:"0412 000 009" },
  { id:"USR-010", first:"James",    last:"Thompson", dept:"Operations",  office:"Level 1, Melbourne", title:"Logistics Coordinator", role:"End User",  email:"james.thompson@company.com", phone:"0412 000 010" },
];

const ASSETS = [
  { serial:"SN-DELL-001", ci:"Computer",    type:"Laptop",        mfr:"Dell",    model:"Latitude 5540",    status:"Assigned", user:"USR-002" },
  { serial:"SN-DELL-002", ci:"Computer",    type:"Laptop",        mfr:"Dell",    model:"Latitude 5540",    status:"Assigned", user:"USR-003" },
  { serial:"SN-APPL-001", ci:"Computer",    type:"Laptop",        mfr:"Apple",   model:"MacBook Pro 14",   status:"Assigned", user:"USR-005" },
  { serial:"SN-HP-001",   ci:"Computer",    type:"Desktop",       mfr:"HP",      model:"EliteDesk 800 G6", status:"Storage",  user:"" },
  { serial:"SN-SAM-001",  ci:"Tablet",      type:"Tablet",        mfr:"Samsung", model:"Galaxy Tab S9",    status:"Assigned", user:"USR-006" },
  { serial:"SN-APPL-002", ci:"Mobile Phone",type:"Smartphone",    mfr:"Apple",   model:"iPhone 14 Pro",    status:"Assigned", user:"USR-009" },
  { serial:"SN-EPSO-001", ci:"Printer",     type:"Multifunction", mfr:"Epson",   model:"WorkForce Pro",    status:"Storage",  user:"" },
  { serial:"SN-SAM-002",  ci:"Mobile Phone",type:"Smartphone",    mfr:"Samsung", model:"Galaxy S23",       status:"Lost",     user:"USR-007" },
  { serial:"SN-LOGI-001", ci:"Peripherals", type:"Keyboard",      mfr:"Logitech",model:"MX Keys",          status:"Assigned", user:"USR-001" },
];

const CATEGORIES = [
  ["Administration","GovConnect","Expense8","Service Request"],
  ["Administration","GovConnect","Intranet","Service Request"],
  ["Administration","GovConnect","Portal","Service Request"],
  ["Administration","GovConnect","SAP","Service Request"],
  ["Administration","Group Drives","Fault","Incident"],
  ["Administration","Group Drives","Information","Service Request"],
  ["Administration","Group Drives","Permissions","Service Request"],
  ["Administration","HR","Name Change","Service Request"],
  ["Administration","HR","Query","Service Request"],
  ["Administration","HR","Staff Commencing","Service Request"],
  ["Administration","HR","Staff Separation","Service Request"],
  ["Administration","Intranet/Portal","Enhancement","Service Request"],
  ["Administration","Intranet/Portal","Fault","Incident"],
  ["Administration","Intranet/Portal","Information","Service Request"],
  ["Administration","Notification Email","Notification","Service Request"],
  ["Administration","Shared Mailbox","Auto-Reply","Service Request"],
  ["Administration","Shared Mailbox","Fault","Incident"],
  ["Administration","Shared Mailbox","Information","Service Request"],
  ["Administration","Shared Mailbox","Permissions","Service Request"],
  ["Administration","SharePoint","Fault","Incident"],
  ["Administration","SharePoint","Information","Service Request"],
  ["Administration","SharePoint","Permissions","Service Request"],
  ["Administration","User Administration","Account Unlock","Incident"],
  ["Administration","User Administration","Distribution Group","Service Request"],
  ["Administration","User Administration","MFA Fault","Incident"],
  ["Administration","User Administration","Password Reset","Service Request"],
  ["Administration","User Administration","Security Group","Service Request"],
  ["Administration","User Administration","User Data","Service Request"],
  ["Application","CMS","Application Fault","Incident"],
  ["Application","CMS","Authentication Fault","Incident"],
  ["Application","CMS","Offboarding","Service Request"],
  ["Application","CMS","Onboarding","Service Request"],
  ["Application","CMS","Service Request","Service Request"],
  ["Application","LimoConnect","Application Fault","Incident"],
  ["Application","LimoConnect","Authentication Fault","Incident"],
  ["Application","LimoConnect","Offboarding","Service Request"],
  ["Application","LimoConnect","Onboarding","Service Request"],
  ["Application","MORIS","Access Request","Service Request"],
  ["Application","MORIS","Enhancement","Service Request"],
  ["Application","MORIS","Fault","Incident"],
  ["Application","MORIS","Information","Service Request"],
  ["Application","MORIS","Permissions","Service Request"],
  ["Hardware","AV Support","Configure","Service Request"],
  ["Hardware","AV Support","Fault","Incident"],
  ["Hardware","AV Support","Information","Service Request"],
  ["Hardware","Desktop","Disposal","Service Request"],
  ["Hardware","Desktop","Fault","Incident"],
  ["Hardware","Desktop","Information","Service Request"],
  ["Hardware","Desktop","New","Service Request"],
  ["Hardware","Desktop","Relocate","Service Request"],
  ["Hardware","iPad","Apps","Service Request"],
  ["Hardware","iPad","Damaged","Incident"],
  ["Hardware","iPad","Disposal","Service Request"],
  ["Hardware","iPad","Fault","Incident"],
  ["Hardware","iPad","Information","Service Request"],
  ["Hardware","iPad","Lost/ Misplaced/ Stolen","Incident"],
  ["Hardware","iPad","New","Service Request"],
  ["Hardware","iPad","Passcode Reset","Service Request"],
  ["Hardware","iPhone","Apps","Service Request"],
  ["Hardware","iPhone","Damaged","Incident"],
  ["Hardware","iPhone","Disposal","Service Request"],
  ["Hardware","iPhone","Fault","Incident"],
  ["Hardware","iPhone","Information","Service Request"],
  ["Hardware","iPhone","Lost/ Misplaced/ Stolen","Incident"],
  ["Hardware","iPhone","New","Service Request"],
  ["Hardware","iPhone","Passcode Reset","Service Request"],
  ["Hardware","iPhone","Service Transfer","Service Request"],
  ["Hardware","Laptop","Damaged","Incident"],
  ["Hardware","Laptop","Disposal","Service Request"],
  ["Hardware","Laptop","Fault","Incident"],
  ["Hardware","Laptop","Information","Service Request"],
  ["Hardware","Laptop","Lost/ Misplaced/ Stolen","Incident"],
  ["Hardware","Laptop","New","Service Request"],
  ["Hardware","Laptop","Reimage","Incident"],
  ["Hardware","Monitor","Disposal","Service Request"],
  ["Hardware","Monitor","Fault","Incident"],
  ["Hardware","Monitor","Information","Service Request"],
  ["Hardware","Monitor","New","Service Request"],
  ["Hardware","Monitor","Relocate","Service Request"],
  ["Hardware","Peripherals","Disposal","Service Request"],
  ["Hardware","Peripherals","Fault","Incident"],
  ["Hardware","Peripherals","Information","Service Request"],
  ["Hardware","Peripherals","New","Service Request"],
  ["Hardware","Peripherals","Relocate","Service Request"],
  ["Hardware","Printing","Configure","Service Request"],
  ["Hardware","Printing","Disposal","Service Request"],
  ["Hardware","Printing","Fault","Incident"],
  ["Hardware","Printing","Information","Service Request"],
  ["Hardware","Printing","New","Service Request"],
  ["Hardware","Printing","Relocate","Service Request"],
  ["Hardware","Printing","Toner Request","Service Request"],
  ["Operations","Cyber Security","Anti-Virus","Incident"],
  ["Operations","Cyber Security","Application Request","Service Request"],
  ["Operations","Cyber Security","Cyber Security","Incident"],
  ["Operations","Cyber Security","Overseas Travel","Service Request"],
  ["Operations","Cyber Security","Spam E-mail","Incident"],
  ["Operations","Cyber Security","Vendor Offboarding","Service Request"],
  ["Operations","Cyber Security","Vendor Onboarding","Service Request"],
  ["Operations","Internet","Configure","Service Request"],
  ["Operations","Internet","Fault","Incident"],
  ["Operations","Internet","Outage","Incident"],
  ["Operations","Network","Configure","Service Request"],
  ["Operations","Network","Fault","Incident"],
  ["Operations","Network","Outage","Incident"],
  ["Operations","Network","Patching","Service Request"],
  ["Operations","W365","Configure","Service Request"],
  ["Operations","W365","Fault","Incident"],
  ["Operations","W365","Outage","Incident"],
  ["Operations","WiFi","Configure","Service Request"],
  ["Operations","WiFi","Fault","Incident"],
  ["Operations","WiFi","Guest Account","Service Request"],
  ["Operations","WiFi","Outage","Incident"],
  ["SectorLink","eCabinet","Application Fault","Incident"],
  ["SectorLink","eCabinet","Authentication Fault","Incident"],
  ["SectorLink","eCabinet","Offboarding","Service Request"],
  ["SectorLink","eCabinet","Onboarding","Service Request"],
  ["SectorLink","eCabinet","Service Request","Service Request"],
  ["SectorLink","GOView","Application Fault","Incident"],
  ["SectorLink","GOView","Authentication Fault","Incident"],
  ["SectorLink","GOView","Offboarding","Service Request"],
  ["SectorLink","GOView","Onboarding","Service Request"],
  ["SectorLink","GOView","Service Request","Service Request"],
  ["SectorLink","iSentia","Application Fault","Incident"],
  ["SectorLink","iSentia","Authentication Fault","Incident"],
  ["SectorLink","iSentia","Offboarding","Service Request"],
  ["SectorLink","iSentia","Onboarding","Service Request"],
  ["SectorLink","iSentia","Service Request","Service Request"],
  ["SectorLink","People Directory","Application Fault","Incident"],
  ["SectorLink","People Directory","Authentication Fault","Incident"],
  ["SectorLink","People Directory","Offboarding","Service Request"],
  ["SectorLink","People Directory","Onboarding","Service Request"],
  ["SectorLink","People Directory","Service Request","Service Request"],
  ["SectorLink","SectorLink Platform","Configure","Service Request"],
  ["SectorLink","SectorLink Platform","Fault","Incident"],
  ["SectorLink","SectorLink Platform","Service Request","Service Request"],
  ["SectorLink","TrendAtlas","Application Fault","Incident"],
  ["SectorLink","TrendAtlas","Authentication Fault","Incident"],
  ["SectorLink","TrendAtlas","Offboarding","Service Request"],
  ["SectorLink","TrendAtlas","Onboarding","Service Request"],
  ["SectorLink","TrendAtlas","Service Request","Service Request"],
  ["Software","Adobe","Fault","Incident"],
  ["Software","Adobe","Information","Service Request"],
  ["Software","Adobe","Install","Service Request"],
  ["Software","Browsers","Fault","Incident"],
  ["Software","Browsers","File Sharing","Service Request"],
  ["Software","Browsers","Information","Service Request"],
  ["Software","Browsers","Install","Service Request"],
  ["Software","Browsers","Website Blocked","Service Request"],
  ["Software","LastPass","Fault","Incident"],
  ["Software","LastPass","Information","Service Request"],
  ["Software","LastPass","Install","Service Request"],
  ["Software","LastPass","New Account","Service Request"],
  ["Software","MS Office Suite","Fault","Incident"],
  ["Software","MS Office Suite","Information","Service Request"],
  ["Software","MS Office Suite","Install","Service Request"],
  ["Software","MS Office Suite","Permissions","Service Request"],
  ["Software","MS OneDrive","Fault","Incident"],
  ["Software","MS OneDrive","Information","Service Request"],
  ["Software","MS OneDrive","Install","Service Request"],
  ["Software","MS OneDrive","Permissions","Service Request"],
  ["Software","MS Teams","Fault","Incident"],
  ["Software","MS Teams","Information","Service Request"],
  ["Software","MS Teams","Install","Service Request"],
  ["Software","MS Teams","Permissions","Service Request"],
  ["Software","Other","Fault","Service Request"],
  ["Software","Other","Information","Service Request"],
  ["Software","Other","Install","Service Request"],
];

const SERVICES = [...new Set(CATEGORIES.map(r=>r[0]))];
const getCats  = svc => [...new Set(CATEGORIES.filter(r=>r[0]===svc).map(r=>r[1]))];
const getSubs  = (svc,cat) => [...new Set(CATEGORIES.filter(r=>r[0]===svc&&r[1]===cat).map(r=>r[2]))];
const getIType = (svc,cat,sub) => { const r=CATEGORIES.find(r=>r[0]===svc&&r[1]===cat&&r[2]===sub); return r?r[3]:""; };

const SEED_TICKETS = [
  { id:"TKT-2024-001", date:"2024-03-01", status:"Resolved",    priority:"Medium",   caller:"USR-002", service:"Software",       category:"MS Office Suite",     subcategory:"Fault",              incidentType:"Incident",        tech:"USR-001", asset:"", description:"User unable to open Outlook after Windows update.", notes:[{by:"USR-001",at:"2024-03-01 09:15",text:"Confirmed issue — profile corrupt. Rebuilding."},{by:"USR-001",at:"2024-03-02 11:00",text:"Reinstalled Office 365 licence. Resolved."}], resolved:"2024-03-02" },
  { id:"TKT-2024-002", date:"2024-03-05", status:"Resolved",    priority:"High",     caller:"USR-003", service:"Hardware",        category:"Laptop",              subcategory:"Damaged",            incidentType:"Incident",        tech:"USR-004", asset:"SN-DELL-002", description:"Screen cracked after drop. Device unusable.", notes:[{by:"USR-004",at:"2024-03-06 14:00",text:"Replaced LCD panel. Device returned to user."}], resolved:"2024-03-06" },
  { id:"TKT-2024-003", date:"2024-03-10", status:"In Progress", priority:"Critical", caller:"USR-009", service:"Operations",      category:"Network",             subcategory:"Outage",             incidentType:"Incident",        tech:"USR-001", asset:"", description:"Complete network outage on Level 2. Finance team unable to work.", notes:[{by:"USR-001",at:"2024-03-10 08:30",text:"Escalated to network team. Core switch under investigation."}], resolved:"" },
  { id:"TKT-2024-004", date:"2024-03-12", status:"Open",        priority:"Low",      caller:"USR-006", service:"Administration",  category:"User Administration",  subcategory:"Security Group",     incidentType:"Service Request", tech:"USR-008", asset:"", description:"Request to add Frank Russo to the Sales-Reports security group.", notes:[], resolved:"" },
  { id:"TKT-2024-005", date:"2024-03-14", status:"On Hold",     priority:"Medium",   caller:"USR-005", service:"Operations",      category:"WiFi",                 subcategory:"Fault",              incidentType:"Incident",        tech:"USR-004", asset:"", description:"WiFi dropping intermittently in Melbourne office meeting rooms.", notes:[{by:"USR-004",at:"2024-03-15 10:00",text:"Awaiting vendor response re: AP firmware patch."}], resolved:"" },
  { id:"TKT-2024-006", date:"2024-03-15", status:"Open",        priority:"Low",      caller:"USR-007", service:"Hardware",        category:"Laptop",               subcategory:"New",                incidentType:"Service Request", tech:"USR-008", asset:"", description:"New laptop required for incoming contractor starting 01/04.", notes:[], resolved:"" },
  { id:"TKT-2024-007", date:"2024-03-18", status:"Resolved",    priority:"Medium",   caller:"USR-010", service:"Hardware",        category:"Printing",             subcategory:"Fault",              incidentType:"Incident",        tech:"USR-008", asset:"SN-EPSO-001", description:"Finance printer not picking up paper from tray 2.", notes:[{by:"USR-008",at:"2024-03-18 15:30",text:"Cleared jam, replaced worn roller. Tested OK."}], resolved:"2024-03-18" },
  { id:"TKT-2024-008", date:"2024-03-19", status:"Open",        priority:"High",     caller:"USR-002", service:"Administration",  category:"User Administration",  subcategory:"MFA Fault",          incidentType:"Incident",        tech:"USR-001", asset:"", description:"Ben locked out of MFA — authenticator app deleted from old phone.", notes:[], resolved:"" },
  { id:"TKT-2024-009", date:"2024-03-20", status:"Open",        priority:"Medium",   caller:"USR-002", service:"Software",        category:"MS Teams",             subcategory:"Fault",              incidentType:"Incident",        tech:"USR-008", asset:"", description:"Teams crashes on startup after latest update.", notes:[], resolved:"" },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const userName  = uid => { const u=USERS.find(u=>u.id===uid); return u?`${u.first} ${u.last}`:"—"; };
const userObj   = uid => USERS.find(u=>u.id===uid);
const assetDesc = s   => { const a=ASSETS.find(a=>a.serial===s); return a?`${a.model} (${a.mfr})`:""; };
const today     = ()  => new Date().toISOString().split("T")[0];
const nowStr    = ()  => { const d=new Date(); return `${d.toISOString().split("T")[0]} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`; };
const nextID    = ts  => { const yr=new Date().getFullYear(); const nums=ts.filter(t=>t.id.startsWith(`TKT-${yr}`)).map(t=>parseInt(t.id.split("-")[2]||0)); return `TKT-${yr}-${String((nums.length?Math.max(...nums):0)+1).padStart(3,"0")}`; };
const isOpen    = t   => !["Resolved","Closed","Cancelled"].includes(t.status);

const STATUS_META = {
  "Open":        { color:"#3b82f6", bg:"#1d3a6e22" },
  "In Progress": { color:"#f59e0b", bg:"#78350f22" },
  "On Hold":     { color:"#a78bfa", bg:"#4c1d9522" },
  "Resolved":    { color:"#10b981", bg:"#05422422" },
  "Closed":      { color:"#6b7280", bg:"#37415122" },
  "Cancelled":   { color:"#ef4444", bg:"#7f1d1d22" },
};
const PRIORITY_META = {
  Critical:{ color:"#ef4444", dot:"🔴" },
  High:    { color:"#f97316", dot:"🟠" },
  Medium:  { color:"#f59e0b", dot:"🟡" },
  Low:     { color:"#10b981", dot:"🟢" },
};
const ASSET_STATUS_COLOR = { Assigned:"#10b981", Storage:"#3b82f6", Lost:"#ef4444", Disposed:"#6b7280" };

// ─────────────────────────────────────────────────────────────────────────────
// STYLE ATOMS
// ─────────────────────────────────────────────────────────────────────────────
const Badge = ({ label, color, bg }) => (
  <span style={{ background:bg||(color+"18"), color, border:`1px solid ${color}33`, borderRadius:4, padding:"2px 8px", fontSize:11, fontWeight:700, letterSpacing:.5, whiteSpace:"nowrap", display:"inline-block" }}>{label}</span>
);

const Avatar = ({ user, size=36 }) => {
  if (!user) return null;
  const hue = (user.id.charCodeAt(4)*47)%360;
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:`hsl(${hue},55%,22%)`, border:`2px solid hsl(${hue},55%,35%)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.35, fontWeight:800, color:`hsl(${hue},80%,75%)`, flexShrink:0, letterSpacing:-0.5, userSelect:"none" }}>
      {user.first[0]}{user.last[0]}
    </div>
  );
};

const Divider = ({ label }) => (
  <div style={{ display:"flex", alignItems:"center", gap:10, margin:"14px 0 10px" }}>
    <div style={{ flex:1, height:1, background:"#1e293b" }} />
    {label && <span style={{ fontSize:9, fontWeight:800, letterSpacing:2, textTransform:"uppercase", color:"#334155", whiteSpace:"nowrap" }}>{label}</span>}
    <div style={{ flex:1, height:1, background:"#1e293b" }} />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// TICKET CARD (compact row used in lists)
// ─────────────────────────────────────────────────────────────────────────────
function TicketCard({ t, onClick, showCaller }) {
  const sm = STATUS_META[t.status]||{color:"#64748b",bg:"#33415122"};
  const pm = PRIORITY_META[t.priority]||{color:"#64748b",dot:""};
  return (
    <div onClick={()=>onClick(t)}
      style={{ background:"#0a1628", border:"1px solid #1a2a45", borderRadius:9, padding:"11px 14px", cursor:"pointer", transition:"all .12s", marginBottom:7 }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor="#2563eb77"; e.currentTarget.style.background="#0d1e38"; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor="#1a2a45";  e.currentTarget.style.background="#0a1628"; }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:8, marginBottom:5 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ color:"#38bdf8", fontWeight:800, fontSize:11, fontFamily:"'DM Mono',monospace" }}>{t.id}</span>
          <span style={{ fontSize:10, color:"#334155" }}>{t.date}</span>
        </div>
        <div style={{ display:"flex", gap:5, flexShrink:0 }}>
          <Badge label={t.status} color={sm.color} bg={sm.bg} />
          <span title={t.priority} style={{ fontSize:13, lineHeight:1 }}>{pm.dot}</span>
        </div>
      </div>
      <div style={{ fontSize:12, color:"#94a3b8", marginBottom:5, lineHeight:1.45, overflow:"hidden", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical" }}>{t.description||"No description."}</div>
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <span style={{ fontSize:10, color:"#475569" }}>{t.service} › {t.category}</span>
        {showCaller && <span style={{ fontSize:10, color:"#475569" }}>Caller: <span style={{color:"#64748b"}}>{userName(t.caller)}</span></span>}
        {t.tech && <span style={{ fontSize:10, color:"#475569" }}>Tech: <span style={{color:"#64748b"}}>{userName(t.tech)}</span></span>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TICKET FORM
// ─────────────────────────────────────────────────────────────────────────────
function TicketForm({ initial, lockedCaller, onSubmit, onCancel, isEdit }) {
  const [f, setF] = useState(initial || { status:"Open", priority:"", caller:lockedCaller||"", service:"", category:"", subcategory:"", tech:"", asset:"", description:"", sla:"", resolved:"", newNote:"" });
  const [errs, setErrs] = useState({});

  const set = (k,v) => {
    setF(p => { const n={...p,[k]:v}; if(k==="service"){n.category="";n.subcategory="";} if(k==="category"){n.subcategory="";} return n; });
    setErrs(e=>({...e,[k]:false}));
  };

  const cats  = f.service ? getCats(f.service) : [];
  const subs  = f.service && f.category ? getSubs(f.service,f.category) : [];
  const itype = getIType(f.service,f.category,f.subcategory);
  const callerU = userObj(f.caller);

  const validate = () => {
    const req = isEdit ? {status:"Status"} : {priority:"Priority",caller:"Caller",service:"Service",category:"Category",subcategory:"Subcategory",description:"Description"};
    const e={};
    Object.entries(req).forEach(([k,l])=>{ if(!f[k]) e[k]=`${l} required`; });
    setErrs(e);
    return !Object.keys(e).length;
  };

  const I = { background:"#070f1d", border:"1px solid #1e293b", borderRadius:6, color:"#e2e8f0", padding:"7px 11px", fontSize:13, outline:"none", width:"100%", fontFamily:"inherit" };
  const S = v => ({ ...I, color:v?"#e2e8f0":"#475569", cursor:"pointer" });
  const L = ({ children, req }) => <label style={{ fontSize:10, fontWeight:700, letterSpacing:.8, textTransform:"uppercase", color:"#475569", display:"block", marginBottom:4 }}>{children}{req&&<span style={{color:"#ef4444"}}> *</span>}</label>;
  const Err = ({ k }) => errs[k] ? <span style={{color:"#ef4444",fontSize:10,marginTop:2,display:"block"}}>{errs[k]}</span> : null;

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      {!isEdit && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
            <div>
              <L req>Caller</L>
              {lockedCaller
                ? <div style={{...I,color:"#64748b",display:"flex",alignItems:"center",gap:8}}><Avatar user={callerU} size={18}/><span style={{color:"#94a3b8"}}>{userName(f.caller)}</span></div>
                : <select value={f.caller} onChange={e=>set("caller",e.target.value)} style={S(f.caller)}><option value="">Select caller…</option>{USERS.map(u=><option key={u.id} value={u.id}>{u.first} {u.last}</option>)}</select>}
              <Err k="caller"/>
            </div>
            <div><L>Email</L><div style={{...I,color:"#64748b"}}>{callerU?.email||"—"}</div></div>
            <div><L>Office</L><div style={{...I,color:"#64748b"}}>{callerU?.office||"—"}</div></div>
          </div>
          <Divider label="Classification"/>
        </>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12 }}>
        {["service","category","subcategory"].map((k,i)=>{
          const opts=i===0?SERVICES:i===1?cats:subs;
          const dis=i===1?!f.service:i===2?!f.category:false;
          return (
            <div key={k}>
              <L req={!isEdit}>{["Service","Category","Subcategory"][i]}</L>
              <select value={f[k]} onChange={e=>set(k,e.target.value)} disabled={dis} style={{...S(f[k]),opacity:dis?.4:1}}>
                <option value="">{dis?"← First":["Service…","Category…","Subcategory…"][i]}</option>
                {opts.map(o=><option key={o} value={o}>{o}</option>)}
              </select>
              <Err k={k}/>
            </div>
          );
        })}
        <div>
          <L>Incident Type</L>
          <div style={{...I,display:"flex",alignItems:"center",gap:6}}>
            {itype ? <Badge label={itype} color={itype==="Incident"?"#ef4444":"#3b82f6"}/> : <span style={{color:"#334155",fontStyle:"italic",fontSize:11}}>Auto-resolved</span>}
          </div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12 }}>
        <div>
          <L req={isEdit}>Status</L>
          <select value={f.status} onChange={e=>set("status",e.target.value)} style={S(f.status)}>
            {["Open","In Progress","On Hold","Resolved","Closed","Cancelled"].map(s=><option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <L req={!isEdit}>Priority</L>
          <select value={f.priority} onChange={e=>set("priority",e.target.value)} style={S(f.priority)}>
            <option value="">Select…</option>
            {["Critical","High","Medium","Low"].map(p=><option key={p}>{p}</option>)}
          </select>
          <Err k="priority"/>
        </div>
        <div>
          <L>Technician</L>
          <select value={f.tech} onChange={e=>set("tech",e.target.value)} style={S(f.tech)}>
            <option value="">Unassigned</option>
            {USERS.filter(u=>u.role==="IT Staff").map(u=><option key={u.id} value={u.id}>{u.first} {u.last}</option>)}
          </select>
        </div>
        <div>
          <L>SLA Due</L>
          <input type="date" value={f.sla||""} onChange={e=>set("sla",e.target.value)} style={I}/>
        </div>
      </div>

      <div>
        <L req={!isEdit}>Description</L>
        <textarea value={f.description} onChange={e=>set("description",e.target.value)} rows={3}
          placeholder="Describe the issue or request…"
          style={{...I,resize:"vertical",lineHeight:1.6}}/>
        <Err k="description"/>
      </div>

      {isEdit && (
        <div>
          <L>Add Note / Update</L>
          <textarea value={f.newNote||""} onChange={e=>set("newNote",e.target.value)} rows={2}
            placeholder="Add a progress update or note…"
            style={{...I,resize:"vertical",lineHeight:1.6}}/>
        </div>
      )}

      <div style={{ display:"flex", justifyContent:"flex-end", gap:10, paddingTop:4 }}>
        <button onClick={onCancel} style={{ padding:"8px 18px", borderRadius:7, border:"1px solid #1e293b", background:"transparent", color:"#64748b", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
        <button onClick={()=>{ if(validate()) onSubmit({...f,incidentType:itype}); }}
          style={{ padding:"8px 22px", borderRadius:7, border:"none", background:"linear-gradient(135deg,#1d4ed8,#2563eb)", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
          {isEdit?"Save Changes":"Submit Ticket"}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TICKET DETAIL PANEL (slide-over)
// ─────────────────────────────────────────────────────────────────────────────
function TicketDetail({ ticket, onClose, onSave }) {
  const [editing, setEditing] = useState(false);
  if (!ticket) return null;
  const sm = STATUS_META[ticket.status]||{color:"#64748b"};
  const pm = PRIORITY_META[ticket.priority]||{color:"#64748b",dot:""};
  const callerU = userObj(ticket.caller);
  const techU   = userObj(ticket.tech);

  return (
    <div style={{ position:"fixed", inset:0, background:"#00000085", zIndex:300, display:"flex", alignItems:"flex-start", justifyContent:"flex-end" }}
      onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{ width:"min(700px,95vw)", height:"100vh", background:"#08111e", borderLeft:"1px solid #1e293b", display:"flex", flexDirection:"column", animation:"slideRight .2s ease", overflowY:"auto" }}>
        {/* Header */}
        <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid #1e293b", background:"#060f1e", position:"sticky", top:0, zIndex:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:4 }}>
                <span style={{ color:"#38bdf8", fontWeight:800, fontSize:15, fontFamily:"'DM Mono',monospace" }}>{ticket.id}</span>
                <Badge label={ticket.status} color={sm.color}/>
                <span style={{fontSize:14}}>{pm.dot}</span>
                <span style={{fontSize:12,fontWeight:700,color:pm.color}}>{ticket.priority}</span>
                {ticket.incidentType && <Badge label={ticket.incidentType} color={ticket.incidentType==="Incident"?"#ef4444":"#3b82f6"}/>}
              </div>
              <div style={{ fontSize:11, color:"#475569" }}>{ticket.service} › {ticket.category} › {ticket.subcategory}</div>
              <div style={{ fontSize:10, color:"#334155", marginTop:2 }}>Raised {ticket.date}</div>
            </div>
            <div style={{ display:"flex", gap:7 }}>
              {!editing && <button onClick={()=>setEditing(true)} style={{ background:"#1e293b", border:"none", color:"#94a3b8", borderRadius:6, padding:"5px 13px", cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:600 }}>✏️ Edit</button>}
              <button onClick={onClose} style={{ background:"#1e293b", border:"none", color:"#94a3b8", borderRadius:6, width:30, height:30, cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
            </div>
          </div>
        </div>

        <div style={{ padding:"18px 22px", flex:1 }}>
          {/* Description */}
          <div style={{ background:"#0a1628", borderRadius:8, padding:"13px 15px", marginBottom:14, border:"1px solid #1e293b" }}>
            <div style={{ fontSize:9, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:"#475569", marginBottom:5 }}>Description</div>
            <div style={{ fontSize:13, color:"#cbd5e1", lineHeight:1.7 }}>{ticket.description||"No description."}</div>
          </div>

          {/* Edit form */}
          {editing && (
            <div style={{ background:"#0a1628", borderRadius:8, padding:"14px", marginBottom:14, border:"1px solid #2563eb44" }}>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:"#3b82f6", marginBottom:12 }}>Editing</div>
              <TicketForm initial={{...ticket,newNote:""}} isEdit
                onSubmit={u=>{ onSave(ticket.id,u); setEditing(false); }}
                onCancel={()=>setEditing(false)}/>
            </div>
          )}

          {/* Caller + Tech */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            {[["Caller",callerU],["Technician",techU]].map(([lbl,u])=>(
              <div key={lbl} style={{ background:"#0a1628", borderRadius:8, padding:"12px 14px", border:"1px solid #1e293b" }}>
                <div style={{ fontSize:9, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:"#475569", marginBottom:7 }}>{lbl}</div>
                {u ? (
                  <div style={{ display:"flex", gap:9, alignItems:"center" }}>
                    <Avatar user={u} size={30}/>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#e2e8f0" }}>{u.first} {u.last}</div>
                      <div style={{ fontSize:10, color:"#64748b" }}>{u.email}</div>
                      <div style={{ fontSize:10, color:"#475569" }}>{u.dept}</div>
                    </div>
                  </div>
                ) : <span style={{color:"#334155",fontSize:12}}>{lbl==="Technician"?"Unassigned":"—"}</span>}
              </div>
            ))}
          </div>

          {ticket.asset && (
            <div style={{ background:"#0a1628", borderRadius:8, padding:"12px 14px", border:"1px solid #1e293b", marginBottom:14 }}>
              <div style={{ fontSize:9, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:"#475569", marginBottom:4 }}>Asset</div>
              <div style={{ fontSize:12, color:"#cbd5e1", fontFamily:"'DM Mono',monospace" }}>{ticket.asset}</div>
              <div style={{ fontSize:11, color:"#64748b" }}>{assetDesc(ticket.asset)}</div>
            </div>
          )}

          {/* Activity */}
          <Divider label="Activity"/>
          {(ticket.notes||[]).length === 0
            ? <div style={{ fontSize:12, color:"#334155", fontStyle:"italic", marginBottom:8 }}>No activity yet.</div>
            : (ticket.notes||[]).map((n,i)=>(
              <div key={i} style={{ display:"flex", gap:10, marginBottom:10 }}>
                <Avatar user={userObj(n.by)} size={26}/>
                <div style={{ flex:1, background:"#0a1628", borderRadius:7, padding:"9px 12px", border:"1px solid #1e293b" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                    <span style={{ fontSize:11, fontWeight:700, color:"#94a3b8" }}>{userName(n.by)}</span>
                    <span style={{ fontSize:9, color:"#334155", fontFamily:"'DM Mono',monospace" }}>{n.at}</span>
                  </div>
                  <div style={{ fontSize:12, color:"#64748b", lineHeight:1.6 }}>{n.text}</div>
                </div>
              </div>
            ))
          }
          {ticket.resolved && (
            <div style={{ background:"#05422422", border:"1px solid #10b98155", borderRadius:7, padding:"9px 13px", display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:11, fontWeight:700, color:"#10b981" }}>✓ Resolved</span>
              <span style={{ fontSize:11, color:"#064e3b" }}>{ticket.resolved}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CALLER LOOKUP VIEW
// ─────────────────────────────────────────────────────────────────────────────
function CallerLookup({ tickets, onNewTicket, onTicketClick }) {
  const [query, setQuery]         = useState("");
  const [selected, setSelected]   = useState(null);
  const [activeTab, setActiveTab] = useState("open");
  const inputRef = useRef();

  useEffect(()=>{ inputRef.current?.focus(); },[]);

  const results = query.length>1 ? USERS.filter(u=>{
    const q=query.toLowerCase();
    return `${u.first} ${u.last}`.toLowerCase().includes(q)||u.email.toLowerCase().includes(q)||u.phone.includes(q)||u.id.toLowerCase().includes(q)||u.dept.toLowerCase().includes(q);
  }) : [];

  const uTickets   = selected ? tickets.filter(t=>t.caller===selected.id) : [];
  const openT      = uTickets.filter(isOpen);
  const historyT   = uTickets.filter(t=>!isOpen(t));
  const uAssets    = selected ? ASSETS.filter(a=>a.user===selected.id) : [];

  return (
    <div style={{ display:"grid", gridTemplateColumns:selected?"350px 1fr":"1fr", height:"calc(100vh - 56px)", overflow:"hidden" }}>

      {/* Search sidebar */}
      <div style={{ borderRight:"1px solid #1e293b", display:"flex", flexDirection:"column", background:"#060f1e", overflow:"hidden" }}>
        <div style={{ padding:"18px 16px 10px" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#64748b", letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>📞 Caller Lookup</div>
          <div style={{ position:"relative" }}>
            <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#334155", fontSize:13, pointerEvents:"none" }}>🔍</span>
            <input ref={inputRef} value={query} onChange={e=>{ setQuery(e.target.value); if(selected) setSelected(null); }}
              placeholder="Name, email, phone, ID…"
              style={{ background:"#0a1628", border:"1px solid #1e293b", borderRadius:8, color:"#e2e8f0", padding:"8px 12px 8px 32px", fontSize:13, outline:"none", width:"100%", fontFamily:"inherit", transition:"border .15s" }}
              onFocus={e=>e.target.style.borderColor="#2563eb"}
              onBlur={e=>e.target.style.borderColor="#1e293b"}/>
          </div>
          {query.length>1 && <div style={{ fontSize:10, color:"#334155", marginTop:5 }}>{results.length} result{results.length!==1?"s":""}</div>}
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"0 10px 12px" }}>
          {results.map(u=>{
            const uOpen = tickets.filter(t=>t.caller===u.id&&isOpen(t)).length;
            const isSel = selected?.id===u.id;
            return (
              <div key={u.id} onClick={()=>{ setSelected(u); setActiveTab("open"); }}
                style={{ display:"flex", gap:10, alignItems:"center", padding:"9px 10px", borderRadius:8, cursor:"pointer", border:`1px solid ${isSel?"#2563eb":"transparent"}`, background:isSel?"#0d1e38":"transparent", marginBottom:3, transition:"all .1s" }}
                onMouseEnter={e=>{ if(!isSel) e.currentTarget.style.background="#0a1628"; }}
                onMouseLeave={e=>{ if(!isSel) e.currentTarget.style.background="transparent"; }}>
                <Avatar user={u} size={36}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"#e2e8f0", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.first} {u.last}</div>
                  <div style={{ fontSize:10, color:"#64748b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.email}</div>
                  <div style={{ fontSize:10, color:"#334155" }}>{u.dept} · {u.phone}</div>
                </div>
                {uOpen>0 && <Badge label={`${uOpen} open`} color="#f59e0b"/>}
              </div>
            );
          })}
          {query.length>1 && results.length===0 && (
            <div style={{ textAlign:"center", padding:"28px", color:"#334155" }}>
              <div style={{ fontSize:22, marginBottom:6 }}>🔎</div>
              <div style={{ fontSize:12 }}>No users found</div>
            </div>
          )}
          {query.length===0 && (
            <div style={{ textAlign:"center", padding:"32px 16px" }}>
              <div style={{ fontSize:30, marginBottom:10 }}>📞</div>
              <div style={{ fontSize:12, color:"#475569", fontWeight:600 }}>Search for a caller</div>
              <div style={{ fontSize:11, color:"#334155", marginTop:5, lineHeight:1.7 }}>Search by name, email,<br/>phone number or user ID</div>
            </div>
          )}
        </div>
      </div>

      {/* Profile panel */}
      {selected && (
        <div style={{ display:"flex", flexDirection:"column", overflowY:"auto", background:"#07101e", animation:"fadeIn .2s ease" }}>
          {/* Profile header */}
          <div style={{ padding:"22px 26px 16px", borderBottom:"1px solid #1e293b", background:"#060f1e" }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:16 }}>
              <Avatar user={selected} size={52}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:20, fontWeight:800, color:"#e2e8f0", letterSpacing:-.3 }}>{selected.first} {selected.last}</div>
                <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{selected.title}</div>
                <div style={{ display:"flex", gap:7, marginTop:7, flexWrap:"wrap" }}>
                  <Badge label={selected.dept} color="#3b82f6"/>
                  <Badge label={selected.role} color={selected.role==="IT Staff"?"#10b981":selected.role==="Executive"?"#f59e0b":"#6b7280"}/>
                </div>
              </div>
              <button onClick={()=>onNewTicket(selected)}
                style={{ background:"linear-gradient(135deg,#1d4ed8,#2563eb)", border:"none", color:"#fff", padding:"9px 16px", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:700, flexShrink:0 }}>
                + New Ticket
              </button>
            </div>

            {/* Info grid */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8, marginBottom:14 }}>
              {[["Email",selected.email],["Phone",selected.phone],["Office",selected.office],["User ID",selected.id]].map(([l,v])=>(
                <div key={l} style={{ background:"#0a1628", borderRadius:7, padding:"9px 11px", border:"1px solid #1e293b" }}>
                  <div style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"#475569", marginBottom:3 }}>{l}</div>
                  <div style={{ fontSize:11, color:"#94a3b8", fontFamily:l==="User ID"?"'DM Mono',monospace":"inherit", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }} title={v}>{v}</div>
                </div>
              ))}
            </div>

            {/* Stat strip */}
            <div style={{ display:"flex", gap:20 }}>
              {[["Open",openT.length,"#f59e0b"],["All Tickets",uTickets.length,"#3b82f6"],["Assets",uAssets.length,"#10b981"]].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", alignItems:"baseline", gap:5 }}>
                  <span style={{ fontSize:20, fontWeight:800, color:c, lineHeight:1 }}>{v}</span>
                  <span style={{ fontSize:11, color:"#475569" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ borderBottom:"1px solid #1e293b", padding:"0 26px", background:"#060f1e", display:"flex" }}>
            {[["open","Open Tickets",openT.length],["history","History",historyT.length],["assets","Assets",uAssets.length]].map(([k,label,cnt])=>(
              <button key={k} onClick={()=>setActiveTab(k)}
                style={{ background:"none", border:"none", borderBottom:`2px solid ${activeTab===k?"#3b82f6":"transparent"}`, color:activeTab===k?"#38bdf8":"#475569", padding:"10px 14px", cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:600, display:"flex", alignItems:"center", gap:5, transition:"color .12s" }}>
                {label}
                <span style={{ background:activeTab===k?"#1d3a6e":"#0f1f3d", color:activeTab===k?"#38bdf8":"#475569", borderRadius:10, padding:"0 6px", fontSize:10, fontWeight:800, lineHeight:"16px" }}>{cnt}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ padding:"18px 26px", flex:1 }}>
            {activeTab==="open" && (
              openT.length===0
                ? <div style={{ textAlign:"center", padding:"36px", color:"#334155" }}><div style={{fontSize:22,marginBottom:7}}>✅</div><div style={{fontSize:12}}>No open tickets</div></div>
                : openT.map(t=><TicketCard key={t.id} t={t} onClick={onTicketClick} showCaller={false}/>)
            )}
            {activeTab==="history" && (
              historyT.length===0
                ? <div style={{ textAlign:"center", padding:"36px", color:"#334155" }}><div style={{fontSize:22,marginBottom:7}}>📂</div><div style={{fontSize:12}}>No ticket history</div></div>
                : historyT.map(t=><TicketCard key={t.id} t={t} onClick={onTicketClick} showCaller={false}/>)
            )}
            {activeTab==="assets" && (
              uAssets.length===0
                ? <div style={{ textAlign:"center", padding:"36px", color:"#334155" }}><div style={{fontSize:22,marginBottom:7}}>💻</div><div style={{fontSize:12}}>No assets assigned</div></div>
                : uAssets.map(a=>(
                  <div key={a.serial} style={{ background:"#0a1628", border:"1px solid #1a2a45", borderRadius:9, padding:"12px 15px", marginBottom:8 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                      <div>
                        <div style={{ fontSize:11, fontWeight:800, color:"#38bdf8", fontFamily:"'DM Mono',monospace", marginBottom:3 }}>{a.serial}</div>
                        <div style={{ fontSize:13, color:"#cbd5e1", fontWeight:600 }}>{a.model}</div>
                        <div style={{ fontSize:11, color:"#64748b" }}>{a.mfr} · {a.ci} · {a.type}</div>
                      </div>
                      <Badge label={a.status} color={ASSET_STATUS_COLOR[a.status]||"#64748b"}/>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
function Dashboard({ tickets, onTicketClick }) {
  const myOpen     = tickets.filter(t=>t.tech===CURRENT_AGENT.id && isOpen(t));
  const teamOpen   = tickets.filter(isOpen);
  const [tFilter, setTFilter] = useState("");

  const kpis = [
    ["Open",           tickets.filter(t=>t.status==="Open").length,        "#3b82f6"],
    ["In Progress",    tickets.filter(t=>t.status==="In Progress").length,  "#f59e0b"],
    ["On Hold",        tickets.filter(t=>t.status==="On Hold").length,      "#a78bfa"],
    ["Resolved",       tickets.filter(t=>t.status==="Resolved").length,     "#10b981"],
    ["My Open",        myOpen.length,                                        "#38bdf8"],
  ];

  const filteredTeam = tFilter ? teamOpen.filter(t=>t.status===tFilter) : teamOpen;

  return (
    <div style={{ padding:"22px 26px", overflowY:"auto", height:"calc(100vh - 56px)" }}>
      {/* Agent bar */}
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:22 }}>
        <Avatar user={CURRENT_AGENT} size={44}/>
        <div>
          <div style={{ fontSize:11, color:"#475569" }}>Good morning</div>
          <div style={{ fontSize:18, fontWeight:800, color:"#e2e8f0", letterSpacing:-.3 }}>{CURRENT_AGENT.first} {CURRENT_AGENT.last}</div>
          <div style={{ fontSize:11, color:"#475569" }}>{CURRENT_AGENT.title} · {CURRENT_AGENT.dept}</div>
        </div>
        <div style={{ flex:1 }}/>
        {tickets.filter(t=>t.priority==="Critical"&&isOpen(t)).length>0 && (
          <div style={{ background:"#7f1d1d33", border:"1px solid #ef444466", borderRadius:8, padding:"8px 14px", display:"flex", alignItems:"center", gap:7 }}>
            <span style={{ fontSize:14 }}>🔴</span>
            <div>
              <div style={{ fontSize:16, fontWeight:800, color:"#ef4444", lineHeight:1 }}>{tickets.filter(t=>t.priority==="Critical"&&isOpen(t)).length}</div>
              <div style={{ fontSize:9, color:"#7f1d1d" }}>Critical open</div>
            </div>
          </div>
        )}
      </div>

      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12, marginBottom:24 }}>
        {kpis.map(([l,v,c])=>(
          <div key={l} style={{ background:"#0a1628", border:`1px solid ${c}20`, borderRadius:10, padding:"13px 16px" }}>
            <div style={{ fontSize:9, fontWeight:700, letterSpacing:1.2, textTransform:"uppercase", color:"#475569", marginBottom:3 }}>{l}</div>
            <div style={{ fontSize:26, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>

        {/* My Queue */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:.8, textTransform:"uppercase", color:"#64748b", marginBottom:10 }}>
            My Open Tickets <span style={{color:"#38bdf8",marginLeft:4}}>{myOpen.length}</span>
          </div>
          <div style={{ background:"#0a1628", borderRadius:10, border:"1px solid #1e293b" }}>
            {myOpen.length===0
              ? <div style={{ padding:"28px", textAlign:"center", color:"#334155" }}><div style={{fontSize:20,marginBottom:6}}>🎉</div><div style={{fontSize:12}}>All clear!</div></div>
              : <div style={{ padding:"8px" }}>{myOpen.map(t=><TicketCard key={t.id} t={t} onClick={onTicketClick} showCaller/>)}</div>}
          </div>
        </div>

        {/* Team Queue */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:.8, textTransform:"uppercase", color:"#64748b" }}>
              Team Queue <span style={{color:"#3b82f6",marginLeft:4}}>{teamOpen.length}</span>
            </div>
            <select value={tFilter} onChange={e=>setTFilter(e.target.value)}
              style={{ background:"#0a1628", border:"1px solid #1e293b", borderRadius:6, color:tFilter?"#e2e8f0":"#475569", padding:"4px 9px", fontSize:10, outline:"none", fontFamily:"inherit", cursor:"pointer" }}>
              <option value="">All</option>
              {["Open","In Progress","On Hold"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ background:"#0a1628", borderRadius:10, border:"1px solid #1e293b" }}>
            {filteredTeam.length===0
              ? <div style={{ padding:"28px", textAlign:"center", color:"#334155" }}><div style={{fontSize:20,marginBottom:6}}>📭</div><div style={{fontSize:12}}>Queue empty</div></div>
              : <div style={{ padding:"8px", maxHeight:440, overflowY:"auto" }}>{filteredTeam.map(t=><TicketCard key={t.id} t={t} onClick={onTicketClick} showCaller/>)}</div>}
          </div>
        </div>
      </div>

      {/* Service breakdown bar */}
      <div style={{ background:"#0a1628", borderRadius:10, border:"1px solid #1e293b", padding:"14px 18px" }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"#475569", marginBottom:10 }}>Open Tickets by Service</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"5px 24px" }}>
          {SERVICES.map(svc=>{
            const cnt=teamOpen.filter(t=>t.service===svc).length;
            const pct=teamOpen.length?(cnt/teamOpen.length)*100:0;
            return (
              <div key={svc} style={{ display:"flex", alignItems:"center", gap:9, padding:"3px 0" }}>
                <span style={{ width:100, fontSize:11, color:"#64748b", flexShrink:0 }}>{svc}</span>
                <div style={{ flex:1, background:"#0f172a", borderRadius:3, height:5 }}>
                  <div style={{ width:`${pct}%`, background:"#2563eb", height:5, borderRadius:3, transition:"width .5s" }}/>
                </div>
                <span style={{ width:16, fontSize:11, fontWeight:700, color:"#475569", textAlign:"right" }}>{cnt}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ALL TICKETS VIEW
// ─────────────────────────────────────────────────────────────────────────────
function TicketLog({ tickets, onTicketClick, onNewTicket }) {
  const [search,  setSearch]    = useState("");
  const [fSt,     setFSt]       = useState("");
  const [fPri,    setFPri]      = useState("");
  const [fSvc,    setFSvc]      = useState("");

  const filtered = tickets.filter(t=>{
    if(fSt  && t.status!==fSt)     return false;
    if(fPri && t.priority!==fPri)  return false;
    if(fSvc && t.service!==fSvc)   return false;
    if(search){
      const q=search.toLowerCase();
      return t.id.toLowerCase().includes(q)||userName(t.caller).toLowerCase().includes(q)||t.service.toLowerCase().includes(q)||(t.description||"").toLowerCase().includes(q);
    }
    return true;
  });

  const TH = ({ children }) => <th style={{ padding:"9px 13px", textAlign:"left", fontSize:9, fontWeight:800, letterSpacing:1.2, textTransform:"uppercase", color:"#334155", borderBottom:"1px solid #1e293b", background:"#060f1e", whiteSpace:"nowrap" }}>{children}</th>;
  const TD = ({ children, style }) => <td style={{ padding:"9px 13px", borderBottom:"1px solid #0a1628", verticalAlign:"middle", ...style }}>{children}</td>;

  return (
    <div style={{ padding:"22px 26px", display:"flex", flexDirection:"column", gap:14, height:"calc(100vh - 56px)", overflow:"hidden" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <h1 style={{ fontSize:18, fontWeight:800, color:"#e2e8f0", letterSpacing:-.2 }}>All Tickets</h1>
          <p style={{ color:"#475569", fontSize:11, marginTop:2 }}>{filtered.length} of {tickets.length} tickets</p>
        </div>
        <button onClick={()=>onNewTicket(null)} style={{ background:"linear-gradient(135deg,#1d4ed8,#2563eb)", border:"none", color:"#fff", padding:"8px 18px", borderRadius:7, cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:700 }}>+ New Ticket</button>
      </div>

      <div style={{ display:"flex", gap:9, flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…"
          style={{ background:"#0a1628", border:"1px solid #1e293b", borderRadius:7, color:"#e2e8f0", padding:"6px 12px", fontSize:12, outline:"none", fontFamily:"inherit", width:200 }}/>
        {[[fSt,setFSt,["Open","In Progress","On Hold","Resolved","Closed","Cancelled"],"Status"],
          [fPri,setFPri,["Critical","High","Medium","Low"],"Priority"],
          [fSvc,setFSvc,SERVICES,"Service"]].map(([v,sv,opts,lbl],i)=>(
          <select key={i} value={v} onChange={e=>sv(e.target.value)}
            style={{ background:"#0a1628", border:"1px solid #1e293b", borderRadius:7, color:v?"#e2e8f0":"#475569", padding:"6px 11px", fontSize:11, outline:"none", fontFamily:"inherit", cursor:"pointer" }}>
            <option value="">All {lbl}s</option>
            {opts.map(o=><option key={o}>{o}</option>)}
          </select>
        ))}
        {(search||fSt||fPri||fSvc) && (
          <button onClick={()=>{setSearch("");setFSt("");setFPri("");setFSvc("");}}
            style={{ background:"none", border:"1px solid #1e293b", borderRadius:7, color:"#475569", padding:"6px 11px", fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>Clear</button>
        )}
      </div>

      <div style={{ background:"#0a1628", borderRadius:10, border:"1px solid #1e293b", overflowY:"auto", flex:1 }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr><TH>ID</TH><TH>Date</TH><TH>Status</TH><TH>Priority</TH><TH>Caller</TH><TH>Service</TH><TH>Category</TH><TH>Subcategory</TH><TH>Type</TH><TH>Technician</TH></tr></thead>
          <tbody>
            {filtered.map(t=>{
              const sm=STATUS_META[t.status]||{color:"#64748b"};
              const pm=PRIORITY_META[t.priority]||{color:"#64748b",dot:""};
              return (
                <tr key={t.id} onClick={()=>onTicketClick(t)} style={{cursor:"pointer",transition:"background .1s"}}
                  onMouseEnter={e=>e.currentTarget.style.background="#0d1e38"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <TD><span style={{color:"#38bdf8",fontWeight:800,fontSize:11,fontFamily:"'DM Mono',monospace"}}>{t.id}</span></TD>
                  <TD><span style={{color:"#334155",fontSize:11}}>{t.date}</span></TD>
                  <TD><Badge label={t.status} color={sm.color}/></TD>
                  <TD><span style={{fontSize:12}}>{pm.dot}</span> <span style={{fontSize:11,color:pm.color,fontWeight:700}}>{t.priority}</span></TD>
                  <TD><span style={{color:"#94a3b8",fontSize:12}}>{userName(t.caller)}</span></TD>
                  <TD><span style={{color:"#64748b",fontSize:11}}>{t.service}</span></TD>
                  <TD><span style={{color:"#64748b",fontSize:11}}>{t.category}</span></TD>
                  <TD><span style={{color:"#475569",fontSize:11}}>{t.subcategory}</span></TD>
                  <TD>{t.incidentType&&<Badge label={t.incidentType} color={t.incidentType==="Incident"?"#ef4444":"#3b82f6"}/>}</TD>
                  <TD><span style={{color:"#94a3b8",fontSize:12}}>{userName(t.tech)}</span></TD>
                </tr>
              );
            })}
            {filtered.length===0 && <tr><td colSpan={10} style={{padding:"36px",textAlign:"center",color:"#334155",fontSize:12}}>No tickets match your filters</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NEW TICKET MODAL
// ─────────────────────────────────────────────────────────────────────────────
function NewTicketModal({ lockedCaller, onSubmit, onClose }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"#000000aa", zIndex:400, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}
      onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{ background:"#08111e", border:"1px solid #1e3a5f", borderRadius:14, width:"min(820px,95vw)", maxHeight:"92vh", overflowY:"auto", boxShadow:"0 28px 90px #000000bb", animation:"popIn .2s ease" }}>
        <div style={{ padding:"18px 22px 12px", borderBottom:"1px solid #1e293b", display:"flex", justifyContent:"space-between", alignItems:"center", background:"#060f1e", position:"sticky", top:0, borderRadius:"14px 14px 0 0" }}>
          <div>
            <div style={{ fontWeight:800, fontSize:15, color:"#e2e8f0" }}>New Ticket</div>
            {lockedCaller && (
              <div style={{ fontSize:11, color:"#475569", marginTop:2, display:"flex", alignItems:"center", gap:6 }}>
                <Avatar user={lockedCaller} size={16}/>
                <span>Caller: <span style={{color:"#38bdf8"}}>{lockedCaller.first} {lockedCaller.last}</span></span>
              </div>
            )}
          </div>
          <button onClick={onClose} style={{ background:"#1e293b", border:"none", color:"#94a3b8", borderRadius:6, width:28, height:28, cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
        </div>
        <div style={{ padding:"18px 22px" }}>
          <TicketForm lockedCaller={lockedCaller?.id} onSubmit={onSubmit} onCancel={onClose}/>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [tickets,       setTickets]       = useState(SEED_TICKETS);
  const [view,          setView]          = useState("dashboard");
  const [selectedTkt,   setSelectedTkt]   = useState(null);
  const [newTktCaller,  setNewTktCaller]  = useState(undefined);
  const [toast,         setToast]         = useState(null);

  const showToast = (msg, color="#10b981") => {
    setToast({msg,color});
    setTimeout(()=>setToast(null), 3200);
  };

  const handleTicketClick = useCallback(t => setSelectedTkt(t), []);

  const handleSave = useCallback((id, updated) => {
    setTickets(prev => prev.map(t => {
      if (t.id!==id) return t;
      const notes = updated.newNote?.trim()
        ? [...(t.notes||[]), {by:CURRENT_AGENT.id, at:nowStr(), text:updated.newNote.trim()}]
        : (t.notes||[]);
      return {...t, ...updated, notes, newNote:undefined};
    }));
    setSelectedTkt(prev => {
      if (!prev||prev.id!==id) return prev;
      const notes = updated.newNote?.trim()
        ? [...(prev.notes||[]), {by:CURRENT_AGENT.id, at:nowStr(), text:updated.newNote.trim()}]
        : (prev.notes||[]);
      return {...prev, ...updated, notes};
    });
    showToast(`Ticket ${id} updated`);
  }, []);

  const handleSubmitNew = useCallback(form => {
    const id = nextID(tickets);
    const t  = {...form, id, date:today(), notes:[], resolved:form.status==="Resolved"?today():""};
    setTickets(prev=>[t,...prev]);
    setNewTktCaller(undefined);
    showToast(`Ticket ${id} created`);
  }, [tickets]);

  const criticalOpen = tickets.filter(t=>t.priority==="Critical"&&isOpen(t)).length;

  return (
    <div style={{ minHeight:"100vh", background:"#07101e", color:"#e2e8f0", fontFamily:"'DM Sans','Segoe UI',sans-serif", display:"flex", flexDirection:"column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:#060f1e;}
        ::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:3px;}
        select option{background:#0f172a;color:#e2e8f0;}
        @keyframes slideRight{from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:translateX(0);}}
        @keyframes popIn{from{opacity:0;transform:scale(.95);}to{opacity:1;transform:scale(1);}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        @keyframes toastIn{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:translateY(0);}}
      `}</style>

      {/* Topbar */}
      <div style={{ height:56, background:"#060f1e", borderBottom:"1px solid #0f1f3d", display:"flex", alignItems:"center", padding:"0 18px", gap:0, position:"sticky", top:0, zIndex:100, flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginRight:24 }}>
          <div style={{ width:26, height:26, background:"linear-gradient(135deg,#1d4ed8,#3b82f6)", borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>🎫</div>
          <span style={{ fontWeight:800, fontSize:14, color:"#e2e8f0", letterSpacing:-.2 }}>ServiceDesk</span>
          <span style={{ fontSize:9, color:"#1e3a5f", background:"#1e3a5f44", border:"1px solid #1e3a5f66", borderRadius:4, padding:"1px 5px", letterSpacing:1, textTransform:"uppercase" }}>PoC</span>
        </div>

        {[["dashboard","📊","Dashboard"],["lookup","📞","Caller Lookup"],["tickets","🎫","All Tickets"]].map(([v,icon,label])=>(
          <button key={v} onClick={()=>setView(v)}
            style={{ background:view===v?"#0d1e38":"transparent", border:"none", borderBottom:`2px solid ${view===v?"#3b82f6":"transparent"}`, color:view===v?"#38bdf8":"#475569", padding:"0 14px", height:56, cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:6, transition:"all .12s" }}>
            <span>{icon}</span>{label}
          </button>
        ))}

        <div style={{ flex:1 }}/>

        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          {criticalOpen>0 && (
            <div style={{ background:"#7f1d1d33", border:"1px solid #ef444455", borderRadius:6, padding:"4px 10px", display:"flex", alignItems:"center", gap:5 }}>
              <span style={{fontSize:11}}>🔴</span>
              <span style={{fontSize:11,fontWeight:700,color:"#ef4444"}}>{criticalOpen} Critical</span>
            </div>
          )}
          <div style={{ display:"flex", alignItems:"center", gap:7, background:"#0a1628", border:"1px solid #1e293b", borderRadius:8, padding:"4px 10px" }}>
            <Avatar user={CURRENT_AGENT} size={22}/>
            <span style={{fontSize:12,fontWeight:600,color:"#94a3b8"}}>{CURRENT_AGENT.first}</span>
          </div>
          <button onClick={()=>setNewTktCaller(null)}
            style={{ background:"linear-gradient(135deg,#1d4ed8,#2563eb)", border:"none", color:"#fff", padding:"7px 15px", borderRadius:7, cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:700 }}>
            + New Ticket
          </button>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:64, right:18, background:toast.color, color:"#fff", padding:"10px 16px", borderRadius:8, fontWeight:600, fontSize:13, zIndex:500, animation:"toastIn .22s ease", boxShadow:"0 4px 20px #00000080" }}>
          ✓ {toast.msg}
        </div>
      )}

      {/* Main */}
      <div style={{ flex:1, overflow:"hidden" }}>
        {view==="dashboard" && <Dashboard tickets={tickets} onTicketClick={handleTicketClick}/>}
        {view==="lookup"    && <CallerLookup tickets={tickets} onNewTicket={u=>setNewTktCaller(u)} onTicketClick={handleTicketClick}/>}
        {view==="tickets"   && <TicketLog tickets={tickets} onTicketClick={handleTicketClick} onNewTicket={u=>setNewTktCaller(u)}/>}
      </div>

      {/* Detail slide-over */}
      {selectedTkt && <TicketDetail ticket={selectedTkt} onClose={()=>setSelectedTkt(null)} onSave={handleSave}/>}

      {/* New ticket modal */}
      {newTktCaller!==undefined && <NewTicketModal lockedCaller={newTktCaller} onSubmit={handleSubmitNew} onClose={()=>setNewTktCaller(undefined)}/>}
    </div>
  );
}

// This tells React to actually draw your code on the screen
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<ServiceDesk />);