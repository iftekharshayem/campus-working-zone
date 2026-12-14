import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Clock3, FileText, GraduationCap, LayoutDashboard, LockKeyhole, LogOut, Menu, Plus, Search, ShieldCheck, Sparkles, StickyNote, Trash2, X } from 'lucide-react'
import { Button } from './components/ui/button'
import { Card, CardContent, CardHeader } from './components/ui/card'
import { Input } from './components/ui/input'
import { Alert } from './components/ui/alert'
import { useAuth } from './context/AuthContext'
import { createNote, deleteNote, subscribeToNotes, updateNote } from './lib/notes'

const initialNotes = [
  { id: 1, title: 'Data Structures — Stack', content: 'A stack follows the LIFO principle: Last In, First Out. Remember the push and pop operations for the next class.', date: 'Today', tag: 'CSE' },
  { id: 2, title: 'Linear Algebra reminders', content: 'Review row operations, rank and consistency of a system of linear equations.', date: 'Yesterday', tag: 'Mathematics' },
  { id: 3, title: 'Project checklist', content: 'Finish the responsive layout, verify routes and prepare the Firebase configuration.', date: 'Dec 10', tag: 'Project' },
]

function Brand({ light = false }) {
  return <Link to="/" className={`inline-flex items-center gap-3 ${light ? 'text-white' : 'text-[#244b38]'}`}>
    <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#244b38] text-white"><BookOpen size={19} /></span>
    <span className="font-display text-[17px] font-extrabold tracking-tight">Campus<span className={light ? 'text-[#c9dec9]' : 'text-[#7a927c]'}>Workspace</span></span>
  </Link>
}

function SiteNav({ user, onSignOut }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const links = user ? [{ to: '/dashboard', label: 'Overview', icon: LayoutDashboard }, { to: '/notes', label: 'My Notes', icon: StickyNote }] : []
  return <header className="sticky top-0 z-30 border-b border-[#e9ede6] bg-[#f7f8f5]/90 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
      <Brand />
      <button className="rounded-lg p-2 text-[#526456] md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20}/> : <Menu size={20}/>}</button>
      <nav className={`${open ? 'absolute left-0 right-0 top-full flex border-b border-[#e9ede6] bg-[#f7f8f5] p-5 shadow-lg' : 'hidden'} flex-col gap-2 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
        {links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-[#e8efe6] text-[#244b38]' : 'text-[#69766b] hover:bg-white'}`}><Icon size={16}/>{label}</NavLink>)}
        {user ? <div className="flex flex-col gap-2 border-t border-[#e4e9e1] pt-3 md:ml-3 md:flex-row md:items-center md:border-l md:border-t-0 md:pl-5 md:pt-0"><span className="max-w-[190px] truncate text-xs text-[#6e7a70]">{user}</span><Button variant="secondary" size="sm" onClick={onSignOut}><LogOut size={14}/> Sign out</Button></div> : <div className="flex items-center gap-2"><Link to="/login" className="px-4 py-2.5 text-sm font-semibold text-[#506455]">Sign in</Link><Link to="/register"><Button size="sm">Create account <ArrowRight size={14}/></Button></Link></div>}
      </nav>
    </div>
  </header>
}

function PageFooter() {
  return <footer className="border-t border-[#e8ece5] py-7"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-[#879188] sm:flex-row lg:px-8"><Brand/><span>© 2026 Campus Workspace · A calmer way to keep up with class.</span></div></footer>
}

function Landing() {
  return <><main className="soft-grid overflow-hidden">
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.08fr_.92fr] md:py-24 lg:px-8">
      <div className="relative z-10"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8da] bg-white/80 px-3.5 py-2 text-xs font-bold text-[#52745a]"><Sparkles size={14}/> YOUR CAMPUS, IN ONE CALM SPACE</div>
        <h1 className="font-display max-w-2xl text-5xl font-extrabold leading-[1.1] tracking-[-.055em] text-[#203b2b] sm:text-6xl lg:text-[68px]">Make room for <span className="text-[#77977b]">better</span> thinking.</h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-[#6d796e]">A focused home for your campus notes, class ideas and everyday learning. Keep everything you need in one thoughtfully simple workspace.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3"><Link to="/register"><Button size="lg">Get started <ArrowRight size={16}/></Button></Link><Link to="/login" className="rounded-xl px-4 py-3 text-sm font-bold text-[#365640] hover:bg-white">I already have an account</Link></div>
        <div className="mt-10 flex items-center gap-5 text-xs font-medium text-[#7d897e]"><span className="flex items-center gap-2"><ShieldCheck size={15} className="text-[#739477]"/> Private by design</span><span className="flex items-center gap-2"><GraduationCap size={16} className="text-[#739477]"/> Made for students</span></div>
      </div>
      <div className="relative mx-auto w-full max-w-[490px]"><div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#e1eadc] blur-2xl"/><div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#e9e9d8] blur-2xl"/>
        <Card className="relative rotate-[1deg] overflow-hidden border-[#e4e9df]"><div className="flex items-center justify-between border-b border-[#edf0eb] px-6 py-5"><div><p className="text-xs font-semibold text-[#8b968c]">YOUR WORKSPACE</p><p className="mt-1 font-display text-lg font-extrabold text-[#294432]">A little more organised.</p></div><span className="rounded-xl bg-[#edf4eb] p-3 text-[#507553]"><LayoutDashboard size={20}/></span></div>
          <CardContent className="space-y-4 pt-5"><div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#f3f6f1] p-4"><p className="text-xs text-[#7b887c]">Saved notes</p><p className="mt-2 font-display text-3xl font-extrabold text-[#294432]">12</p><p className="mt-1 text-[11px] text-[#8a978b]">Across your subjects</p></div><div className="rounded-2xl bg-[#f8f6ef] p-4"><p className="text-xs text-[#8d8877]">This week</p><p className="mt-2 font-display text-3xl font-extrabold text-[#625b3f]">04</p><p className="mt-1 text-[11px] text-[#a39b85]">Notes created</p></div></div>
            <div className="rounded-2xl border border-[#edf0eb] p-4"><div className="mb-4 flex items-center justify-between"><span className="text-sm font-bold text-[#334c39]">Recent notes</span><span className="text-xs text-[#91a092]">Preview</span></div>{initialNotes.slice(0,2).map(n=><div key={n.id} className="flex items-start gap-3 border-t border-[#f0f2ee] py-3 first:border-0"><span className="mt-0.5 rounded-lg bg-[#edf3eb] p-2 text-[#6d8b70]"><FileText size={15}/></span><div className="min-w-0"><p className="truncate text-sm font-semibold text-[#405443]">{n.title}</p><p className="mt-1 line-clamp-1 text-xs text-[#9aa39a]">{n.content}</p></div><ChevronRight size={15} className="ml-auto mt-1 shrink-0 text-[#aab4aa]"/></div>)}</div>
            <div className="flex items-center gap-3 rounded-xl bg-[#244b38] p-4 text-white"><span className="rounded-lg bg-white/10 p-2"><LockKeyhole size={17}/></span><div><p className="text-sm font-bold">Your space stays yours</p><p className="mt-0.5 text-[11px] text-[#d0dfd1]">Institutional sign-in · Private notes</p></div><Check size={18} className="ml-auto text-[#c6dfc6]"/></div>
          </CardContent></Card>
        <div className="absolute -bottom-5 -right-4 rounded-2xl border border-[#e8ece5] bg-white px-4 py-3 shadow-lg"><div className="flex items-center gap-2 text-xs font-bold text-[#47644b]"><Check size={14}/> One less thing to worry about</div></div>
      </div>
    </section>
  </main>
  <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="mx-auto max-w-xl text-center"><p className="text-xs font-bold tracking-[.18em] text-[#7d987e]">SIMPLE ON PURPOSE</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#294432]">Everything in its right place.</h2><p className="mt-3 text-sm leading-7 text-[#7b877d]">Spend less time organising and more time understanding what you learn.</p></div><div className="mt-10 grid gap-4 md:grid-cols-3">{[{icon:StickyNote,title:'Notes that make sense',desc:'Capture class ideas and keep your subject notes together.'},{icon:ShieldCheck,title:'A private workspace',desc:'Institutional email verification helps keep your space secure.'},{icon:Clock3,title:'Pick up where you left off',desc:'A clear dashboard gives you a quick view of your learning.'}].map(({icon:Icon,title,desc})=><Card key={title} className="p-6"><span className="inline-flex rounded-xl bg-[#edf3eb] p-3 text-[#5d8062]"><Icon size={19}/></span><h3 className="mt-5 font-display text-lg font-extrabold text-[#2c4633]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#7d897e]">{desc}</p></Card>)}</div></section><PageFooter/></>
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <main className="grid min-h-[60vh] place-items-center text-sm text-[#7b897d]">Checking your sign-in…</main>
  if (!user || !user.emailVerified) return <Navigate to="/login" replace />
  return children
}

function AuthPage({ mode }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login, register, firebaseReady } = useAuth()
  const navigate = useNavigate()
  const registerMode = mode === 'register'

  async function submit(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    if (!firebaseReady) {
      setError('Firebase setup is not complete. The project owner needs to add the Firebase Web App configuration first.')
      return
    }
    if (!email.trim()) { setError('Enter your institutional email.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (registerMode && !name.trim()) { setError('Please enter your name.'); return }

    setSubmitting(true)
    try {
      if (registerMode) {
        await register(name, email, password)
        setNotice('Verification email sent. Open the message in your inbox, verify your address, then sign in.')
        setPassword('')
      } else {
        await login(email, password)
        navigate('/dashboard')
      }
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return <main className="soft-grid flex min-h-[calc(100vh-145px)] items-center justify-center px-5 py-14"><div className="grid w-full max-w-4xl overflow-hidden rounded-[28px] border border-[#e5eae2] bg-white shadow-[0_20px_70px_rgba(35,61,42,.08)] md:grid-cols-[.88fr_1.12fr]">
    <div className="hidden flex-col justify-between bg-[#244b38] p-9 text-white md:flex"><div><Brand light/><p className="mt-16 font-display text-3xl font-extrabold leading-tight">A quieter place to do your best work.</p><p className="mt-4 text-sm leading-7 text-[#d0dfd1]">Keep your campus learning organised, one note at a time.</p></div><div className="flex items-center gap-2 text-xs text-[#c5d8c7]"><ShieldCheck size={15}/> Institutional workspace</div></div>
    <div className="p-7 sm:p-10"><Link to="/" className="text-xs font-bold text-[#78907a]">← Back to home</Link><div className="mt-8"><p className="text-xs font-bold tracking-[.16em] text-[#839783]">{registerMode ? 'CREATE YOUR SPACE' : 'WELCOME BACK'}</p><h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#294432]">{registerMode ? 'Create an account' : 'Sign in to your space'}</h1><p className="mt-2 text-sm text-[#829084]">{registerMode ? 'Use your institutional email to get started.' : 'Your notes are right where you left them.'}</p></div>
      <form onSubmit={submit} className="mt-8 space-y-4">{registerMode && <label className="block text-xs font-bold text-[#536556]">Full name<Input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="mt-2" /></label>}<label className="block text-xs font-bold text-[#536556]">Institutional email<Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@iiuc.ac.bd" className="mt-2" /></label><label className="block text-xs font-bold text-[#536556]">Password<Input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" className="mt-2" /></label>
      {error && <Alert variant="destructive">{error}</Alert>}{notice && <Alert variant="success" role="status">{notice}</Alert>}
      <Button type="submit" className="w-full" size="lg" disabled={submitting}>{submitting ? 'Please wait…' : registerMode ? 'Create account' : 'Sign in'} <ArrowRight size={15}/></Button></form>
      <p className="mt-6 text-center text-xs text-[#879288]">{registerMode ? 'Already registered?' : 'New to Campus Workspace?'} <Link className="font-bold text-[#45694b]" to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create an account'}</Link></p>
      <p className="mt-8 flex items-center justify-center gap-2 text-[11px] text-[#9aa49a]"><LockKeyhole size={13}/>{firebaseReady ? 'Firebase Authentication enabled' : 'Firebase configuration required'}</p>
    </div></div></main>
}

function Dashboard({ email, notes }) {
  const recent = notes.slice(0,2)
  return <WorkspaceLayout title="Your overview" eyebrow="DASHBOARD" subtitle={`Welcome back, ${email || 'student'}. Here's your workspace at a glance.`}>
    <div className="grid gap-4 sm:grid-cols-2"><Card className="p-5"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#819083]">TOTAL NOTES</span><StickyNote size={18} className="text-[#739276]"/></div><p className="mt-3 font-display text-4xl font-extrabold text-[#294432]">{notes.length.toString().padStart(2,'0')}</p><p className="mt-1 text-xs text-[#8b978d]">Saved in your workspace</p></Card><Card className="p-5"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#819083]">WORKSPACE STATUS</span><ShieldCheck size={18} className="text-[#739276]"/></div><p className="mt-3 font-display text-2xl font-extrabold text-[#294432]">Ready to focus</p><p className="mt-1 text-xs text-[#8b978d]">Your personal study space</p></Card></div>
    <Card className="mt-5"><CardHeader><div className="flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold text-[#2d4734]">Recently updated</h2><p className="mt-1 text-xs text-[#8a968b]">A quick look at your latest notes</p></div><Link to="/notes" className="text-xs font-bold text-[#527554]">View all <ArrowRight size={13} className="inline"/></Link></div></CardHeader><CardContent className="mt-3">{recent.length ? recent.map(n=><div key={n.id} className="flex items-center gap-3 border-t border-[#eff2ed] py-4 first:border-0"><span className="rounded-xl bg-[#eff4ed] p-3 text-[#68866b]"><FileText size={17}/></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-[#3b5140]">{n.title}</p><p className="mt-1 truncate text-xs text-[#8d998e]">{n.content}</p></div><span className="text-[11px] text-[#9aa49a]">{n.date}</span></div>) : <p className="py-5 text-sm text-[#8a968b]">No notes yet. Create your first note.</p>}</CardContent></Card>
  </WorkspaceLayout>
}

function WorkspaceLayout({ title, eyebrow, subtitle, children }) {
  return <main className="min-h-[calc(100vh-145px)] bg-[#f7f8f5]"><div className="mx-auto max-w-7xl px-5 py-10 lg:px-8"><div className="mb-8"><p className="text-[11px] font-bold tracking-[.18em] text-[#839883]">{eyebrow}</p><h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#294432]">{title}</h1><p className="mt-2 text-sm text-[#879287]">{subtitle}</p></div>{children}</div></main>
}

function formatNoteDate(timestamp) {
  if (!timestamp?.toDate) return 'Just now'
  return timestamp.toDate().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function NotesPage({ notes, userId, notesLoading, notesError }) {
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const filtered = useMemo(()=>notes.filter(n=>(n.title+' '+n.content).toLowerCase().includes(query.toLowerCase())),[notes,query])

  async function save(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) { setError('Add both a title and some note content.'); return }
    setError('')
    setSaving(true)
    try {
      if (editing) await updateNote(editing, title, content)
      else await createNote(userId, title, content)
      setTitle('')
      setContent('')
      setEditing(null)
    } catch (err) {
      setError(err?.message || 'Could not save this note. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function edit(note) {
    setEditing(note.id)
    setTitle(note.title)
    setContent(note.content)
    window.scrollTo({top:0,behavior:'smooth'})
  }

  async function remove(id) {
    if (!window.confirm('Delete this note permanently?')) return
    try {
      await deleteNote(id)
      if (editing === id) { setEditing(null); setTitle(''); setContent('') }
    } catch (err) {
      setError(err?.message || 'Could not delete this note.')
    }
  }

  return <WorkspaceLayout title="My notes" eyebrow="YOUR LIBRARY" subtitle="Capture ideas, revisit concepts and keep your learning close.">
    <div className="grid items-start gap-5 lg:grid-cols-[.78fr_1.22fr]"><Card><CardHeader><div className="flex items-center gap-2"><span className="rounded-xl bg-[#edf3eb] p-2.5 text-[#628264]"><Plus size={17}/></span><div><h2 className="font-display font-extrabold text-[#2e4935]">{editing ? 'Edit note' : 'Create a note'}</h2><p className="mt-0.5 text-xs text-[#8a968b]">Keep a thought for later.</p></div></div></CardHeader><CardContent><form onSubmit={save} className="mt-5 space-y-3"><label className="block text-xs font-bold text-[#58695a]">Title<Input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Database normalization" className="mt-2"/></label><label className="block text-xs font-bold text-[#58695a]">Your note<textarea value={content} onChange={e=>setContent(e.target.value)} rows={6} placeholder="Write down the important points..." className="mt-2 w-full resize-y rounded-xl border border-[#dfe6dc] bg-white px-4 py-3 text-sm leading-6 text-[#26352a] outline-none placeholder:text-[#a0aaa0] focus:border-[#63866d] focus:ring-4 focus:ring-[#dce9dc]/60"/></label>{error && <Alert variant="destructive">{error}</Alert>}<div className="flex gap-2"><Button type="submit" className="flex-1" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add note'} <ArrowRight size={14}/></Button>{editing && <Button type="button" variant="secondary" onClick={()=>{setEditing(null);setTitle('');setContent('');setError('')}}>Cancel</Button>}</div></form></CardContent></Card>
    <section><div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="font-display text-lg font-extrabold text-[#2d4734]">All notes <span className="ml-1 text-sm font-semibold text-[#93a093]">({notes.length})</span></h2><p className="mt-1 text-xs text-[#8a968b]">Your personal collection</p></div><div className="relative w-full sm:max-w-[230px]"><Search size={15} className="absolute left-3 top-3 text-[#98a398]"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search notes..." className="pl-9"/></div></div>
      {notesError && <Alert variant="destructive" className="mb-3">{notesError}</Alert>}
      {notesLoading ? <Card className="p-10 text-center text-sm text-[#8a968b]">Loading your notes…</Card> : <div className="space-y-3">{filtered.length ? filtered.map(n=><Card key={n.id} className="p-5"><div className="flex items-start gap-3"><span className="rounded-xl bg-[#f0f4ee] p-2.5 text-[#6c886e]"><FileText size={17}/></span><div className="min-w-0 flex-1"><h3 className="font-display font-extrabold text-[#344c39]">{n.title}</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#7b887d]">{n.content}</p><p className="mt-3 text-[11px] text-[#a0aaa0]">{formatNoteDate(n.createdAt)}</p></div><div className="flex gap-1"><Button size="sm" variant="ghost" onClick={()=>edit(n)}>Edit</Button><Button size="sm" variant="ghost" className="!px-2 text-red-500" onClick={()=>remove(n.id)} aria-label="Delete note"><Trash2 size={15}/></Button></div></div></Card>) : <Card className="p-10 text-center"><CircleHelp size={25} className="mx-auto text-[#9aaa9a]"/><p className="mt-3 text-sm font-semibold text-[#586b5a]">{query ? 'No matching notes' : 'No notes yet'}</p><p className="mt-1 text-xs text-[#929e93]">{query ? 'Try another search or create a new note.' : 'Create your first note using the form.'}</p></Card>}</div>}
    </section></div><p className="mt-6 rounded-xl border border-[#e8ede5] bg-white/70 px-4 py-3 text-xs leading-5 text-[#89958a]"><LockKeyhole size={13} className="mr-1 inline"/> Notes are saved to your private Firestore account.</p>
  </WorkspaceLayout>
}

function NotFound() {
  return <main className="grid min-h-[70vh] place-items-center px-5 text-center"><div><p className="font-display text-6xl font-extrabold text-[#cbd8c9]">404</p><h1 className="mt-3 font-display text-2xl font-extrabold text-[#294432]">This page wandered off.</h1><p className="mt-2 text-sm text-[#879287]">Let's take you back to your workspace.</p><Link to="/"><Button className="mt-6">Back home <ArrowRight size={15}/></Button></Link></div></main>
}

export default function App() {
  const { user, logout, firebaseReady } = useAuth()
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(false)
  const [notesError, setNotesError] = useState('')

  useEffect(() => {
    if (!user?.uid || !firebaseReady) {
      setNotes([])
      setNotesLoading(false)
      return undefined
    }
    setNotesLoading(true)
    setNotesError('')
    return subscribeToNotes(
      user.uid,
      (items) => { setNotes(items); setNotesLoading(false) },
      (err) => { setNotesError(err?.message || 'Could not load notes.'); setNotesLoading(false) },
    )
  }, [user?.uid, firebaseReady])

  async function signOutUser() {
    await logout()
  }

  return <div className="page-shell"><SiteNav user={user?.email || ''} onSignOut={signOutUser}/><Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/login" element={user?.emailVerified ? <Navigate to="/dashboard" replace/> : <AuthPage mode="login"/>}/>
    <Route path="/register" element={<AuthPage mode="register"/>}/>
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard email={user?.email} notes={notes}/></ProtectedRoute>}/>
    <Route path="/notes" element={<ProtectedRoute><NotesPage notes={notes} userId={user?.uid} notesLoading={notesLoading} notesError={notesError}/></ProtectedRoute>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></div>
}
