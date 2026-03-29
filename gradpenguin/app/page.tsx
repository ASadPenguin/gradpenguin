"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Home, 
  FileText, 
  Users, 
  BookOpen, 
  User, 
  Plus, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  GraduationCap,
  Sun,
  Moon,
  ChevronRight,
  X,
  Mail,
  ExternalLink,
  Info,
  Compass,
  Search,
  Filter,
  ArrowUpDown,
  MessageSquare,
  Loader2,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts"

// Mock Data
const encouragingMessages = [
  "You belong in every room you walk into.",
  "Your story is your superpower.",
  "Every expert was once a beginner.",
  "Your unique perspective is exactly what graduate programs need.",
  "First-generation means first of many."
]

const mockResources = [
  {
    id: 1,
    title: "What Is Graduate School, Really?",
    description: "A warm, jargon-free explainer covering the basics.",
    readTime: "8 min read",
    icon: "🎓",
    content: `Graduate school is the next step after your bachelor's degree where you dive deep into a specific area of study. But let's break it down in plain terms:

**Master's (MS) vs. PhD**
- A Master's degree typically takes 1-2 years and gives you advanced skills in your field
- A PhD takes 4-7 years and trains you to become an independent researcher who creates new knowledge

**What does "funded" mean?**
When a program is "funded," it means they pay YOU to be a student. This usually includes:
- Tuition fully covered (you pay nothing)
- A stipend (regular paycheck, usually $25,000-$40,000/year)
- Health insurance

**Daily Life**
- MS students: Mostly coursework, maybe a thesis project
- PhD students: Classes in year 1-2, then primarily research, teaching, and working with your advisor

**The "Advisor" or "PI"**
Your advisor (Principal Investigator in science fields) is the professor who guides your research. This relationship is crucial - they're part mentor, part boss, part collaborator.`
  },
  {
    id: 2,
    title: "How to Write a Statement of Purpose",
    description: "Step-by-step guide with a clear structural outline.",
    readTime: "12 min read",
    icon: "✍️",
    content: `Your Statement of Purpose (SOP) is your chance to tell your story. Here's a structure that works:

**Paragraph 1: The Hook**
Open with what sparked your passion for this field. Be specific - not "I've always loved science" but "When I built my first neural network to predict crop yields for my family's farm..."

**Paragraph 2-3: Your Journey**
Walk through your research experiences. For each one:
- What did you do?
- What did you learn?
- How did it shape your interests?

**Paragraph 4: Why This Program**
Be specific about:
- Which professors you want to work with (and why)
- What resources or unique aspects of the program appeal to you
- How it connects to your past work

**Paragraph 5: Future Goals**
Where do you see yourself after? Academia? Industry? How will this degree get you there?

**Pro Tip:** Write like you're telling a friend why you're excited about this. Then polish the language, but keep the enthusiasm.`
  },
  {
    id: 3,
    title: "Asking for Recommendation Letters",
    description: "When to ask, how to ask, and how to follow up.",
    readTime: "7 min read",
    icon: "💌",
    content: `Strong recommendation letters can make or break your application. Here's how to get them:

**When to Ask**
- At least 6-8 weeks before your first deadline
- Ideally, start building relationships with potential recommenders 1+ year ahead

**Who to Ask**
Prioritize people who:
- Know your work well (quality over prestige)
- Have seen you in research or challenging academic settings
- Can speak to specific accomplishments

**How to Ask**
Send an email with:
1. A clear subject line: "Request for Graduate School Recommendation"
2. Context: Which programs you're applying to and why
3. Specific ask: "Would you be willing and able to write me a strong letter?"
4. An out: Give them a graceful way to decline

**What to Provide**
Create a packet for each recommender:
- Your resume/CV
- Draft of your statement of purpose
- List of programs with deadlines
- Bullet points of things they might mention about you

**Following Up**
- Send a gentle reminder 2 weeks before deadline
- Always send a thank you note, regardless of outcome`
  },
  {
    id: 4,
    title: "Decoding Fee Waivers & Application Costs",
    description: "How to find and request fee waivers.",
    readTime: "6 min read",
    icon: "💰",
    content: `Graduate applications are expensive ($50-$150 each), but there are ways to reduce costs:

**GRE Fee Reductions**
- ETS offers a fee reduction program (50% off)
- Many programs no longer require the GRE - check first!
- Some schools will reimburse GRE costs if admitted

**Application Fee Waivers**
Many programs offer waivers but don't advertise them. Look for:
- Diversity/access programs (McNair, LSAMP, etc.)
- First-generation student waivers
- Financial need-based waivers
- Preview/visit day participants often get waivers

**How to Request**
If you don't see a waiver option:
1. Email the graduate admissions office directly
2. Be honest and professional: "I am a first-generation college student applying to your program. I was wondering if application fee waivers are available for students with financial need."
3. Many will say yes - they want diverse applicants!

**Strategic Tip**
Apply to programs with automatic waivers first, then use those funds for programs that don't offer them.`
  },
  {
    id: 5,
    title: "Cold-Emailing Professors: A Guide",
    description: "What to say, what NOT to say, and when to send.",
    readTime: "9 min read",
    icon: "📧",
    content: `Cold-emailing professors can feel awkward, but it's normal and expected. Here's how to do it well:

**Why Email?**
- Learn if they're taking students
- Show genuine interest in their work
- Start building a relationship before you apply

**What to Include**
1. Clear subject line: "Prospective PhD Student - [Your Research Interest]"
2. Who you are (current program, institution)
3. ONE specific thing about their research that interests you
4. How your background connects
5. A clear ask (usually: "Are you taking students?")

**What NOT to Do**
- Don't send a generic email (professors can tell)
- Don't attach your CV unless asked
- Don't email everyone in a department
- Don't follow up more than once

**Template**
Subject: Prospective PhD Student - [Topic]

Dear Professor [Name],

I am a [year] student at [University], and I'm applying to [Program] for Fall 2027. I've been reading your work on [specific project/paper], and I'm particularly interested in [specific aspect].

In my current research with [advisor], I've been working on [brief description]. I see exciting connections to your work in [area].

I wanted to reach out to ask if you're taking students and if your lab might be a good fit for my interests.

Thank you for your time.
[Your name]

**Expectations**
- Many professors won't reply - this is normal
- A non-response isn't a rejection
- Some reply months later`
  },
  {
    id: 6,
    title: "You Belong Here: Imposter Syndrome & First-Gen Identity",
    description: "Navigating spaces where you might feel like an outsider.",
    readTime: "10 min read",
    icon: "🌟",
    content: `If you're reading this as a first-generation student, let's start with the truth: imposter syndrome is real, but the "imposter" part isn't.

**You're Not Alone**
Studies show that 70% of people experience imposter syndrome at some point. First-gen students often feel it more intensely because:
- Academic culture can feel like a foreign country
- You may not have family who've navigated these spaces
- The hidden curriculum isn't hidden for everyone

**What Imposter Syndrome Sounds Like**
- "They'll find out I don't belong here"
- "I only got in because of luck/diversity requirements"
- "Everyone else knows what they're doing"

**Reframing**
- You were admitted because you earned it
- Your unique perspective is an asset, not a liability
- "Not knowing" is different from "not belonging"
- Asking questions is a sign of engagement, not weakness

**Practical Strategies**
1. Find your people: Seek out other first-gen students and allies
2. Document your wins: Keep a "brag file" of accomplishments
3. Ask for help: Everyone does - some are just better at hiding it
4. Mentor someone: Teaching helps you realize what you know

**Affirmation**
Your presence in these spaces changes them for the better. You're not taking someone else's spot - you're creating new paths for those who come after you.`
  }
]

const defaultProfile = {
  firstName: "",
  lastName: "",
  email: "",
  undergrad: "",
  gpa: "",
  major: "",
  gradYear: "",
  targetDegree: "PhD",
  isFirstGen: true,
  researchInterests: [] as string[],
  notifications: {
    oneMonth: true,
    twoWeeks: true,
    oneWeek: true,
    threeDays: true
  }
}

// First-gen tooltips
const firstGenTooltips: Record<string, string> = {
  GRE: "The GRE is a standardized test some programs require. Many programs have dropped this requirement — check each program's page.",
  SOP: "Statement of Purpose - your personal essay explaining why you want to pursue this degree and what you hope to achieve.",
  PI: "Principal Investigator - the professor who leads a research lab. This term is commonly used in STEM fields.",
  RAship: "Research Assistantship - a position where you work on research and receive a stipend and tuition coverage.",
  cohort: "A group of students who start a program together. You'll take classes and go through milestones with them.",
  stipend: "A regular payment (like a salary) that PhD students receive for their work as researchers or teaching assistants.",
  CV: "Curriculum Vitae - an academic resume that includes your education, research, publications, and presentations."
}

type Section = "dashboard" | "applications" | "professors" | "resources" | "profile"
type ApplicationStatus = "Not Started" | "In Progress" | "Submitted" | "Accepted" | "Rejected" | "Waitlisted"

type ChecklistTriState = boolean | "not_required"

type ApplicationChecklist = {
  sop: boolean
  cv: boolean
  transcripts: boolean
  lor1: boolean
  lor2: boolean
  lor3: boolean
  gre: ChecklistTriState
  fee: boolean
  writing: ChecklistTriState
  diversity: boolean
}

type AiGeneratedChecklistItem = {
  title: string
  description: string
  category?: string
  is_optional?: boolean
  suggested_start_offset_days?: number
  sort_order?: number
}

type DiscoveredProgram = {
  rank?: number
  university_name?: string
  program_name?: string
  deadline?: string
  gre_required?: boolean
  gre_note?: string
  funding_info?: string
  faculty_highlights?: { name?: string; research_area?: string; notable_work?: string }[]
  program_url?: string
}

type ProfessorRow = {
  id: string | number
  name: string
  title: string
  university: string
  department: string
  matchScore: number
  keywords: string[]
  summary: string
  publications: string[]
  faculty_url?: string
  why_match?: string
  matched_keywords?: string[]
}

type Application = {
  id: number
  university: string
  logo: string
  program: string
  deadline: string
  status: string
  checklist: ApplicationChecklist
  notes: string
  greRequired: boolean
  feeWaiverAvailable: boolean
  aiChecklist?: AiGeneratedChecklistItem[] | null
  aiTips?: string[]
  programUrl?: string
}

function deadlineToDateInput(raw: string | undefined): string {
  if (!raw) return ""
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (iso) return iso[0]
  const t = Date.parse(raw)
  if (!Number.isNaN(t)) {
    const d = new Date(t)
    return d.toISOString().slice(0, 10)
  }
  return ""
}

function programFieldFromLabel(programName: string, degree: string): string {
  const re = new RegExp(`^${degree.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+in\\s+(.+)$`, "i")
  const m = programName.match(re)
  if (m) return m[1].trim()
  const any = programName.match(/^(PhD|MS|MA|Other)\s+in\s+(.+)$/i)
  return any ? any[2].trim() : programName.trim()
}

export default function GradPenguin() {
  const [activeSection, setActiveSection] = useState<Section>("dashboard")
  const [darkMode, setDarkMode] = useState(false)
  const [messageIndex, setMessageIndex] = useState(0)
  const [fadingMessage, setFadingMessage] = useState(false)
  const [profile, setProfile] = useState(defaultProfile)
  const [applications, setApplications] = useState<Application[]>([])
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [selectedProfessor, setSelectedProfessor] = useState<ProfessorRow | null>(null)
  const [selectedResource, setSelectedResource] = useState<typeof mockResources[0] | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("deadline")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const [showDiscoverModal, setShowDiscoverModal] = useState(false)
  const [discoverTags, setDiscoverTags] = useState<string[]>([])
  const [discoverTagInput, setDiscoverTagInput] = useState("")
  const [discoverDegree, setDiscoverDegree] = useState<"PhD" | "MS">("PhD")
  const [discoverLoading, setDiscoverLoading] = useState(false)
  const [discoverError, setDiscoverError] = useState<string | null>(null)
  const [discoveredPrograms, setDiscoveredPrograms] = useState<DiscoveredProgram[]>([])

  const [addApplicationSubmitting, setAddApplicationSubmitting] = useState(false)
  const [addFormUniversity, setAddFormUniversity] = useState("")
  const [addFormProgram, setAddFormProgram] = useState("")
  const [addFormDegree, setAddFormDegree] = useState("PhD")
  const [addFormDeadline, setAddFormDeadline] = useState("")
  const [addFormNotes, setAddFormNotes] = useState("")
  const [addFormProgramUrl, setAddFormProgramUrl] = useState("")

  const [professorList, setProfessorList] = useState<ProfessorRow[]>([])
  const [professorMatchLoading, setProfessorMatchLoading] = useState(false)
  const [professorMatchError, setProfessorMatchError] = useState<string | null>(null)
  const [newInterestInput, setNewInterestInput] = useState("")

  const searchBusy =
    discoverLoading ||
    addApplicationSubmitting ||
    professorMatchLoading

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setSelectedApp((prev) => {
      if (!prev) return null
      const fresh = applications.find((a) => a.id === prev.id)
      return fresh ?? prev
    })
  }, [applications])

  // Rotate encouraging messages
  useEffect(() => {
    const interval = setInterval(() => {
      setFadingMessage(true)
      setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % encouragingMessages.length)
        setFadingMessage(false)
      }, 500)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  // Dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // Calculate stats
  const totalApps = applications.length
  const submittedApps = applications.filter(a => ["Submitted", "Accepted", "Rejected", "Waitlisted"].includes(a.status)).length
  const inProgressApps = applications.filter(a => a.status === "In Progress").length
  const upcomingDeadlines = applications.filter(a => {
    const daysUntil = Math.ceil((new Date(a.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return daysUntil <= 7 && daysUntil > 0 && !["Submitted", "Accepted", "Rejected"].includes(a.status)
  }).length

  // Calculate overall progress
  const calculateProgress = (checklist: ApplicationChecklist) => {
    const items = Object.entries(checklist).filter(([, v]) => v !== "not_required")
    const completed = items.filter(([, v]) => v === true).length
    return { completed, total: items.length }
  }

  const overallProgress = applications.reduce((acc, app) => {
    const { completed, total } = calculateProgress(app.checklist)
    return { completed: acc.completed + completed, total: acc.total + total }
  }, { completed: 0, total: 0 })

  const progressPercentage = overallProgress.total > 0 
    ? Math.round((overallProgress.completed / overallProgress.total) * 100) 
    : 0

  // Sort and filter applications
  const filteredApplications = applications
    .filter(app => filterStatus === "all" || app.status === filterStatus)
    .sort((a, b) => {
      if (sortBy === "deadline") {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      }
      return a.university.localeCompare(b.university)
    })

  // Get upcoming deadlines
  const upcomingDeadlinesList = applications
    .filter(a => !["Submitted", "Accepted", "Rejected"].includes(a.status))
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5)

  const getDaysUntil = (deadline: string) => {
    return Math.ceil((new Date(deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  }

  const runProfessorMatch = async () => {
    setProfessorMatchError(null)
    setProfessorMatchLoading(true)
    try {
      const res = await fetch("/api/professors/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          researchInterests: profile.researchInterests,
          targetUniversities: [] as string[],
          degreeType: profile.targetDegree,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "Failed to find professors"
        )
      }
      const raw = Array.isArray(data.professors) ? data.professors : []
      const mapped: ProfessorRow[] = raw.map(
        (p: Record<string, unknown>, i: number) => {
          const pubs = Array.isArray(p.recent_publications)
            ? p.recent_publications
            : []
          const publications = pubs.map((pub: unknown) => {
            if (pub && typeof pub === "object" && "title" in pub) {
              const o = pub as { title?: string; year?: number | string }
              return o.year != null
                ? `${o.title ?? ""} (${o.year})`
                : String(o.title ?? "")
            }
            return String(pub)
          })
          return {
            id: `match-${i}`,
            name: String(p.name ?? "Unknown"),
            title: String(p.title ?? ""),
            university: String(p.university ?? ""),
            department: String(p.department ?? ""),
            matchScore:
              typeof p.match_score === "number"
                ? p.match_score
                : Number(p.match_score) || 0,
            keywords: Array.isArray(p.research_keywords)
              ? p.research_keywords.map(String)
              : [],
            summary: String(
              p.research_summary ?? p.why_match ?? ""
            ),
            publications,
            faculty_url: p.faculty_url
              ? String(p.faculty_url)
              : undefined,
            why_match: p.why_match ? String(p.why_match) : undefined,
            matched_keywords: Array.isArray(p.matched_keywords)
              ? p.matched_keywords.map(String)
              : [],
          }
        }
      )
      setProfessorList(mapped)
    } catch (err) {
      setProfessorMatchError(
        err instanceof Error ? err.message : "Something went wrong"
      )
      setProfessorList([])
    } finally {
      setProfessorMatchLoading(false)
    }
  }

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case "Not Started": return "bg-muted text-muted-foreground"
      case "In Progress": return "bg-[#D4A843]/20 text-[#D4A843] dark:text-[#e6c875]"
      case "Submitted": return "bg-[#7A9E7E]/20 text-[#7A9E7E]"
      case "Accepted": return "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
      case "Rejected": return "bg-red-500/20 text-red-600 dark:text-red-400"
      case "Waitlisted": return "bg-amber-500/20 text-amber-600 dark:text-amber-400"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const FirstGenTooltip = ({ term, children }: { term: string; children: React.ReactNode }) => {
    if (!profile.isFirstGen || !firstGenTooltips[term]) return <>{children}</>
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="border-b border-dashed border-[#D4A843] cursor-help">{children}</span>
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <p>{firstGenTooltips[term]}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  const navItems = [
    { id: "dashboard" as Section, label: "Dashboard", icon: Home },
    { id: "applications" as Section, label: "My Applications", icon: FileText },
    { id: "professors" as Section, label: "Professor Match", icon: Users },
    { id: "resources" as Section, label: "Resources", icon: BookOpen },
    { id: "profile" as Section, label: "My Profile", icon: User },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gradient-to-b from-[#0F1A2E] to-[#1a2a44] text-white">
        <div className="p-6">
          <div className="flex items-center gap-2">
            <Compass className="h-8 w-8 text-[#D4A843]" />
            <span className="font-serif text-2xl font-medium text-white">GradPenguin</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeSection === item.id
                  ? "bg-white/10 text-[#D4A843]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className={`h-5 w-5 ${activeSection === item.id ? "text-[#D4A843]" : ""}`} />
              <span>{item.label}</span>
            </button>
          ))}
          <Link
            href="/community"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <MessageSquare className="h-5 w-5" />
            <span>Community</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/70">Dark Mode</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {darkMode ? <Sun className="h-5 w-5 text-[#D4A843]" /> : <Moon className="h-5 w-5 text-white/70" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0F1A2E] border-t border-white/10 z-50">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 ${
                activeSection === item.id ? "text-[#D4A843]" : "text-white/60"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs">{item.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20 lg:pb-0">
        <div className="max-w-6xl mx-auto p-6 lg:p-8">
          
          {/* Dashboard */}
          {activeSection === "dashboard" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Welcome Banner */}
              <Card className="bg-gradient-to-r from-[#0F1A2E] to-[#1a2a44] text-white border-none overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h1 className="font-serif text-3xl md:text-4xl mb-2">
                        {profile.firstName.trim()
                          ? `Welcome back, ${profile.firstName}`
                          : "Welcome back"}
                      </h1>
                      <p className={`text-lg text-[#D4A843] transition-opacity duration-500 ${fadingMessage ? "opacity-0" : "opacity-100"}`}>
                        {encouragingMessages[messageIndex]}
                      </p>
                    </div>
                    <GraduationCap className="h-20 w-20 text-[#D4A843]/30 hidden md:block" />
                  </div>
                </CardContent>
              </Card>

              {/* Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "100ms" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Applications</p>
                        <p className="text-3xl font-serif font-medium text-foreground">{totalApps}</p>
                      </div>
                      <FileText className="h-8 w-8 text-[#0F1A2E] dark:text-[#D4A843]" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "200ms" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Submitted</p>
                        <p className="text-3xl font-serif font-medium text-foreground">{submittedApps}</p>
                      </div>
                      <Badge className="bg-[#7A9E7E]/20 text-[#7A9E7E] hover:bg-[#7A9E7E]/30">
                        <CheckCircle2 className="h-4 w-4" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "300ms" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">In Progress</p>
                        <p className="text-3xl font-serif font-medium text-foreground">{inProgressApps}</p>
                      </div>
                      <Badge className="bg-[#D4A843]/20 text-[#D4A843] hover:bg-[#D4A843]/30">
                        <Clock className="h-4 w-4" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "400ms" }}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Urgent Deadlines</p>
                        <p className="text-3xl font-serif font-medium text-foreground">{upcomingDeadlines}</p>
                      </div>
                      <Badge className={`${upcomingDeadlines > 0 ? "bg-red-500/20 text-red-500 animate-pulse" : "bg-muted text-muted-foreground"}`}>
                        <AlertCircle className="h-4 w-4" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Progress Ring & Timeline */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Progress Ring */}
                <Card className="animate-in fade-in slide-in-from-left-4 duration-500" style={{ animationDelay: "500ms" }}>
                  <CardHeader>
                    <CardTitle className="font-serif">Overall Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center">
                    <div className="relative" style={{ width: 192, height: 192 }}>
                      <RadialBarChart
                        width={192}
                        height={192}
                        cx="50%"
                        cy="50%"
                        innerRadius="70%"
                        outerRadius="100%"
                        barSize={12}
                        data={[{ value: progressPercentage, fill: "#D4A843" }]}
                        startAngle={90}
                        endAngle={-270}
                      >
                        <PolarAngleAxis
                          type="number"
                          domain={[0, 100]}
                          angleAxisId={0}
                          tick={false}
                        />
                        <RadialBar
                          background={{ fill: darkMode ? "#2d2d2d" : "#f0ebe3" }}
                          dataKey="value"
                          cornerRadius={10}
                        />
                      </RadialBarChart>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-serif font-medium text-foreground">{progressPercentage}%</span>
                        <p className="text-sm text-muted-foreground">Complete</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card className="lg:col-span-2 animate-in fade-in slide-in-from-right-4 duration-500" style={{ animationDelay: "600ms" }}>
                  <CardHeader>
                    <CardTitle className="font-serif">Upcoming Deadlines</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingDeadlinesList.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">No upcoming deadlines. Great job staying ahead!</p>
                      ) : (
                        upcomingDeadlinesList.map((app, index) => {
                          const daysUntil = getDaysUntil(app.deadline)
                          const isUrgent = daysUntil <= 7
                          return (
                            <div
                              key={app.id}
                              className={`flex items-center gap-4 p-3 rounded-lg bg-secondary/50 ${isUrgent ? "ring-1 ring-red-500/50" : ""}`}
                              style={{ animationDelay: `${700 + index * 100}ms` }}
                            >
                              <div className={`w-3 h-3 rounded-full ${isUrgent ? "bg-red-500 animate-pulse" : "bg-[#D4A843]"}`} />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-foreground truncate">{app.university}</p>
                                <p className="text-sm text-muted-foreground truncate">{app.program}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-foreground">
                                  {new Date(app.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                </p>
                                <p className={`text-xs ${isUrgent ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                                  {daysUntil} days
                                </p>
                              </div>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    setAddFormUniversity("")
                    setAddFormProgram("")
                    setAddFormDegree("PhD")
                    setAddFormDeadline("")
                    setAddFormNotes("")
                    setAddFormProgramUrl("")
                    setShowAddModal(true)
                  }}
                  disabled={searchBusy}
                  className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E] disabled:opacity-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Application
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowDiscoverModal(true)}
                  disabled={searchBusy}
                  className="border-[#0F1A2E] dark:border-[#D4A843] text-foreground disabled:opacity-50"
                >
                  <Compass className="h-4 w-4 mr-2" />
                  Discover Programs
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("professors")}
                  disabled={searchBusy}
                  className="border-[#0F1A2E] dark:border-[#D4A843] text-foreground disabled:opacity-50"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Find Professors
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("resources")}
                  disabled={searchBusy}
                  className="border-[#0F1A2E] dark:border-[#D4A843] text-foreground disabled:opacity-50"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Explore Resources
                </Button>
              </div>
            </div>
          )}

          {/* Applications */}
          {activeSection === "applications" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl text-foreground">My Applications</h1>
                  <p className="text-muted-foreground">Track and manage your graduate school applications</p>
                </div>
                <Button
                  onClick={() => {
                    setAddFormUniversity("")
                    setAddFormProgram("")
                    setAddFormDegree("PhD")
                    setAddFormDeadline("")
                    setAddFormNotes("")
                    setAddFormProgramUrl("")
                    setShowAddModal(true)
                  }}
                  disabled={searchBusy}
                  className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E] disabled:opacity-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Application
                </Button>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Not Started">Not Started</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Submitted">Submitted</SelectItem>
                      <SelectItem value="Accepted">Accepted</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                      <SelectItem value="Waitlisted">Waitlisted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deadline">Deadline</SelectItem>
                      <SelectItem value="university">University</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Calendar Dropdown */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">View Calendar</span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <div className="p-3 border-b">
                      <h4 className="font-medium text-sm text-foreground">Application Deadlines</h4>
                      <p className="text-xs text-muted-foreground mt-1">Dates with deadlines are highlighted</p>
                    </div>
                    <Calendar
                      mode="single"
                      modifiers={{
                        deadline: applications.map(app => new Date(app.deadline)),
                        urgent: applications
                          .filter(app => {
                            const daysUntil = Math.ceil((new Date(app.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                            return daysUntil <= 7 && daysUntil > 0 && !["Submitted", "Accepted", "Rejected"].includes(app.status)
                          })
                          .map(app => new Date(app.deadline))
                      }}
                      modifiersStyles={{
                        deadline: { 
                          backgroundColor: "var(--gold)", 
                          color: "var(--navy)",
                          fontWeight: 600,
                          borderRadius: "50%"
                        },
                        urgent: { 
                          backgroundColor: "#dc2626", 
                          color: "white",
                          fontWeight: 600,
                          borderRadius: "50%"
                        }
                      }}
                      className="rounded-md"
                    />
                    <div className="p-3 border-t space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-[#D4A843]" />
                        <span className="text-muted-foreground">Deadline</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-muted-foreground">Urgent (within 7 days)</span>
                      </div>
                      {applications.filter(app => !["Submitted", "Accepted", "Rejected"].includes(app.status)).length > 0 && (
                        <div className="pt-2 border-t mt-2 space-y-1.5 max-h-32 overflow-y-auto">
                          {applications
                            .filter(app => !["Submitted", "Accepted", "Rejected"].includes(app.status))
                            .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
                            .map(app => {
                              const daysUntil = Math.ceil((new Date(app.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                              const isUrgent = daysUntil <= 7 && daysUntil > 0
                              return (
                                <div key={app.id} className="flex items-center justify-between text-xs">
                                  <span className="truncate flex-1 text-foreground">{app.university}</span>
                                  <span className={`ml-2 ${isUrgent ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                                    {new Date(app.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                  </span>
                                </div>
                              )
                            })}
                        </div>
                      )}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Applications Grid */}
              {filteredApplications.length === 0 ? (
                <Card className="p-12 text-center">
                  <GraduationCap className="h-16 w-16 mx-auto text-[#D4A843] mb-4" />
                  <h3 className="font-serif text-xl mb-2 text-foreground">Your journey starts here</h3>
                  <p className="text-muted-foreground mb-4">Ready to add your first application?</p>
                  <Button
                    onClick={() => setShowAddModal(true)}
                    className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E]"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Application
                  </Button>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredApplications.map((app, index) => {
                    const { completed, total } = calculateProgress(app.checklist)
                    const progressPercent = total > 0 ? (completed / total) * 100 : 0
                    const daysUntil = getDaysUntil(app.deadline)
                    
                    return (
                      <Card
                        key={app.id}
                        className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                        style={{ animationDelay: `${index * 100}ms` }}
                        onClick={() => setSelectedApp(app)}
                      >
<CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center overflow-hidden shrink-0">
                      {app.logo ? (
                        <img 
                          src={app.logo} 
                          alt={`${app.university} logo`}
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <span className="font-serif text-xl text-[#0F1A2E]">{app.university[0]}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">{app.university}</h3>
                      <p className="text-sm text-muted-foreground truncate">{app.program}</p>
                    </div>
                  </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Badge className={getStatusColor(app.status as ApplicationStatus)}>
                                {app.status}
                              </Badge>
                              <div className="text-right">
                                <p className="text-xs text-muted-foreground">Deadline</p>
                                <p className={`text-sm font-medium ${daysUntil <= 7 && daysUntil > 0 ? "text-red-500" : "text-foreground"}`}>
                                  {new Date(app.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                </p>
                              </div>
                            </div>
                            
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="text-foreground">{completed}/{total} items</span>
                              </div>
                              <Progress value={progressPercent} className="h-2" />
                            </div>
                            
                            <div className="flex gap-2">
                              {!app.greRequired && (
                                <Badge variant="outline" className="text-xs">
                                  <FirstGenTooltip term="GRE">GRE</FirstGenTooltip> Optional
                                </Badge>
                              )}
                              {app.feeWaiverAvailable && (
                                <Badge variant="outline" className="text-xs text-[#7A9E7E]">
                                  Fee Waiver
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Professor Match */}
          {activeSection === "professors" && (
            <div className={`space-y-6 animate-in fade-in duration-500 ${searchBusy && !professorMatchLoading ? "opacity-60 pointer-events-none" : ""}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl text-foreground">Professor Match</h1>
                  <p className="text-muted-foreground">Find professors whose research aligns with your interests</p>
                </div>
                <Button
                  type="button"
                  className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E] shrink-0 disabled:opacity-50"
                  disabled={
                    searchBusy ||
                    professorMatchLoading ||
                    profile.researchInterests.length === 0
                  }
                  onClick={() => runProfessorMatch()}
                >
                  {professorMatchLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Searching…
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Find Matches
                    </>
                  )}
                </Button>
              </div>

              {/* Research Interests */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Your Research Interests</CardTitle>
                  <CardDescription>Add or edit your interests to improve matching</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {profile.researchInterests.map((interest, index) => (
                      <Badge
                        key={index}
                        className="bg-[#D4A843]/20 text-[#D4A843] hover:bg-[#D4A843]/30 px-3 py-1"
                      >
                        {interest}
                        <button
                          type="button"
                          disabled={searchBusy}
                          onClick={() => {
                            setProfile((prev) => ({
                              ...prev,
                              researchInterests: prev.researchInterests.filter((_, i) => i !== index),
                            }))
                          }}
                          className="ml-2 hover:text-red-500 disabled:opacity-50"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Input
                      placeholder="Add interest and press Enter"
                      value={newInterestInput}
                      disabled={searchBusy}
                      onChange={(e) => setNewInterestInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault()
                          const v = newInterestInput.trim()
                          if (v) {
                            setProfile((prev) => ({
                              ...prev,
                              researchInterests: [...prev.researchInterests, v],
                            }))
                            setNewInterestInput("")
                          }
                        }
                      }}
                      className="max-w-md"
                    />
                  </div>
                </CardContent>
              </Card>

              {professorMatchError && (
                <p className="text-sm text-red-600 dark:text-red-400 text-center">
                  {professorMatchError}
                </p>
              )}

              {/* Matched Professors */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {professorMatchLoading
                      ? "Finding professors…"
                      : `${professorList.length} professor${professorList.length === 1 ? "" : "s"} matched`}
                  </span>
                </div>

                {professorMatchLoading && (
                  <div className="grid gap-4">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <Card key={i} className="overflow-hidden">
                        <CardContent className="p-6 space-y-4 animate-pulse">
                          <div className="flex gap-4">
                            <div className="w-16 h-16 rounded-full bg-muted" />
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-muted rounded w-1/2" />
                              <div className="h-3 bg-muted rounded w-1/3" />
                              <div className="h-3 bg-muted rounded w-2/3" />
                            </div>
                            <div className="w-14 h-14 rounded-full bg-muted" />
                          </div>
                          <div className="h-12 bg-muted rounded" />
                          <div className="flex gap-2">
                            <div className="h-6 w-20 bg-muted rounded" />
                            <div className="h-6 w-24 bg-muted rounded" />
                            <div className="h-6 w-16 bg-muted rounded" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
                
                {!professorMatchLoading &&
                  professorList.map((professor, index) => (
                  <Card
                    key={String(professor.id)}
                    className="animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0F1A2E] to-[#1a2a44] flex items-center justify-center text-white font-serif text-xl">
                            {professor.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-lg text-foreground">{professor.name}</h3>
                            <p className="text-sm text-muted-foreground">{professor.title}</p>
                            <p className="text-sm text-muted-foreground">{professor.university} • {professor.department}</p>
                            {professor.faculty_url && (
                              <a
                                href={professor.faculty_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4A843] hover:underline inline-flex items-center gap-1 mt-1"
                              >
                                Faculty page
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="text-center">
                            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold ${
                              professor.matchScore >= 90 ? "bg-[#7A9E7E]/20 text-[#7A9E7E]" :
                              professor.matchScore >= 80 ? "bg-[#D4A843]/20 text-[#D4A843]" :
                              "bg-muted text-muted-foreground"
                            }`}>
                              {professor.matchScore}%
                            </div>
                            <span className="text-xs text-muted-foreground">Match</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <p className="text-sm text-foreground">{professor.summary}</p>
                        {professor.why_match && (
                          <p className="text-sm text-muted-foreground mt-2 italic">{professor.why_match}</p>
                        )}
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-2">
                        {professor.keywords.map((keyword, i) => {
                          const isMatch = profile.researchInterests.some(
                            interest => keyword.toLowerCase().includes(interest.toLowerCase()) ||
                            interest.toLowerCase().includes(keyword.toLowerCase())
                          )
                          return (
                            <Badge
                              key={i}
                              variant="outline"
                              className={isMatch ? "bg-[#D4A843]/10 border-[#D4A843] text-[#D4A843]" : ""}
                            >
                              {keyword}
                            </Badge>
                          )
                        })}
                        {professor.matched_keywords?.map((keyword, i) => (
                          <Badge key={`m-${i}`} variant="secondary" className="text-xs">
                            Match: {keyword}
                          </Badge>
                        ))}
                      </div>

                      <Accordion type="single" collapsible className="mt-4">
                        <AccordionItem value="publications" className="border-none">
                          <AccordionTrigger className="text-sm py-2">
                            Recent Publications
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2">
                              {professor.publications.map((pub, i) => (
                                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <ExternalLink className="h-3 w-3 mt-1 flex-shrink-0" />
                                  {pub}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      
                      <div className="mt-4">
                        <Button
                          onClick={() => {
                            setSelectedProfessor(professor)
                            setShowEmailModal(true)
                          }}
                          variant="outline"
                          disabled={searchBusy}
                          className="w-full sm:w-auto border-[#D4A843] text-[#D4A843] hover:bg-[#D4A843]/10 disabled:opacity-50"
                        >
                          <Mail className="h-4 w-4 mr-2" />
                          Email Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {!professorMatchLoading && professorList.length === 0 && !professorMatchError && (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Add your research interests in your profile, then click <strong>Find Matches</strong>
                  </p>
                )}

                <p className="text-xs text-muted-foreground text-center italic">
                  Match scores are based on keyword and publication analysis. Always read a professor&apos;s recent work before reaching out.
                </p>
              </div>
            </div>
          )}

          {/* Resources */}
          {activeSection === "resources" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div>
                <h1 className="font-serif text-3xl text-foreground">Resources & Guides</h1>
                <p className="text-muted-foreground">Everything you need to navigate your graduate school journey</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockResources.map((resource, index) => (
                  <Card
                    key={resource.id}
                    className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => setSelectedResource(resource)}
                  >
                    <CardContent className="p-6">
                      <div className="text-4xl mb-4">{resource.icon}</div>
                      <h3 className="font-serif text-lg font-medium mb-2 text-foreground">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {resource.readTime}
                        </Badge>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Profile */}
          {activeSection === "profile" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div>
                <h1 className="font-serif text-3xl text-foreground">My Profile</h1>
                <p className="text-muted-foreground">Manage your information and preferences</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Personal Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profile.firstName}
                          onChange={(e) => setProfile(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profile.lastName}
                          onChange={(e) => setProfile(prev => ({ ...prev, lastName: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="undergrad">Undergraduate Institution</Label>
                      <Input
                        id="undergrad"
                        value={profile.undergrad}
                        onChange={(e) => setProfile(prev => ({ ...prev, undergrad: e.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="major">Major</Label>
                        <Input
                          id="major"
                          value={profile.major}
                          onChange={(e) => setProfile(prev => ({ ...prev, major: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gpa">GPA (Optional)</Label>
                        <Input
                          id="gpa"
                          value={profile.gpa}
                          onChange={(e) => setProfile(prev => ({ ...prev, gpa: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gradYear">Graduation Year</Label>
                      <Input
                        id="gradYear"
                        value={profile.gradYear}
                        onChange={(e) => setProfile(prev => ({ ...prev, gradYear: e.target.value }))}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Preferences */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif">Academic Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Target Degree</Label>
                        <Select
                          value={profile.targetDegree}
                          onValueChange={(value) => setProfile(prev => ({ ...prev, targetDegree: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="MS">Master&apos;s (MS)</SelectItem>
                            <SelectItem value="PhD">Doctorate (PhD)</SelectItem>
                            <SelectItem value="Both">Both MS and PhD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Research Interests</Label>
                        <div className="flex flex-wrap gap-2">
                          {profile.researchInterests.map((interest, index) => (
                            <Badge
                              key={index}
                              className="bg-[#D4A843]/20 text-[#D4A843] hover:bg-[#D4A843]/30 px-3 py-1"
                            >
                              {interest}
                              <button
                                onClick={() => {
                                  setProfile(prev => ({
                                    ...prev,
                                    researchInterests: prev.researchInterests.filter((_, i) => i !== index)
                                  }))
                                }}
                                className="ml-2 hover:text-red-500"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                        <div className="flex items-center gap-3">
                          <GraduationCap className="h-5 w-5 text-[#D4A843]" />
                          <div>
                            <p className="font-medium text-foreground">First-Generation Student</p>
                            <p className="text-sm text-muted-foreground">
                              Enable additional tips and resources
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={profile.isFirstGen}
                          onCheckedChange={(checked) => setProfile(prev => ({ ...prev, isFirstGen: checked }))}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif">Notification Preferences</CardTitle>
                      <CardDescription>When should we remind you about deadlines?</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { key: "oneMonth", label: "1 month before" },
                        { key: "twoWeeks", label: "2 weeks before" },
                        { key: "oneWeek", label: "1 week before" },
                        { key: "threeDays", label: "3 days before" }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <span className="text-sm text-foreground">{item.label}</span>
                          <Switch
                            checked={profile.notifications[item.key as keyof typeof profile.notifications]}
                            onCheckedChange={(checked) => 
                              setProfile(prev => ({
                                ...prev,
                                notifications: { ...prev.notifications, [item.key]: checked }
                              }))
                            }
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Discover Programs Modal */}
      <Dialog
        open={showDiscoverModal}
        onOpenChange={(open) => {
          setShowDiscoverModal(open)
          if (!open) {
            setDiscoverError(null)
            if (!discoverLoading) setDiscoveredPrograms([])
          }
        }}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif">Discover Programs</DialogTitle>
            <DialogDescription>
              Search for graduate programs that match your interests
            </DialogDescription>
          </DialogHeader>

          <div className={`space-y-4 ${searchBusy && !discoverLoading ? "opacity-50 pointer-events-none" : ""}`}>
            <div className="space-y-2">
              <Label>Fields of interest</Label>
              <Input
                placeholder="Type a field and press Enter"
                value={discoverTagInput}
                disabled={discoverLoading || searchBusy}
                onChange={(e) => setDiscoverTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    const v = discoverTagInput.trim()
                    if (v) {
                      setDiscoverTags((t) => [...t, v])
                      setDiscoverTagInput("")
                    }
                  }
                }}
                className="border-[#D4A843]/40"
              />
              <div className="flex flex-wrap gap-2 min-h-[32px]">
                {discoverTags.map((tag, i) => (
                  <Badge
                    key={`${tag}-${i}`}
                    className="bg-[#D4A843]/25 text-[#0F1A2E] dark:text-[#D4A843] border border-[#D4A843]/40 px-3 py-1"
                  >
                    {tag}
                    <button
                      type="button"
                      disabled={discoverLoading}
                      onClick={() =>
                        setDiscoverTags((t) => t.filter((_, j) => j !== i))
                      }
                      className="ml-2 hover:text-red-500 disabled:opacity-50"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                For best results, start broad and get specific
              </p>
            </div>

            <div className="space-y-2">
              <Label>Degree type</Label>
              <Select
                value={discoverDegree}
                disabled={discoverLoading || searchBusy}
                onValueChange={(v) => setDiscoverDegree(v as "PhD" | "MS")}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PhD">PhD</SelectItem>
                  <SelectItem value="MS">MS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {discoverError && (
              <p className="text-sm text-red-600 dark:text-red-400">{discoverError}</p>
            )}

            <Button
              type="button"
              className="w-full bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E] disabled:opacity-50"
              disabled={
                discoverLoading || discoverTags.length === 0 || searchBusy
              }
              onClick={async () => {
                setDiscoverError(null)
                setDiscoverLoading(true)
                setDiscoveredPrograms([])
                try {
                  const res = await fetch("/api/programs/discover", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      fields: discoverTags,
                      degreeType: discoverDegree,
                      count: 3,
                    }),
                  })
                  const data = await res.json().catch(() => ({}))
                  if (!res.ok) {
                    throw new Error(
                      typeof data.error === "string"
                        ? data.error
                        : "Search failed. Please try again."
                    )
                  }
                  const programs = Array.isArray(data.programs)
                    ? data.programs
                    : []
                  setDiscoveredPrograms(programs as DiscoveredProgram[])
                } catch (err) {
                  setDiscoverError(
                    err instanceof Error
                      ? err.message
                      : "Something went wrong. Please try again."
                  )
                  setDiscoveredPrograms([])
                } finally {
                  setDiscoverLoading(false)
                }
              }}
            >
              {discoverLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Searching…
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Search Programs
                </>
              )}
            </Button>
          </div>

          {discoverLoading && (
            <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-[#D4A843]" />
              <p className="text-sm text-muted-foreground max-w-sm">
                Searching programs… this takes about 30 seconds
              </p>
            </div>
          )}

          {!discoverLoading && discoveredPrograms.length > 0 && (
            <div className="space-y-4 pt-2">
              <h4 className="font-medium text-foreground">Results</h4>
              {discoveredPrograms.map((p, idx) => (
                <Card key={idx} className="border-[#D4A843]/20">
                  <CardContent className="p-4 space-y-3 text-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <Badge variant="outline" className="mb-1">
                          #{p.rank ?? idx + 1}
                        </Badge>
                        <h3 className="font-serif text-lg text-foreground">
                          {p.university_name ?? "University"}
                        </h3>
                        <p className="text-muted-foreground">
                          {p.program_name ?? "Program"}
                        </p>
                      </div>
                      {p.program_url && (
                        <a
                          href={p.program_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#D4A843] hover:underline inline-flex items-center gap-1 text-xs"
                        >
                          Program page
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 text-xs">
                      <p>
                        <span className="text-muted-foreground">Deadline: </span>
                        <span className="text-foreground">
                          {p.deadline ?? "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">GRE: </span>
                        <span className="text-foreground">
                          {typeof p.gre_required === "boolean"
                            ? p.gre_required
                              ? "Required"
                              : "Not required"
                            : "—"}
                          {p.gre_note ? ` — ${p.gre_note}` : ""}
                        </span>
                      </p>
                    </div>
                    {p.funding_info && (
                      <p>
                        <span className="text-muted-foreground">Funding: </span>
                        <span className="text-foreground">{p.funding_info}</span>
                      </p>
                    )}
                    {p.faculty_highlights && p.faculty_highlights.length > 0 && (
                      <div>
                        <span className="text-muted-foreground text-xs">
                          Faculty highlights
                        </span>
                        <ul className="mt-1 space-y-1 list-disc list-inside text-xs text-foreground">
                          {p.faculty_highlights.slice(0, 4).map((f, fi) => (
                            <li key={fi}>
                              <span className="font-medium">{f.name}</span>
                              {f.research_area
                                ? ` — ${f.research_area}`
                                : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      className="w-full bg-[#0F1A2E] text-white hover:bg-[#1a2a44] dark:bg-[#D4A843] dark:text-[#0F1A2E]"
                      disabled={searchBusy}
                      onClick={() => {
                        setAddFormUniversity(p.university_name ?? "")
                        setAddFormProgram(
                          programFieldFromLabel(
                            p.program_name ?? "",
                            discoverDegree
                          )
                        )
                        setAddFormDegree(discoverDegree)
                        setAddFormDeadline(deadlineToDateInput(p.deadline))
                        setAddFormNotes("")
                        setAddFormProgramUrl(
                          typeof p.program_url === "string"
                            ? p.program_url.trim()
                            : ""
                        )
                        setShowDiscoverModal(false)
                        setShowAddModal(true)
                      }}
                    >
                      Add to My Applications
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Application Detail Modal */}
      <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedApp && (
            <>
<DialogHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white border border-border flex items-center justify-center overflow-hidden shrink-0">
                      {selectedApp.logo ? (
                        <img 
                          src={selectedApp.logo} 
                          alt={`${selectedApp.university} logo`}
                          className="w-10 h-10 object-contain"
                        />
                      ) : (
                        <span className="font-serif text-2xl text-[#0F1A2E]">{selectedApp.university[0]}</span>
                      )}
                    </div>
                    <div>
                      <DialogTitle className="font-serif text-xl">{selectedApp.university}</DialogTitle>
                      <DialogDescription>{selectedApp.program}</DialogDescription>
                    </div>
                  </div>
                  </DialogHeader>
              
              <div className="space-y-6 py-4">
                {/* Status & Deadline */}
                <div className="flex items-center justify-between">
                  <Badge className={getStatusColor(selectedApp.status as ApplicationStatus)}>
                    {selectedApp.status}
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Deadline</p>
                    <p className="font-medium text-foreground">
                      {new Date(selectedApp.deadline).toLocaleDateString("en-US", { 
                        weekday: "long",
                        year: "numeric", 
                        month: "long", 
                        day: "numeric" 
                      })}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex gap-2">
                  {!selectedApp.greRequired && (
                    <Badge variant="outline" className="text-[#7A9E7E]">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      <FirstGenTooltip term="GRE">GRE</FirstGenTooltip> Not Required
                    </Badge>
                  )}
                  {selectedApp.feeWaiverAvailable && (
                    <Badge variant="outline" className="text-[#7A9E7E]">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Fee Waiver Available
                    </Badge>
                  )}
                </div>

                {selectedApp.programUrl ? (
                  <Button
                    asChild
                    variant="outline"
                    className="border-[#D4A843] text-[#D4A843] hover:bg-[#D4A843]/10"
                  >
                    <a
                      href={selectedApp.programUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Admissions Website
                    </a>
                  </Button>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Admissions page not found — search for it on the university&apos;s website.
                  </p>
                )}

                {/* Checklist */}
                <div className={searchBusy ? "opacity-50 pointer-events-none" : ""}>
                  <h4 className="font-medium mb-3 text-foreground">Application Checklist</h4>
                  <div className="space-y-2">
                    {[
                      { key: "sop", label: "Statement of Purpose", term: "SOP" },
                      { key: "cv", label: "CV / Resume", term: "CV" },
                      { key: "transcripts", label: "Transcripts (Official)" },
                      { key: "lor1", label: "Letter of Recommendation 1" },
                      { key: "lor2", label: "Letter of Recommendation 2" },
                      { key: "lor3", label: "Letter of Recommendation 3" },
                      { key: "gre", label: "GRE Scores", term: "GRE" },
                      { key: "fee", label: "Application Fee / Fee Waiver" },
                      { key: "writing", label: "Writing Sample" },
                      { key: "diversity", label: "Diversity Statement" }
                    ].map((item) => {
                      const value = selectedApp.checklist[item.key as keyof typeof selectedApp.checklist]
                      if (value === "not_required") {
                        return (
                          <div key={item.key} className="flex items-center gap-3 text-muted-foreground">
                            <div className="w-5 h-5 rounded border border-dashed border-muted-foreground/30 flex items-center justify-center text-xs">
                              —
                            </div>
                            <span className="text-sm line-through">
                              {item.term ? <FirstGenTooltip term={item.term}>{item.label}</FirstGenTooltip> : item.label}
                            </span>
                            <span className="text-xs">(Not Required)</span>
                          </div>
                        )
                      }
                      return (
                        <div 
                          key={item.key} 
                          className="flex items-center gap-3 cursor-pointer hover:bg-secondary/50 p-1 rounded"
                          onClick={() => {
                            setSelectedApp(prev => prev ? {
                              ...prev,
                              checklist: {
                                ...prev.checklist,
                                [item.key]: !value
                              }
                            } : null)
                            setApplications(apps => apps.map(app => 
                              app.id === selectedApp.id 
                                ? { ...app, checklist: { ...app.checklist, [item.key]: !value } }
                                : app
                            ))
                          }}
                        >
                          <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                            value ? "bg-[#7A9E7E] border-[#7A9E7E]" : "border-muted-foreground/30"
                          }`}>
                            {value && <CheckCircle2 className="h-4 w-4 text-white" />}
                          </div>
                          <span className={`text-sm ${value ? "line-through text-muted-foreground" : "text-foreground"}`}>
                            {item.term ? <FirstGenTooltip term={item.term}>{item.label}</FirstGenTooltip> : item.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {selectedApp.aiChecklist && selectedApp.aiChecklist.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-3 text-foreground flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#D4A843]" />
                      AI checklist (for this program)
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">
                      Generated from your program details. Verify with the official site.
                    </p>
                    <ul className="space-y-3">
                      {selectedApp.aiChecklist
                        .slice()
                        .sort(
                          (a, b) =>
                            (a.sort_order ?? 0) - (b.sort_order ?? 0)
                        )
                        .map((item, i) => (
                          <li
                            key={i}
                            className="rounded-lg border border-[#D4A843]/25 bg-[#D4A843]/5 p-3 text-sm"
                          >
                            <div className="font-medium text-foreground flex flex-wrap items-center gap-2">
                              {item.title}
                              {item.is_optional && (
                                <Badge variant="outline" className="text-xs">
                                  Optional
                                </Badge>
                              )}
                              {item.category && (
                                <span className="text-xs text-muted-foreground font-normal">
                                  {item.category}
                                </span>
                              )}
                            </div>
                            <p className="text-muted-foreground mt-1">{item.description}</p>
                            {item.suggested_start_offset_days != null && (
                              <p className="text-xs text-muted-foreground mt-2">
                                Start ~{item.suggested_start_offset_days} days before the deadline
                              </p>
                            )}
                          </li>
                        ))}
                    </ul>
                    {selectedApp.aiTips && selectedApp.aiTips.length > 0 && (
                      <div className="mt-4 p-3 rounded-lg bg-secondary/50 text-sm">
                        <p className="font-medium text-foreground mb-2">Tips</p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                          {selectedApp.aiTips.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Suggested Timeline */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2 text-foreground">
                    <CalendarIcon className="h-4 w-4 text-[#D4A843]" />
                    Suggested Timeline
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-secondary/50 rounded">
                      <span className="text-foreground">Start <FirstGenTooltip term="SOP">SOP</FirstGenTooltip> draft</span>
                      <span className="text-muted-foreground">8 weeks before deadline</span>
                    </div>
                    <div className="flex justify-between p-2 bg-secondary/50 rounded">
                      <span className="text-foreground">Request recommendation letters</span>
                      <span className="text-muted-foreground">6 weeks before deadline</span>
                    </div>
                    <div className="flex justify-between p-2 bg-secondary/50 rounded">
                      <span className="text-foreground">Finalize <FirstGenTooltip term="SOP">SOP</FirstGenTooltip></span>
                      <span className="text-muted-foreground">3 weeks before deadline</span>
                    </div>
                    <div className="flex justify-between p-2 bg-secondary/50 rounded">
                      <span className="text-foreground">Submit application</span>
                      <span className="text-muted-foreground">1 week before deadline</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h4 className="font-medium mb-2 text-foreground">Notes</h4>
                  <Textarea
                    value={selectedApp.notes}
                    disabled={searchBusy}
                    onChange={(e) => {
                      setSelectedApp(prev => prev ? { ...prev, notes: e.target.value } : null)
                      setApplications(apps => apps.map(app => 
                        app.id === selectedApp.id ? { ...app, notes: e.target.value } : app
                      ))
                    }}
                    placeholder="Add notes about this application..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedApp(null)}>
                  Close
                </Button>
                <Select
                  value={selectedApp.status}
                  disabled={searchBusy}
                  onValueChange={(value) => {
                    setSelectedApp(prev => prev ? { ...prev, status: value } : null)
                    setApplications(apps => apps.map(app => 
                      app.id === selectedApp.id ? { ...app, status: value } : app
                    ))
                  }}
                >
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Not Started">Not Started</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Submitted">Submitted</SelectItem>
                    <SelectItem value="Accepted">Accepted</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                    <SelectItem value="Waitlisted">Waitlisted</SelectItem>
                  </SelectContent>
                </Select>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Application Modal */}
      <Dialog
        open={showAddModal}
        onOpenChange={(open) => {
          setShowAddModal(open)
          if (!open && !addApplicationSubmitting) {
            setAddFormUniversity("")
            setAddFormProgram("")
            setAddFormDegree("PhD")
            setAddFormDeadline("")
            setAddFormNotes("")
            setAddFormProgramUrl("")
          }
        }}
      >
        <DialogContent className={addApplicationSubmitting ? "pointer-events-none opacity-70" : ""}>
          <DialogHeader>
            <DialogTitle className="font-serif">Add New Application</DialogTitle>
            <DialogDescription>Track a new graduate school application</DialogDescription>
          </DialogHeader>

          {addApplicationSubmitting && (
            <div className="flex items-center gap-3 py-2 text-sm text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin text-[#D4A843]" />
              Generating your personalized checklist…
            </div>
          )}
          
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              if (addApplicationSubmitting || searchBusy) return
              const university = addFormUniversity.trim()
              const programField = addFormProgram.trim()
              if (!university || !programField || !addFormDeadline) return
              const programFull = `${addFormDegree} in ${programField}`
              const newId =
                applications.reduce((m, a) => Math.max(m, a.id), 0) + 1
              const newApp: Application = {
                id: newId,
                university,
                logo: "",
                program: programFull,
                deadline: addFormDeadline,
                status: "Not Started",
                checklist: {
                  sop: false,
                  cv: false,
                  transcripts: false,
                  lor1: false,
                  lor2: false,
                  lor3: false,
                  gre: "not_required",
                  fee: false,
                  writing: false,
                  diversity: false
                },
                notes: addFormNotes,
                greRequired: false,
                feeWaiverAvailable: true,
                aiChecklist: null,
                ...(addFormProgramUrl.trim()
                  ? { programUrl: addFormProgramUrl.trim() }
                  : {})
              }
              setApplications((prev) => [...prev, newApp])
              setAddApplicationSubmitting(true)
              try {
                const res = await fetch("/api/checklist/generate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    university,
                    program: programFull,
                    degreeType: addFormDegree,
                    deadline: addFormDeadline,
                  }),
                })
                const data = await res.json().catch(() => ({}))
                if (res.ok) {
                  const checklist = Array.isArray(data.checklist)
                    ? (data.checklist as AiGeneratedChecklistItem[])
                    : null
                  const tips = Array.isArray(data.tips)
                    ? (data.tips as string[])
                    : undefined
                  const programUrlFromApi =
                    typeof data.program_url === "string" &&
                    data.program_url.trim()
                      ? data.program_url.trim()
                      : undefined
                  setApplications((prev) =>
                    prev.map((a) =>
                      a.id === newId
                        ? {
                            ...a,
                            aiChecklist: checklist,
                            aiTips: tips,
                            ...(programUrlFromApi
                              ? { programUrl: programUrlFromApi }
                              : {}),
                          }
                        : a
                    )
                  )
                }
              } catch {
                /* keep default checklist */
              } finally {
                setAddApplicationSubmitting(false)
                setShowAddModal(false)
                setAddFormUniversity("")
                setAddFormProgram("")
                setAddFormDegree("PhD")
                setAddFormDeadline("")
                setAddFormNotes("")
                setAddFormProgramUrl("")
              }
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="university">University</Label>
              <Input
                id="university"
                placeholder="e.g., Stanford University"
                required
                value={addFormUniversity}
                disabled={addApplicationSubmitting || searchBusy}
                onChange={(e) => setAddFormUniversity(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="program">Program</Label>
                <Input
                  id="program"
                  placeholder="e.g., Computer Science"
                  required
                  value={addFormProgram}
                  disabled={addApplicationSubmitting || searchBusy}
                  onChange={(e) => setAddFormProgram(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">Degree Type</Label>
                <Select
                  value={addFormDegree}
                  disabled={addApplicationSubmitting || searchBusy}
                  onValueChange={setAddFormDegree}
                >
                  <SelectTrigger id="degree">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PhD">PhD</SelectItem>
                    <SelectItem value="MS">MS</SelectItem>
                    <SelectItem value="MA">MA</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                required
                value={addFormDeadline}
                disabled={addApplicationSubmitting || searchBusy}
                onChange={(e) => setAddFormDeadline(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any initial notes about this application..."
                value={addFormNotes}
                disabled={addApplicationSubmitting || searchBusy}
                onChange={(e) => setAddFormNotes(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={addApplicationSubmitting}
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={addApplicationSubmitting || searchBusy}
                className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E] disabled:opacity-50"
              >
                {addApplicationSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Working…
                  </>
                ) : (
                  "Add Application"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Email Template Modal */}
      <Dialog open={showEmailModal} onOpenChange={setShowEmailModal}>
        <DialogContent className="max-w-2xl">
          {selectedProfessor && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif">Email Template for {selectedProfessor.name}</DialogTitle>
                <DialogDescription>Customize this template before sending</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="p-4 bg-[#D4A843]/10 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Info className="h-4 w-4 text-[#D4A843] mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-[#D4A843]">Tips for cold-emailing professors</p>
                      <ul className="text-muted-foreground mt-1 space-y-1">
                        <li>• Be specific about which paper or project interests you</li>
                        <li>• Keep it concise (under 200 words)</li>
                        <li>• Don&apos;t attach your CV unless asked</li>
                        <li>• Send during business hours (their timezone)</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input 
                    defaultValue={`Prospective ${profile.targetDegree} Student - ${profile.researchInterests[0] ?? "your research area"}`}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Email Body</Label>
                  <Textarea
                    className="min-h-[250px] font-mono text-sm"
                    defaultValue={`Dear Professor ${selectedProfessor.name.split(" ").slice(1).join(" ")},

I am a ${profile.gradYear} graduate from ${profile.undergrad}, and I am applying to the ${selectedProfessor.department} ${profile.targetDegree} program at ${selectedProfessor.university} for Fall 2027.

I have been reading your work on [SPECIFIC PAPER/PROJECT], and I am particularly interested in [SPECIFIC ASPECT THAT EXCITES YOU].

In my undergraduate research with [YOUR ADVISOR], I worked on [BRIEF DESCRIPTION OF YOUR RESEARCH]. I see exciting connections between my work and your research in [AREA OF OVERLAP].

I wanted to reach out to ask if you are taking students and if your lab might be a good fit for my interests in ${profile.researchInterests.slice(0, 2).join(" and ") || "your research interests"}.

Thank you for your time.

Best regards,
${profile.firstName} ${profile.lastName}
${profile.email}`}
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowEmailModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-[#D4A843] hover:bg-[#c49a3d] text-[#0F1A2E]"
                  onClick={() => {
                    // In a real app, this would copy to clipboard
                    setShowEmailModal(false)
                  }}
                >
                  Copy to Clipboard
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Resource Detail Modal */}
      <Dialog open={!!selectedResource} onOpenChange={() => setSelectedResource(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedResource && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{selectedResource.icon}</span>
                  <div>
                    <DialogTitle className="font-serif text-xl">{selectedResource.title}</DialogTitle>
                    <DialogDescription>{selectedResource.readTime}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="prose prose-sm dark:prose-invert max-w-none py-4">
                {selectedResource.content.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    return <h3 key={i} className="font-serif text-lg font-medium mt-6 mb-2 text-foreground">{paragraph.replace(/\*\*/g, "")}</h3>
                  }
                  if (paragraph.startsWith("- ")) {
                    return (
                      <ul key={i} className="list-disc list-inside space-y-1 text-foreground">
                        {paragraph.split("\n").map((item, j) => (
                          <li key={j}>{item.replace("- ", "")}</li>
                        ))}
                      </ul>
                    )
                  }
                  return <p key={i} className="text-foreground">{paragraph}</p>
                })}
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedResource(null)}>
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
