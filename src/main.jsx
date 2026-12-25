import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard, ListTodo, Users, ClipboardList, MapPin, Bell, Search,
  ChevronDown, Plus, Filter, CheckCircle2, Clock3, AlertCircle, ShieldCheck,
  ArrowUpRight, MoreHorizontal, Smartphone, Mail, Building2, History,
  Menu, X, Check, Ban, Eye, RotateCcw, Sparkles, Activity, FileCheck2,
  CalendarDays, CircleUserRound, Zap
} from "lucide-react";
import "./style.css";

const money = (n) => new Intl.NumberFormat("en-IN").format(n);
const initialData = {
  employees: [
    {employee_id:"EMP-BLR-001",name:"Aarav Mehta",role:"EMPLOYEE",location_id:"BLR",team_leader_id:"TL-BLR-01",phonebox_number:"PB-BLR-01",mobile_number:"+91 90000 10001",device_identifier:"BLR-DEVICE-01",login_email:"aarav.demo@example.com",activity_status:"ACTIVE"},
    {employee_id:"EMP-BLR-002",name:"Diya Shah",role:"EMPLOYEE",location_id:"BLR",team_leader_id:"TL-BLR-01",phonebox_number:"PB-BLR-02",mobile_number:"+91 90000 10002",device_identifier:"BLR-DEVICE-02",login_email:"diya.demo@example.com",activity_status:"ACTIVE"},
    {employee_id:"EMP-BLR-003",name:"Kabir Rao",role:"EMPLOYEE",location_id:"BLR",team_leader_id:"TL-BLR-01",phonebox_number:"PB-BLR-03",mobile_number:"+91 90000 10003",device_identifier:"BLR-DEVICE-03",login_email:"kabir.demo@example.com",activity_status:"INACTIVE"},
    {employee_id:"EMP-AMD-001",name:"Anaya Patel",role:"EMPLOYEE",location_id:"AMD",team_leader_id:"TL-AMD-01",phonebox_number:"PB-AMD-01",mobile_number:"+91 90000 20001",device_identifier:"AMD-DEVICE-01",login_email:"anaya.demo@example.com",activity_status:"ACTIVE"},
    {employee_id:"EMP-AMD-002",name:"Reyansh Desai",role:"EMPLOYEE",location_id:"AMD",team_leader_id:"TL-AMD-01",phonebox_number:"PB-AMD-02",mobile_number:"+91 90000 20002",device_identifier:"AMD-DEVICE-02",login_email:"reyansh.demo@example.com",activity_status:"ACTIVE"}
  ],
  tasks: [
    {task_id:"T001",name:"Product Amazon Ordering",category:"Shopping",workflow_id:"WF_AMAZON",priority:"High",due_date:"2026-12-29",description:"Place the specified product order and submit order confirmation."},
    {task_id:"T002",name:"Google Business Profile Audit",category:"Review",workflow_id:"WF_GOOGLE",priority:"Medium",due_date:"2026-12-30",description:"Evaluate the specified business profile and submit genuine observations."},
    {task_id:"T003",name:"Social Media Content Audit",category:"Social Media",workflow_id:"WF_SOCIAL",priority:"Medium",due_date:"2026-12-31",description:"Review assigned social content and submit an internal analysis."},
    {task_id:"T004",name:"Website Visit & Usability Check",category:"Website",workflow_id:"WF_WEBSITE",priority:"Low",due_date:"2027-01-02",description:"Visit the assigned website and submit usability findings."}
  ],
  history: [
    {history_id:"H-0001",employee_id:"EMP-BLR-001",task_id:"T001",status:"COMPLETED",assigned_at:"2026-12-18",completed_at:"2026-12-19"},
    {history_id:"H-0002",employee_id:"EMP-BLR-001",task_id:"T002",status:"ASSIGNED",assigned_at:"2026-12-24",completed_at:null},
    {history_id:"H-0003",employee_id:"EMP-BLR-002",task_id:"T001",status:"IN_PROGRESS",assigned_at:"2026-12-24",completed_at:null},
    {history_id:"H-0004",employee_id:"EMP-AMD-001",task_id:"T003",status:"COMPLETED",assigned_at:"2026-12-17",completed_at:"2026-12-18"}
  ]
};
const taskSteps = {
  WF_AMAZON:["Supervisor creates order task","Team Leader assigns an eligible employee","Employee accepts task","Employee places the order","Employee confirms delivery status","Employee submits internal report and evidence","Team Leader reviews and approves","System closes the task"],
  WF_GOOGLE:["Supervisor creates profile audit task","Team Leader assigns an eligible employee","Employee accepts task","Employee evaluates the business profile based on genuine experience","Employee submits an internal audit report","Team Leader verifies the report","System closes after approval"],
  WF_SOCIAL:["Supervisor creates social media task","Team Leader assigns an eligible employee","Employee accepts task","Employee reviews assigned profile or content","Employee completes content audit or research","Employee submits findings and evidence","Team Leader verifies and approves","System closes the task"],
  WF_WEBSITE:["Supervisor creates website task","Team Leader assigns an eligible employee","Employee accepts task","Employee visits the specified website","Employee completes usability or information audit","Employee submits findings and evidence","Team Leader approves","System closes the task"]
};
const statusLabel = {ASSIGNED:"Assigned",IN_PROGRESS:"In progress",SUBMITTED:"For review",RETURNED:"Returned",COMPLETED:"Completed"};
const statusTone = {ASSIGNED:"blue",IN_PROGRESS:"violet",SUBMITTED:"amber",RETURNED:"rose",COMPLETED:"green"};
const locations = [{id:"ALL",name:"All locations"},{id:"BLR",name:"Bengaluru"},{id:"AMD",name:"Ahmedabad"}];

function App(){
  const [data,setData] = useState(()=>{
    try { const saved=localStorage.getItem("taskflow-demo-state"); return saved?JSON.parse(saved):initialData; } catch { return initialData; }
  });
  const [page,setPage] = useState("Overview");
  const [role,setRole] = useState("ADMIN");
  const [location,setLocation] = useState("ALL");
  const [query,setQuery] = useState("");
  const [showAssign,setShowAssign] = useState(false);
  const [selectedTask,setSelectedTask] = useState("T001");
  const [selectedLocation,setSelectedLocation] = useState("BLR");
  const [selectedEmployee,setSelectedEmployee] = useState("");
  const [toast,setToast] = useState("");
  const [mobileNav,setMobileNav] = useState(false);

  useEffect(()=>{localStorage.setItem("taskflow-demo-state",JSON.stringify(data));},[data]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),3000);return()=>clearTimeout(t);},[toast]);

  const employeeMap = useMemo(()=>Object.fromEntries(data.employees.map(e=>[e.employee_id,e])),[data.employees]);
  const taskMap = useMemo(()=>Object.fromEntries(data.tasks.map(t=>[t.task_id,t])),[data.tasks]);
  const visibleEmployees = data.employees.filter(e=>location==="ALL"||e.location_id===location);
  const visibleHistory = data.history.filter(h=>!location||location==="ALL"||employeeMap[h.employee_id]?.location_id===location);
  const assignedCount = visibleHistory.filter(h=>h.status!=="COMPLETED").length;
  const completedCount = visibleHistory.filter(h=>h.status==="COMPLETED").length;
  const activeCount = visibleEmployees.filter(e=>e.activity_status==="ACTIVE").length;
  const pendingReview = visibleHistory.filter(h=>h.status==="SUBMITTED").length;

  const assignmentCandidates = data.employees.filter(e=>{
    const hasHistory=data.history.some(h=>h.employee_id===e.employee_id&&h.task_id===selectedTask);
    return e.location_id===selectedLocation&&!hasHistory;
  });
  const alreadyUsed = data.employees.filter(e=>e.location_id===selectedLocation&&data.history.some(h=>h.employee_id===e.employee_id&&h.task_id===selectedTask));
  const assign = ()=>{
    if(!selectedEmployee){setToast("Select an eligible employee first.");return;}
    const duplicate=data.history.some(h=>h.employee_id===selectedEmployee&&h.task_id===selectedTask);
    if(duplicate){setToast("Blocked: this employee already has this Task ID.");return;}
    const record={history_id:"H-"+String(Date.now()).slice(-7),employee_id:selectedEmployee,task_id:selectedTask,status:"ASSIGNED",assigned_at:new Date().toISOString().slice(0,10),completed_at:null};
    setData(d=>({...d,history:[record,...d.history]}));
    setShowAssign(false);setSelectedEmployee("");setToast("Task assigned successfully. Duplicate check passed.");
  };
  const updateStatus=(id,status)=>{
    setData(d=>({...d,history:d.history.map(h=>h.history_id===id?{...h,status,completed_at:status==="COMPLETED"?new Date().toISOString().slice(0,10):h.completed_at}:h)}));
    setToast("Task status updated.");
  };
  const resetDemo=()=>{setData(initialData);setToast("Demo data has been reset.");};

  const nav=[["Overview",LayoutDashboard],["Task Library",ListTodo],["Assignments",ClipboardList],["Employees",Users],["Task History",History]];
  const titleSub={
    "Overview":"Monitor task execution, workforce activity and location performance.",
    "Task Library":"Manage standardised task templates and unique task identifiers.",
    "Assignments":"Allocate tasks to eligible employees with automatic duplicate checks.",
    "Employees":"View employee identity, location and assigned device information.",
    "Task History":"Track every assignment and its approval status."
  };
  const filteredHistory=visibleHistory.filter(h=>{
    const emp=employeeMap[h.employee_id], task=taskMap[h.task_id];
    const hay=[h.history_id,h.task_id,emp?.name,emp?.employee_id,task?.name,h.status].join(" ").toLowerCase();
    return hay.includes(query.toLowerCase());
  });

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?"open":""}`}>
      <div className="brand"><div className="brand-mark"><Zap size={20}/></div><div><strong>taskflow</strong><small>OPERATIONS SUITE</small></div><button className="mobile-close" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(([label,Icon])=><button key={label} className={`nav-item ${page===label?"active":""}`} onClick={()=>{setPage(label);setMobileNav(false);}}><Icon size={18}/><span>{label}</span>{label==="Assignments"&&<span className="nav-count">{assignedCount}</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="compliance-card"><ShieldCheck size={18}/><div><b>Demo environment</b><span>Sample data only</span></div></div>
        <div className="profile"><div className="avatar">AD</div><div><b>Admin Demo</b><span>Workspace administrator</span></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>
    {mobileNav&&<div className="mobile-overlay" onClick={()=>setMobileNav(false)} />}
    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="hamburger" onClick={()=>setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div></div>
        <div className="top-actions">
          <label className="role-select"><CircleUserRound size={16}/><select value={role} onChange={e=>setRole(e.target.value)}><option value="ADMIN">Admin view</option><option value="SUPERVISOR">Supervisor view</option><option value="TEAM_LEADER">Team Leader view</option><option value="EMPLOYEE">Employee view</option></select><ChevronDown size={14}/></label>
          <button className="icon-button" title="Notifications"><Bell size={18}/><i/></button>
          <div className="top-avatar">AD</div>
        </div>
      </header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">OPERATIONS CONTROL CENTER</div><h1>{page}</h1><p>{titleSub[page]}</p></div>
          <div className="heading-actions"><label className="location-select"><MapPin size={16}/><select value={location} onChange={e=>setLocation(e.target.value)}>{locations.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select><ChevronDown size={14}/></label>
          <button className="primary-button" onClick={()=>{setSelectedLocation(location==="ALL"?"BLR":location);setShowAssign(true);}}><Plus size={17}/> Create assignment</button></div>
        </div>

        {page==="Overview"&&<Overview data={data} visibleEmployees={visibleEmployees} visibleHistory={visibleHistory} activeCount={activeCount} completedCount={completedCount} assignedCount={assignedCount} pendingReview={pendingReview} employeeMap={employeeMap} taskMap={taskMap} setPage={setPage}/>}
        {page==="Task Library"&&<TaskLibrary tasks={data.tasks} setShowAssign={setShowAssign} setSelectedTask={setSelectedTask}/>}
        {page==="Assignments"&&<Assignments history={filteredHistory} employeeMap={employeeMap} taskMap={taskMap} updateStatus={updateStatus} query={query} setQuery={setQuery} setShowAssign={setShowAssign}/>}
        {page==="Employees"&&<Employees employees={visibleEmployees} history={data.history} employeeMap={employeeMap} query={query} setQuery={setQuery}/>}
        {page==="Task History"&&<HistoryPage history={filteredHistory} employeeMap={employeeMap} taskMap={taskMap} query={query} setQuery={setQuery}/>}
        <footer className="footer"><span>© 2026 TaskFlow Operations Suite</span><span><i className="green-dot"/> Demo mode · Changes saved in this browser</span></footer>
      </div>
    </main>

    {showAssign&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAssign(false);}}><div className="modal">
      <div className="modal-head"><div><div className="eyebrow">SMART ALLOCATION</div><h2>Create task assignment</h2><p>Choose a task and location to find employees who have not received it before.</p></div><button className="icon-button" onClick={()=>setShowAssign(false)}><X size={19}/></button></div>
      <div className="form-grid">
        <label className="field full"><span>Task template</span><select value={selectedTask} onChange={e=>{setSelectedTask(e.target.value);setSelectedEmployee("");}}>{data.tasks.map(t=><option key={t.task_id} value={t.task_id}>{t.task_id} · {t.name}</option>)}</select></label>
        <label className="field"><span>Required location</span><select value={selectedLocation} onChange={e=>{setSelectedLocation(e.target.value);setSelectedEmployee("");}}><option value="BLR">Bengaluru</option><option value="AMD">Ahmedabad</option></select></label>
        <div className="field"><span>Duplicate check</span><div className="check-status"><ShieldCheck size={16}/> Automatic history check</div></div>
      </div>
      <div className="candidate-header"><div><h3>Eligible employees</h3><p>{assignmentCandidates.length} employee(s) have not received {selectedTask}.</p></div><span className="count-pill">{assignmentCandidates.length} eligible</span></div>
      {assignmentCandidates.length? <div className="candidate-list">{assignmentCandidates.map(e=><button key={e.employee_id} className={`candidate ${selectedEmployee===e.employee_id?"chosen":""}`} onClick={()=>setSelectedEmployee(e.employee_id)}><div className="avatar small">{e.name.split(" ").map(n=>n[0]).join("")}</div><div className="candidate-main"><b>{e.name}</b><span>{e.employee_id} · {e.location_id==="BLR"?"Bengaluru":"Ahmedabad"}</span><small><Smartphone size={12}/> {e.phonebox_number} &nbsp;·&nbsp; {e.device_identifier}</small></div><span className={`activity ${e.activity_status==="ACTIVE"?"active":"inactive"}`}>{e.activity_status}</span>{selectedEmployee===e.employee_id&&<CheckCircle2 className="chosen-icon" size={19}/>}</button>)}</div>:<div className="empty-state"><CheckCircle2 size={25}/><b>No eligible employees</b><span>Every employee in this location has already received this Task ID.</span></div>}
      {alreadyUsed.length>0&&<div className="blocked-box"><div className="blocked-title"><Ban size={15}/> Excluded · previously assigned</div>{alreadyUsed.map(e=><div className="blocked-person" key={e.employee_id}><span>{e.name}</span><small>{e.employee_id} · already has {selectedTask}</small></div>)}</div>}
      <div className="modal-foot"><span><ShieldCheck size={14}/> Duplicate allocation is blocked.</span><div><button className="secondary-button" onClick={()=>setShowAssign(false)}>Cancel</button><button className="primary-button" disabled={!selectedEmployee} onClick={assign}><Check size={16}/> Assign task</button></div></div>
    </div></div>}
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    <button className="reset-demo" onClick={resetDemo}><RotateCcw size={14}/> Reset demo data</button>
  </div>;
}

function Stat({label,value,detail,icon:Icon,tone="blue",trend}){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{trend&&<span className="trend">{trend}</span>}{detail}</div></div>}

function Overview({data,visibleEmployees,visibleHistory,activeCount,completedCount,assignedCount,pendingReview,employeeMap,taskMap,setPage}){
  const total=visibleHistory.length;
  const completion=total?Math.round(completedCount/total*100):0;
  const locationStats=[{id:"BLR",name:"Bengaluru"},{id:"AMD",name:"Ahmedabad"}].map(l=>{
    const users=data.employees.filter(e=>e.location_id===l.id);
    const hist=data.history.filter(h=>users.some(e=>e.employee_id===h.employee_id));
    return {...l,users:users.length,active:users.filter(e=>e.activity_status==="ACTIVE").length,done:hist.filter(h=>h.status==="COMPLETED").length,total:hist.length};
  });
  return <>
    <div className="stat-grid">
      <Stat label="Total assignments" value={total} detail="Across selected scope" icon={ClipboardList} tone="blue" trend="+12%"/>
      <Stat label="Open tasks" value={assignedCount} detail="Assigned or in progress" icon={Clock3} tone="amber"/>
      <Stat label="Completed tasks" value={completedCount} detail={`${completion}% completion rate`} icon={CheckCircle2} tone="green" trend={`${completion}%`}/>
      <Stat label="Active employees" value={`${activeCount}/${visibleEmployees.length}`} detail="Based on recent activity" icon={Users} tone="violet"/>
    </div>
    <div className="overview-grid">
      <section className="panel performance-panel"><div className="panel-heading"><div><h2>Location performance</h2><p>Task progress across operating locations</p></div><button className="text-button" onClick={()=>setPage("Employees")}>View employees <ArrowUpRight size={14}/></button></div>
        <div className="location-cards">{locationStats.map(l=><div className="location-card" key={l.id}><div className="location-top"><div className="location-symbol"><Building2 size={18}/></div><span className="location-code">{l.id}</span></div><h3>{l.name}</h3><div className="location-meta"><span>{l.users} employees</span><span>{l.active} active</span></div><div className="progress-track"><div style={{width:`${l.total?Math.round(l.done/l.total*100):0}%`}}/></div><div className="progress-caption"><b>{l.done} completed</b><span>{l.total} assignments</span></div></div>)}</div>
      </section>
      <section className="panel summary-panel"><div className="panel-heading"><div><h2>Task health</h2><p>Current workflow snapshot</p></div><Activity size={18} className="muted-icon"/></div>
        <div className="health-row"><div className="health-ring" style={{"--percent":`${completion}%`}}><div><b>{completion}%</b><span>complete</span></div></div><div className="health-legend"><div><i className="legend-dot green-bg"/><span>Completed</span><b>{completedCount}</b></div><div><i className="legend-dot amber-bg"/><span>Open</span><b>{assignedCount}</b></div><div><i className="legend-dot violet-bg"/><span>For review</span><b>{pendingReview}</b></div></div></div>
        <div className="policy-note"><ShieldCheck size={17}/><span><b>Duplicate protection enabled</b><small>Employee + Task ID history check is applied before assignment.</small></span></div>
      </section>
    </div>
    <section className="panel table-panel"><div className="panel-heading"><div><h2>Recent task activity</h2><p>Latest assignment and completion records</p></div><button className="text-button" onClick={()=>setPage("Task History")}>Full history <ArrowUpRight size={14}/></button></div>
      <HistoryTable history={visibleHistory.slice(0,5)} employeeMap={employeeMap} taskMap={taskMap}/>
    </section>
    <div className="workflow-strip"><div className="workflow-icon"><Sparkles size={20}/></div><div><b>One consistent task lifecycle</b><span>Create → Assign → Accept → Execute → Submit evidence → Review → Approve → Close</span></div><button className="secondary-button" onClick={()=>setPage("Task Library")}>Explore workflows</button></div>
  </>;
}

function TaskLibrary({tasks,setShowAssign,setSelectedTask}){
  return <div className="panel table-panel"><div className="panel-heading"><div><h2>Task templates</h2><p>Each task type has a permanent, unique identifier.</p></div><span className="count-pill">{tasks.length} templates</span></div>
    <div className="task-cards">{tasks.map(t=><div className="task-card" key={t.task_id}><div className="task-card-top"><span className="task-id">{t.task_id}</span><span className="category-pill">{t.category}</span></div><h3>{t.name}</h3><p>{t.description}</p><div className="task-card-foot"><span><FileCheck2 size={14}/> {t.workflow_id}</span><button className="text-button" onClick={()=>{setSelectedTask(t.task_id);setShowAssign(true);}}>Assign task <ArrowUpRight size={14}/></button></div></div>)}</div>
    <div className="info-banner"><ShieldCheck size={18}/><span><b>Task ID control</b> — The same employee cannot receive the same Task ID twice. Other eligible employees can still receive that task once.</span></div>
  </div>;
}

function Assignments({history,employeeMap,taskMap,updateStatus,query,setQuery,setShowAssign}){
  return <section className="panel table-panel"><div className="panel-heading"><div><h2>Task assignments</h2><p>Monitor work in progress and approve employee submissions.</p></div><button className="primary-button" onClick={()=>setShowAssign(true)}><Plus size={16}/> New assignment</button></div>
    <SearchBar query={query} setQuery={setQuery} placeholder="Search employee, task or ID..."/>
    <div className="assignment-list">{history.map(h=><div className="assignment-row" key={h.history_id}><div className="task-avatar"><ClipboardList size={18}/></div><div className="assignment-info"><b>{taskMap[h.task_id]?.name||h.task_id}</b><span>{h.task_id} · {employeeMap[h.employee_id]?.name||h.employee_id} · {employeeMap[h.employee_id]?.location_id}</span></div><Status status={h.status}/><div className="assignment-date"><small>Assigned</small><b>{h.assigned_at}</b></div><div className="row-actions">{h.status==="ASSIGNED"&&<button className="mini-action" onClick={()=>updateStatus(h.history_id,"IN_PROGRESS")}>Start</button>}{h.status==="IN_PROGRESS"&&<button className="mini-action" onClick={()=>updateStatus(h.history_id,"SUBMITTED")}>Submit</button>}{h.status==="SUBMITTED"&&<button className="mini-action approve" onClick={()=>updateStatus(h.history_id,"COMPLETED")}><Check size={14}/> Approve</button>}{h.status==="RETURNED"&&<button className="mini-action" onClick={()=>updateStatus(h.history_id,"SUBMITTED")}>Resubmit</button>}{h.status==="COMPLETED"&&<span className="done-label"><CheckCircle2 size={14}/> Closed</span>}</div></div>)}</div>
    {!history.length&&<div className="empty-state">No matching assignments.</div>}
  </section>;
}

function Employees({employees,history,query,setQuery}){
  const filtered=employees.filter(e=>[e.name,e.employee_id,e.location_id,e.phonebox_number,e.mobile_number,e.device_identifier,e.login_email].join(" ").toLowerCase().includes(query.toLowerCase()));
  return <section className="panel table-panel"><div className="panel-heading"><div><h2>Employee directory</h2><p>Identity, location and device information for accurate allocation.</p></div><span className="count-pill">{filtered.length} employees</span></div>
    <SearchBar query={query} setQuery={setQuery} placeholder="Search name, ID, PhoneBox or device..."/>
    <div className="employee-grid">{filtered.map(e=>{const count=history.filter(h=>h.employee_id===e.employee_id).length;return <div className="employee-card" key={e.employee_id}><div className="employee-card-head"><div className="avatar">{e.name.split(" ").map(n=>n[0]).join("")}</div><span className={`activity ${e.activity_status==="ACTIVE"?"active":"inactive"}`}>{e.activity_status}</span></div><h3>{e.name}</h3><p>{e.employee_id}</p><div className="employee-details"><span><MapPin size={14}/>{e.location_id==="BLR"?"Bengaluru":"Ahmedabad"}</span><span><Smartphone size={14}/>{e.phonebox_number}</span><span><Activity size={14}/>{e.device_identifier}</span><span><Mail size={14}/>{e.login_email}</span></div><div className="employee-card-foot"><span>{count} task history records</span><b>{e.mobile_number}</b></div></div>})}</div>
    {!filtered.length&&<div className="empty-state">No employees match your search.</div>}
  </section>;
}

function HistoryPage({history,employeeMap,taskMap,query,setQuery}){
  return <section className="panel table-panel"><div className="panel-heading"><div><h2>Assignment history</h2><p>Traceable employee–task records across the selected location.</p></div><span className="count-pill">{history.length} records</span></div><SearchBar query={query} setQuery={setQuery} placeholder="Search task, employee or status..."/><HistoryTable history={history} employeeMap={employeeMap} taskMap={taskMap}/></section>;
}
function SearchBar({query,setQuery,placeholder}){return <div className="search-row"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={placeholder}/></div><button className="filter-button"><Filter size={16}/> Filters</button></div>}
function Status({status}){return <span className={`status-pill ${statusTone[status]||"blue"}`}><i/>{statusLabel[status]||status}</span>}
function HistoryTable({history,employeeMap,taskMap}){return <div className="table-wrap"><table><thead><tr><th>TASK</th><th>EMPLOYEE</th><th>LOCATION</th><th>ASSIGNED DATE</th><th>STATUS</th></tr></thead><tbody>{history.map(h=><tr key={h.history_id}><td><div className="table-primary">{taskMap[h.task_id]?.name||h.task_id}</div><small>{h.task_id} · {h.history_id}</small></td><td><div className="table-primary">{employeeMap[h.employee_id]?.name||h.employee_id}</div><small>{h.employee_id}</small></td><td>{employeeMap[h.employee_id]?.location_id==="BLR"?"Bengaluru":"Ahmedabad"}</td><td>{h.assigned_at}</td><td><Status status={h.status}/></td></tr>)}</tbody></table>{!history.length&&<div className="empty-state">No task history records found.</div>}</div>}

createRoot(document.getElementById("root")).render(<App/>);
