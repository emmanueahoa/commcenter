import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell, CalendarDays, Check, ChevronDown, CircleDollarSign, Clock3, CreditCard,
  FileText, Filter, LayoutDashboard, Leaf, LogOut, Mail, Menu, MessageCircle,
  MoreHorizontal, Plus, Search, Send, Settings, Smartphone, Sprout, TrendingUp,
  UserPlus, Users, X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { advisories, campaigns as seedCampaigns, events, members as seedMembers, trendData } from './data'
import type { Campaign, Channel, DuesStatus, Member } from './data'

type ToastState = { message: string; kind?: 'success' | 'info' } | null
type Notify = (message: string, kind?: 'success' | 'info') => void

const money = new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', maximumFractionDigits: 0 })
const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Good morning, Ama', subtitle: 'Here’s what is happening across your union today.' },
  '/members': { title: 'Members', subtitle: 'Manage profiles, segments and communication preferences.' },
  '/campaigns': { title: 'Campaigns', subtitle: 'Create and track messages across every channel.' },
  '/dues': { title: 'Dues management', subtitle: 'Monitor payments and follow up with members.' },
  '/events': { title: 'AGM & events', subtitle: 'Plan member events and track attendance.' },
  '/advisories': { title: 'Recommendations', subtitle: 'Share timely, practical advice with farmers.' },
  '/settings': { title: 'Settings', subtitle: 'Manage your union profile and messaging channels.' },
}

function useStoredState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '') as T } catch { return initialValue }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue] as const
}

function App() {
  const [authenticated, setAuthenticated] = useStoredState('harvest-session', false)
  const [members, setMembers] = useStoredState<Member[]>('harvest-members', seedMembers)
  const [campaigns, setCampaigns] = useStoredState<Campaign[]>('harvest-campaigns', seedCampaigns)
  const [toast, setToast] = useState<ToastState>(null)

  const notify = (message: string, kind: 'success' | 'info' = 'success') => {
    setToast({ message, kind })
    window.setTimeout(() => setToast(null), 3200)
  }

  if (!authenticated) return <Login onLogin={() => setAuthenticated(true)} />

  return (
    <AppShell onLogout={() => setAuthenticated(false)}>
      <Routes>
        <Route path="/" element={<Dashboard campaigns={campaigns} />} />
        <Route path="/members" element={<MembersPage members={members} setMembers={setMembers} notify={notify} />} />
        <Route path="/campaigns" element={<CampaignsPage campaigns={campaigns} setCampaigns={setCampaigns} notify={notify} />} />
        <Route path="/dues" element={<DuesPage members={members} notify={notify} />} />
        <Route path="/events" element={<EventsPage notify={notify} />} />
        <Route path="/advisories" element={<AdvisoriesPage notify={notify} />} />
        <Route path="/settings" element={<SettingsPage notify={notify} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {toast && <Toast {...toast} />}
    </AppShell>
  )
}

function Login({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="brand brand-light"><span className="brand-mark"><Sprout /></span><span>Harvest Union<small>Farmer Engagement Centre</small></span></div>
        <div className="hero-copy">
          <span className="eyebrow">Stronger unions. Better-informed farmers.</span>
          <h1>Every member<br />within reach.</h1>
          <p>One place to collect dues, coordinate meetings and send the right advice to every farmer.</p>
          <div className="hero-stats"><div><b>1,248</b><span>Active members</span></div><div><b>94.7%</b><span>Message delivery</span></div></div>
        </div>
      </section>
      <section className="login-panel">
        <div className="login-card">
          <span className="mobile-logo"><Sprout /> Harvest Union</span>
          <div><span className="overline">Welcome back</span><h2>Sign in to your centre</h2><p>Use the demo workspace to explore all engagement tools.</p></div>
          <label>Email address<input type="email" defaultValue="admin@harvestunion.org" /></label>
          <label>Password<input type="password" defaultValue="demo-password" /></label>
          <button className="btn primary wide" onClick={onLogin}>Enter demo workspace <span>→</span></button>
          <div className="demo-note"><Check size={16} /> No account or external services required</div>
        </div>
      </section>
    </main>
  )
}

const navigation: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/members', label: 'Members', icon: Users },
  { to: '/campaigns', label: 'Campaigns', icon: Send },
  { to: '/dues', label: 'Dues management', icon: CreditCard },
  { to: '/events', label: 'AGM & events', icon: CalendarDays },
  { to: '/advisories', label: 'Recommendations', icon: Leaf },
]

function AppShell({ children, onLogout }: { children: ReactNode; onLogout: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const heading = pageTitles[location.pathname] ?? pageTitles['/']
  useEffect(() => setMenuOpen(false), [location.pathname])
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand"><span className="brand-mark"><Sprout /></span><span>Harvest Union<small>Engagement Centre</small></span><button className="icon-btn mobile-close" onClick={() => setMenuOpen(false)}><X /></button></div>
        <nav className="nav-list">
          <span className="nav-caption">Workspace</span>
          {navigation.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'}><Icon /><span>{label}</span></NavLink>)}
          <span className="nav-caption nav-gap">Administration</span>
          <NavLink to="/settings"><Settings /><span>Settings</span></NavLink>
        </nav>
        <div className="help-card"><div className="help-icon"><MessageCircle /></div><b>Need assistance?</b><p>Contact the union support team.</p><button>Get support</button></div>
        <button className="profile" onClick={onLogout}><span className="avatar">AD</span><span><b>Ama Danso</b><small>Administrator</small></span><LogOut /></button>
      </aside>
      {menuOpen && <button aria-label="Close menu" className="backdrop" onClick={() => setMenuOpen(false)} />}
      <main className="main-content">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(true)}><Menu /></button>
          <div><h1>{heading.title}</h1><p>{heading.subtitle}</p></div>
          <div className="top-actions"><button className="icon-btn notification"><Bell /><span /></button><span className="date-chip"><CalendarDays /> 14 Aug 2026</span></div>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  )
}

function Dashboard({ campaigns }: { campaigns: Campaign[] }) {
  const navigate = useNavigate()
  return (
    <div className="stack">
      <section className="stats-grid">
        <StatCard label="Active members" value="1,248" delta="+3.2% this month" icon={Users} tone="green" />
        <StatCard label="Dues collected" value="GHS 186,420" delta="78% of annual target" icon={CircleDollarSign} tone="gold" progress={78} />
        <StatCard label="Outstanding dues" value="GHS 42,780" delta="284 members overdue" icon={Clock3} tone="red" />
        <StatCard label="Delivery rate" value="94.7%" delta="+1.8% from last month" icon={TrendingUp} tone="blue" />
      </section>
      <section className="dashboard-grid">
        <Card className="chart-card">
          <CardHeader title="Member engagement" subtitle="Messages sent and delivered over 6 months" action={<select aria-label="Chart period"><option>Last 6 months</option></select>} />
          <div className="chart-legend"><span><i className="dot sent" /> Sent</span><span><i className="dot delivered" /> Delivered</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData} margin={{ top: 8, right: 8, left: -15, bottom: 0 }}><defs><linearGradient id="sentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#d5a533" stopOpacity={0.2}/><stop offset="95%" stopColor="#d5a533" stopOpacity={0}/></linearGradient><linearGradient id="deliveredFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#1f7659" stopOpacity={0.24}/><stop offset="95%" stopColor="#1f7659" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e8ebe6" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#7c857e', fontSize: 12 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#7c857e', fontSize: 12 }} /><Tooltip contentStyle={{ border: 'none', borderRadius: 12, boxShadow: '0 8px 30px #173c2c20' }} /><Area type="monotone" dataKey="sent" stroke="#d5a533" strokeWidth={2} fill="url(#sentFill)" /><Area type="monotone" dataKey="delivered" stroke="#1f7659" strokeWidth={3} fill="url(#deliveredFill)" /></AreaChart></ResponsiveContainer></div>
        </Card>
        <Card><CardHeader title="Quick actions" subtitle="Common engagement tasks" /><div className="quick-actions"><button onClick={() => navigate('/campaigns')}><span className="quick-icon green"><Send /></span><span><b>Send a message</b><small>SMS, WhatsApp or email</small></span><i>→</i></button><button onClick={() => navigate('/members')}><span className="quick-icon gold"><UserPlus /></span><span><b>Add a new member</b><small>Create a member profile</small></span><i>→</i></button><button onClick={() => navigate('/dues')}><span className="quick-icon red"><CreditCard /></span><span><b>Remind overdue members</b><small>284 payments outstanding</small></span><i>→</i></button><button onClick={() => navigate('/advisories')}><span className="quick-icon blue"><Leaf /></span><span><b>Share recommendation</b><small>Target by crop or region</small></span><i>→</i></button></div></Card>
      </section>
      <Card><CardHeader title="Recent campaigns" subtitle="Your latest member communications" action={<button className="text-btn" onClick={() => navigate('/campaigns')}>View all campaigns →</button>} /><CampaignTable campaigns={campaigns.slice(0, 4)} /></Card>
    </div>
  )
}

function StatCard({ label, value, delta, icon: Icon, tone, progress }: { label: string; value: string; delta: string; icon: LucideIcon; tone: string; progress?: number }) {
  return <article className="stat-card"><div className="stat-head"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon /></span></div><strong>{value}</strong>{progress ? <><div className="progress"><i style={{ width: `${progress}%` }} /></div><small>{delta}</small></> : <small className={tone === 'red' ? 'muted' : 'positive'}>{delta}</small>}</article>
}

function MembersPage({ members, setMembers, notify }: { members: Member[]; setMembers: (value: Member[]) => void; notify: Notify }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All statuses')
  const [showForm, setShowForm] = useState(false)
  const filtered = members.filter(m => `${m.name} ${m.id} ${m.phone} ${m.region} ${m.crop}`.toLowerCase().includes(query.toLowerCase()) && (status === 'All statuses' || m.duesStatus === status))
  const addMember = (member: Member) => { setMembers([member, ...members]); setShowForm(false); notify(`${member.name} was added successfully`) }
  return <div className="stack"><div className="page-actions"><div className="search-box"><Search /><input placeholder="Search members, phone or ID…" value={query} onChange={e => setQuery(e.target.value)} /></div><select value={status} onChange={e => setStatus(e.target.value)}><option>All statuses</option><option>Paid</option><option>Due soon</option><option>Overdue</option></select><button className="btn secondary"><Filter /> More filters</button><button className="btn primary" onClick={() => setShowForm(true)}><UserPlus /> Add member</button></div><div className="summary-strip"><span><b>{members.length}</b> profiles in this demo</span><span><i className="status-dot active" /> {members.filter(m => m.duesStatus === 'Paid').length} fully paid</span><span><i className="status-dot warning" /> {members.filter(m => m.duesStatus === 'Overdue').length} need follow-up</span></div><Card className="table-card"><div className="table-scroll"><table><thead><tr><th>Member</th><th>Region & crop</th><th>Contact</th><th>Dues</th><th>Channels</th><th /></tr></thead><tbody>{filtered.map(member => <tr key={member.id}><td><div className="member-cell"><span className="member-avatar">{initials(member.name)}</span><span><b>{member.name}</b><small>{member.id} · Joined {member.joined}</small></span></div></td><td><b className="normal">{member.region}</b><small>{member.crop}</small></td><td><b className="normal">{member.phone}</b><small>{member.email}</small></td><td><StatusBadge status={member.duesStatus} />{member.amountDue > 0 && <small>{money.format(member.amountDue)} due</small>}</td><td><div className="channel-icons">{member.channels.map(c => <ChannelIcon key={c} channel={c} />)}</div></td><td><button className="icon-btn"><MoreHorizontal /></button></td></tr>)}</tbody></table>{filtered.length === 0 && <EmptyState icon={Search} title="No members found" text="Try changing your search or filter." />}</div></Card>{showForm && <MemberModal onClose={() => setShowForm(false)} onSubmit={addMember} />}</div>
}

function MemberModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (member: Member) => void }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const data = new FormData(e.currentTarget); const name = String(data.get('name'))
    onSubmit({ id: `MBR-${2050 + Math.floor(Math.random() * 100)}`, name, phone: String(data.get('phone')), email: String(data.get('email')), region: String(data.get('region')), crop: String(data.get('crop')), duesStatus: 'Due soon', amountDue: 180, joined: '14 Aug 2026', channels: ['SMS', 'WhatsApp'] })
  }
  return <Modal title="Add a new member" subtitle="Create a profile and communication preferences." onClose={onClose}><form onSubmit={submit} className="form-grid"><label className="full">Full name<input name="name" required placeholder="e.g. Efua Asare" /></label><label>Phone number<input name="phone" required placeholder="+233…" /></label><label>Email address<input name="email" type="email" required placeholder="member@example.org" /></label><label>Region<select name="region"><option>Northern</option><option>Ashanti</option><option>Upper East</option><option>Eastern</option><option>Western North</option><option>Volta</option></select></label><label>Primary crop<select name="crop"><option>Maize</option><option>Cocoa</option><option>Rice</option><option>Cassava</option><option>Soybean</option><option>Vegetables</option></select></label><div className="modal-actions full"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary"><UserPlus /> Add member</button></div></form></Modal>
}

function CampaignsPage({ campaigns, setCampaigns, notify }: { campaigns: Campaign[]; setCampaigns: (value: Campaign[]) => void; notify: Notify }) {
  const [composer, setComposer] = useState(false)
  const [view, setView] = useState<'All' | 'Sent' | 'Scheduled' | 'Draft'>('All')
  const filtered = view === 'All' ? campaigns : campaigns.filter(c => c.status === view)
  const addCampaign = (campaign: Campaign) => { setCampaigns([campaign, ...campaigns]); setComposer(false); notify(campaign.status === 'Sent' ? 'Campaign sent successfully' : 'Campaign scheduled successfully') }
  return <div className="stack"><div className="page-actions spread"><div className="tabs">{(['All', 'Sent', 'Scheduled', 'Draft'] as const).map(tab => <button className={view === tab ? 'active' : ''} onClick={() => setView(tab)} key={tab}>{tab}<span>{tab === 'All' ? campaigns.length : campaigns.filter(c => c.status === tab).length}</span></button>)}</div><button className="btn primary" onClick={() => setComposer(true)}><Plus /> Create campaign</button></div><section className="mini-stats"><div><span className="mini-icon green"><Send /></span><span><small>Sent this month</small><b>2,894</b></span></div><div><span className="mini-icon blue"><Check /></span><span><small>Delivered</small><b>2,781</b></span></div><div><span className="mini-icon gold"><MessageCircle /></span><span><small>Responses</small><b>684</b></span></div><div><span className="mini-icon purple"><TrendingUp /></span><span><small>Engagement</small><b>24.6%</b></span></div></section><Card><CardHeader title="Campaign history" subtitle={`${filtered.length} campaign${filtered.length === 1 ? '' : 's'} shown`} /><CampaignTable campaigns={filtered} /></Card>{composer && <CampaignModal onClose={() => setComposer(false)} onSubmit={addCampaign} />}</div>
}

function CampaignModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (campaign: Campaign) => void }) {
  const [message, setMessage] = useState('')
  const [channels, setChannels] = useState<Channel[]>(['SMS'])
  const [schedule, setSchedule] = useState(false)
  const toggle = (channel: Channel) => setChannels(c => c.includes(channel) ? c.filter(x => x !== channel) : [...c, channel])
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = new FormData(e.currentTarget); onSubmit({ id: `CMP-${1050 + Math.floor(Math.random() * 100)}`, title: String(data.get('title')), type: String(data.get('type')) as Campaign['type'], status: schedule ? 'Scheduled' : 'Sent', channels, audience: String(data.get('audience')), recipients: data.get('audience') === 'All active members' ? 1248 : 284, deliveryRate: 0, scheduledAt: schedule ? '20 Aug 2026, 09:00' : 'Just now', message }) }
  return <Modal wide title="Create a campaign" subtitle="Reach the right members on their preferred channels." onClose={onClose}><form onSubmit={submit} className="campaign-form"><div className="composer-main"><label>Campaign name<input name="title" required placeholder="e.g. September dues reminder" /></label><div className="form-grid"><label>Message type<select name="type"><option>Dues reminder</option><option>AGM notice</option><option>Recommendation</option><option>Announcement</option></select></label><label>Audience<select name="audience"><option>All active members</option><option>Members with overdue dues</option><option>Maize farmers · Northern</option><option>Cocoa farmers · Western North</option></select></label></div><fieldset><legend>Delivery channels</legend><div className="channel-select">{(['SMS', 'WhatsApp', 'Email'] as Channel[]).map(channel => <button type="button" className={channels.includes(channel) ? 'selected' : ''} onClick={() => toggle(channel)} key={channel}><ChannelIcon channel={channel} /> {channel}<Check /></button>)}</div></fieldset><label>Message <span className="label-meta">{message.length} / 480 characters</span><textarea required value={message} onChange={e => setMessage(e.target.value)} rows={6} placeholder="Write a clear, actionable message. You can use {{first_name}} and {{amount}}…" /></label><div className="schedule-row"><label className="switch"><input type="checkbox" checked={schedule} onChange={e => setSchedule(e.target.checked)} /><span /> Schedule for later</label>{schedule && <input type="datetime-local" defaultValue="2026-08-20T09:00" />}</div></div><aside className="message-preview"><span className="overline">Message preview</span><div className="phone"><div className="phone-head"><span>9:41</span><span>● ● ●</span></div><div className="chat-head"><span className="preview-logo"><Sprout /></span><span><b>Harvest Union</b><small>Official message</small></span></div><div className="bubble">{message || 'Your message preview will appear here as you type.'}<small>9:41 ✓✓</small></div></div></aside><div className="modal-actions full"><button type="button" className="btn secondary" onClick={onClose}>Save as draft</button><button className="btn primary" disabled={!message || channels.length === 0}><Send /> {schedule ? 'Schedule campaign' : 'Send campaign'}</button></div></form></Modal>
}

function DuesPage({ members, notify }: { members: Member[]; notify: Notify }) {
  const overdue = members.filter(m => m.duesStatus !== 'Paid')
  return <div className="stack"><section className="stats-grid three"><StatCard label="Annual dues target" value="GHS 240,000" delta="2026 financial year" icon={CircleDollarSign} tone="green" /><StatCard label="Collected to date" value="GHS 186,420" delta="77.7% of target" icon={Check} tone="blue" progress={78} /><StatCard label="Outstanding" value="GHS 42,780" delta="284 members require follow-up" icon={Clock3} tone="red" /></section><Card><CardHeader title="Members requiring follow-up" subtitle="Due soon and overdue member accounts" action={<button className="btn primary" onClick={() => notify(`Reminder queued for ${overdue.length} demo members`)}><Send /> Remind all</button>} /><div className="table-scroll"><table><thead><tr><th>Member</th><th>Payment status</th><th>Amount</th><th>Preferred channel</th><th>Action</th></tr></thead><tbody>{overdue.map(m => <tr key={m.id}><td><div className="member-cell"><span className="member-avatar">{initials(m.name)}</span><span><b>{m.name}</b><small>{m.id} · {m.region}</small></span></div></td><td><StatusBadge status={m.duesStatus} /></td><td><b>{money.format(m.amountDue)}</b><small>Due 31 Aug 2026</small></td><td><div className="channel-icons"><ChannelIcon channel={m.channels[0]} /> {m.channels[0]}</div></td><td><button className="btn compact secondary" onClick={() => notify(`Reminder sent to ${m.name}`)}><Send /> Remind</button></td></tr>)}</tbody></table></div></Card></div>
}

function EventsPage({ notify }: { notify: Notify }) {
  return <div className="stack"><div className="page-actions spread"><div className="summary-strip inline"><span><i className="status-dot active" /> {events.length} upcoming events</span></div><button className="btn primary" onClick={() => notify('New event form opened in demo mode', 'info')}><Plus /> Create event</button></div><div className="event-grid">{events.map((event, index) => { const response = event.attending + event.pending; return <Card key={event.id} className="event-card"><div className="event-date"><b>{event.date.split(' ')[0]}</b><span>{event.date.split(' ')[1]}</span></div><div className="event-info"><span className="overline">{index === 0 ? 'Annual general meeting' : 'Training workshop'}</span><h2>{event.title}</h2><p><CalendarDays /> {event.date}</p><p><MapPinIcon /> {event.venue}</p><div className="rsvp-bar"><i style={{ width: `${(event.attending / event.invited) * 100}%` }} /></div><div className="rsvp-stats"><span><b>{event.attending}</b> attending</span><span><b>{event.pending}</b> pending</span><span><b>{event.invited - response}</b> no response</span></div><div className="event-actions"><button className="btn secondary" onClick={() => notify(`Invitation preview opened for ${event.title}`, 'info')}><FileText /> View details</button><button className="btn primary" onClick={() => notify(`RSVP reminder sent for ${event.title}`)}><Send /> Remind pending</button></div></div></Card>})}</div></div>
}

function MapPinIcon() { return <span className="map-pin">●</span> }

function AdvisoriesPage({ notify }: { notify: Notify }) {
  const [query, setQuery] = useState('')
  const list = advisories.filter(a => `${a.title} ${a.crop} ${a.region}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="stack"><div className="page-actions"><div className="search-box grow"><Search /><input placeholder="Search recommendations…" value={query} onChange={e => setQuery(e.target.value)} /></div><select><option>All crops</option><option>Maize</option><option>Cocoa</option><option>Rice</option></select><select><option>All regions</option><option>Northern</option><option>Western North</option></select><button className="btn primary" onClick={() => notify('Recommendation editor opened in demo mode', 'info')}><Plus /> New recommendation</button></div><div className="advisory-grid">{list.map(a => <article className="advisory-card" key={a.id}><div className="advisory-visual"><span><Leaf /></span><div className="tag-row"><em>{a.crop}</em><em>{a.region}</em></div></div><div className="advisory-body"><small>{a.id} · Published {a.published}</small><h2>{a.title}</h2><p>{a.summary}</p><div><button className="btn secondary"><FileText /> Read details</button><button className="btn primary" onClick={() => notify(`“${a.title}” shared with its target audience`)}><Send /> Share</button></div></div></article>)}</div></div>
}

function SettingsPage({ notify }: { notify: Notify }) {
  return <div className="settings-layout"><aside className="settings-nav"><button className="active">Union profile</button><button>Messaging channels</button><button>Team & permissions</button><button>Templates</button><button>Data & privacy</button></aside><Card><CardHeader title="Union profile" subtitle="Basic information shown in member communications." /><form className="settings-form" onSubmit={e => { e.preventDefault(); notify('Union settings saved') }}><div className="union-identity"><span className="large-logo"><Sprout /></span><div><b>Organisation logo</b><p>PNG or JPG, maximum 2 MB.</p><button type="button" className="btn compact secondary">Change logo</button></div></div><label>Organisation name<input defaultValue="Harvest Farmers’ Union" /></label><div className="form-grid"><label>Support phone<input defaultValue="+233 30 255 0190" /></label><label>Support email<input defaultValue="support@harvestunion.org" /></label><label>Country<select defaultValue="Ghana"><option>Ghana</option></select></label><label>Default currency<select defaultValue="GHS"><option>GHS — Ghanaian Cedi</option></select></label></div><label>Member message signature<textarea rows={3} defaultValue="Harvest Farmers’ Union — Growing stronger, together." /></label><div className="form-divider" /><h3>Connected channels</h3><div className="connection-list"><div><span className="mini-icon green"><Smartphone /></span><span><b>SMS gateway</b><small>Demo provider · Connected</small></span><i className="connected">Connected</i></div><div><span className="mini-icon green"><MessageCircle /></span><span><b>WhatsApp Business</b><small>Demo account · Connected</small></span><i className="connected">Connected</i></div><div><span className="mini-icon blue"><Mail /></span><span><b>Email sender</b><small>notifications@harvestunion.org</small></span><i className="connected">Connected</i></div></div><div className="modal-actions"><button className="btn primary">Save changes</button></div></form></Card></div>
}

function CampaignTable({ campaigns }: { campaigns: Campaign[] }) {
  return <div className="table-scroll"><table><thead><tr><th>Campaign</th><th>Audience</th><th>Channels</th><th>Status</th><th>Delivery</th><th>Sent / scheduled</th><th /></tr></thead><tbody>{campaigns.map(c => <tr key={c.id}><td><b>{c.title}</b><small>{c.id} · {c.type}</small></td><td><b className="normal">{c.audience}</b><small>{c.recipients.toLocaleString()} recipients</small></td><td><div className="channel-icons">{c.channels.map(ch => <ChannelIcon channel={ch} key={ch} />)}</div></td><td><StatusBadge status={c.status} /></td><td>{c.status === 'Sent' ? <><b>{c.deliveryRate}%</b><div className="table-progress"><i style={{ width: `${c.deliveryRate}%` }} /></div></> : <span className="muted">—</span>}</td><td><b className="normal">{c.scheduledAt}</b></td><td><button className="icon-btn"><MoreHorizontal /></button></td></tr>)}</tbody></table></div>
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`card ${className}`}>{children}</section> }
function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) { return <header className="card-header"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</header> }
function StatusBadge({ status }: { status: DuesStatus | Campaign['status'] }) { const slug = status.toLowerCase().replace(' ', '-'); return <span className={`badge ${slug}`}><i />{status}</span> }
function ChannelIcon({ channel }: { channel: Channel }) { const Icon = channel === 'SMS' ? Smartphone : channel === 'WhatsApp' ? MessageCircle : Mail; return <span className={`channel-icon ${channel.toLowerCase()}`} title={channel}><Icon /></span> }
function Modal({ title, subtitle, children, onClose, wide = false }: { title: string; subtitle: string; children: ReactNode; onClose: () => void; wide?: boolean }) { return <div className="modal-layer" role="dialog" aria-modal="true"><button className="modal-backdrop" aria-label="Close" onClick={onClose} /><section className={`modal ${wide ? 'wide' : ''}`}><header><div><h2>{title}</h2><p>{subtitle}</p></div><button className="icon-btn" onClick={onClose}><X /></button></header><div className="modal-body">{children}</div></section></div> }
function EmptyState({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) { return <div className="empty-state"><Icon /><h3>{title}</h3><p>{text}</p></div> }
function Toast({ message }: NonNullable<ToastState>) { return <div className="toast"><span><Check /></span>{message}</div> }
function initials(name: string) { return name.split(' ').map(part => part[0]).join('').slice(0, 2) }

export default App
