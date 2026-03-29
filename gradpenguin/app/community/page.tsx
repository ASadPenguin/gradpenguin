"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  MessageSquare,
  Award,
  Heart,
  DollarSign,
  ThumbsUp,
  Bookmark,
  BookmarkCheck,
  Pin,
  Plus,
  Search,
  Star,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeft,
  Sun,
  Moon,
  GraduationCap
} from "lucide-react"

// Tooltip terms for first-gen students
const termDefinitions: Record<string, string> = {
  "SOP": "Statement of Purpose — a written essay explaining your research interests and why you're applying to this program.",
  "DGS": "Director of Graduate Studies — the faculty member who oversees the graduate program.",
  "REU": "Research Experience for Undergraduates — a summer research program, often funded by NSF.",
  "REUs": "Research Experience for Undergraduates — summer research programs, often funded by NSF.",
  "stipend": "A regular payment to graduate students — like a salary for doing research or teaching.",
  "qualifying exam": "An exam PhD students take (usually in year 2-3) to prove they're ready to do independent research. Stressful but survivable.",
  "qualifying exams": "Exams PhD students take (usually in year 2-3) to prove they're ready to do independent research. Stressful but survivable."
}

// Helper to render text with tooltips for defined terms
function TextWithTooltips({ text }: { text: string }) {
  const terms = Object.keys(termDefinitions)
  const regex = new RegExp(`\\b(${terms.join("|")})\\b`, "gi")
  const parts = text.split(regex)
  
  return (
    <>
      {parts.map((part, i) => {
        const lowerPart = part.toLowerCase()
        const matchedTerm = terms.find(t => t.toLowerCase() === lowerPart)
        if (matchedTerm) {
          return (
            <Tooltip key={i}>
              <TooltipTrigger asChild>
                <span className="underline decoration-dotted decoration-[#D4A843] cursor-help">{part}</span>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-sm">{termDefinitions[matchedTerm]}</p>
              </TooltipContent>
            </Tooltip>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

// Category data
const categories = [
  { id: "all", label: "All Posts", icon: null },
  { id: "ask", label: "Ask a Grad Student", icon: MessageSquare },
  { id: "advice", label: "Application Advice", icon: Award },
  { id: "firstgen", label: "First-Gen Corner", icon: Heart },
  { id: "funding", label: "Funding & Fees", icon: DollarSign }
]

type ForumReply = {
  id: number
  author: { name: string; initial: string; color: string }
  role: string
  institution?: string
  department?: string
  isFirstGen?: boolean
  isVerified?: boolean
  timestamp: string
  body: string
  upvotes: number
  upvoted?: boolean
}

type ForumPost = {
  id: number
  title: string
  category: string
  author: { name: string; initial: string; color: string }
  role: string
  isFirstGen: boolean
  timestamp: string
  body: string
  upvotes: number
  upvoted?: boolean
  bookmarked: boolean
  tags: string[]
  pinned: boolean
  replies: ForumReply[]
  institution?: string
  department?: string
}

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState<"forum" | "reviews">("forum")
  const [darkMode, setDarkMode] = useState(false)
  
  // Forum state
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [forumPosts, setForumPosts] = useState<any[]>([])
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null)
  const [newPostOpen, setNewPostOpen] = useState(false)
  const [newPost, setNewPost] = useState({ title: "", category: "ask", body: "", tags: "", anonymous: true })
  
  // Reviews state
  const [programReviews, setProgramReviews] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [degreeFilter, setDegreeFilter] = useState("all")
  const [sortBy, setSortBy] = useState("helpful")
  const [expandedReview, setExpandedReview] = useState<number | null>(null)
  const [expandedProsConsId, setExpandedProsConsId] = useState<number | null>(null)
  const [newReviewOpen, setNewReviewOpen] = useState(false)
  const [reviewStep, setReviewStep] = useState(1)
  const [newReview, setNewReview] = useState({
    university: "",
    program: "",
    degreeType: "PhD",
    year: "1st Year",
    isFirstGen: true,
    ratings: { advisor: 0, funding: 0, firstGen: 0, workLife: 0, community: 0 },
    body: "",
    pros: "",
    cons: "",
    stipendMin: "",
    stipendMax: "",
    fundingGuaranteed: false,
    teachingRequired: false,
    teachingNote: ""
  })

  // Animation state
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setSelectedPost((prev) => {
      if (!prev) return null
      const fresh = forumPosts.find((p) => p.id === prev.id)
      return fresh ?? prev
    })
  }, [forumPosts])

  // Filter posts
  const filteredPosts = forumPosts
    .filter(p => selectedCategory === "all" || p.category === selectedCategory)
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      return 0
    })

  // Filter reviews
  const filteredReviews = programReviews
    .filter(r => {
      const matchesSearch = searchQuery === "" || 
        r.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.program.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesDegree = degreeFilter === "all" || r.program.toLowerCase().includes(degreeFilter.toLowerCase())
      return matchesSearch && matchesDegree
    })
    .sort((a, b) => {
      if (sortBy === "helpful") return b.helpfulCount - a.helpfulCount
      if (sortBy === "recent") return 0 // Would sort by date in real app
      if (sortBy === "rating") return b.overallRating - a.overallRating
      return 0
    })

  const handleUpvote = (postId: number) => {
    setForumPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p
        const voted = p.upvoted ?? false
        return {
          ...p,
          upvotes: voted ? p.upvotes - 1 : p.upvotes + 1,
          upvoted: !voted,
        }
      })
    )
  }

  const handleReplyUpvote = (postId: number, replyId: number) => {
    setForumPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p
        return {
          ...p,
          replies: p.replies.map((r: ForumReply) => {
            if (r.id !== replyId) return r
            const voted = r.upvoted ?? false
            return {
              ...r,
              upvotes: voted ? r.upvotes - 1 : r.upvotes + 1,
              upvoted: !voted,
            }
          }),
        }
      })
    )
  }

  const handleBookmark = (postId: number) => {
    setForumPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p
      )
    )
  }

  const handleSubmitNewPost = () => {
    if (!newPost.title.trim() || !newPost.body.trim()) return
    const tagList = newPost.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
    const nextId = Math.max(0, ...forumPosts.map((p) => p.id)) + 1
    const author = newPost.anonymous
      ? { name: "Anonymous", initial: "A", color: "#6B7280" }
      : { name: "You", initial: "Y", color: "#D4A843" }
    const newEntry: ForumPost = {
      id: nextId,
      title: newPost.title.trim(),
      category: newPost.category,
      author,
      role: "Applicant",
      isFirstGen: false,
      timestamp: "Just now",
      body: newPost.body.trim(),
      upvotes: 0,
      upvoted: false,
      bookmarked: false,
      tags: tagList.length ? tagList : ["community"],
      pinned: false,
      replies: [],
    }
    setForumPosts((prev) => [newEntry, ...prev])
    setNewPost({
      title: "",
      category: "ask",
      body: "",
      tags: "",
      anonymous: true,
    })
    setNewPostOpen(false)
  }

  const resetNewReviewForm = () =>
    setNewReview({
      university: "",
      program: "",
      degreeType: "PhD",
      year: "1st Year",
      isFirstGen: true,
      ratings: { advisor: 0, funding: 0, firstGen: 0, workLife: 0, community: 0 },
      body: "",
      pros: "",
      cons: "",
      stipendMin: "",
      stipendMax: "",
      fundingGuaranteed: false,
      teachingRequired: false,
      teachingNote: "",
    })

  const handleSubmitNewReview = () => {
    if (!newReview.university.trim() || !newReview.program.trim() || !newReview.body.trim()) return
    const vals = Object.values(newReview.ratings)
    if (vals.some((v) => v < 1)) return
    const overall =
      vals.reduce((a, b) => a + b, 0) / 5
    const prosArr = newReview.pros
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
    const consArr = newReview.cons
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
    const stipMin = parseInt(newReview.stipendMin, 10)
    const stipMax = parseInt(newReview.stipendMax, 10)
    const uni = newReview.university.trim()
    const nextId = Math.max(0, ...programReviews.map((r) => r.id)) + 1
    let hue = 0
    for (let i = 0; i < uni.length; i++) hue = uni.charCodeAt(i) + ((hue << 5) - hue)
    const universityColor = `hsl(${Math.abs(hue) % 360} 42% 36%)`
    const entry = {
      id: nextId,
      university: uni,
      universityInitial: uni[0]?.toUpperCase() ?? "?",
      universityColor,
      program: `${newReview.degreeType} in ${newReview.program.trim()}`,
      overallRating: Math.round(overall * 10) / 10,
      ratings: { ...newReview.ratings },
      author: "Anonymous",
      year: newReview.year,
      isFirstGen: newReview.isFirstGen,
      date: "Just now",
      body: newReview.body.trim(),
      pros: prosArr.length ? prosArr : ["—"],
      cons: consArr.length ? consArr : ["—"],
      stipendMin: Number.isFinite(stipMin) ? stipMin : 0,
      stipendMax: Number.isFinite(stipMax) ? stipMax : 0,
      fundingGuaranteed: newReview.fundingGuaranteed,
      teachingRequired: newReview.teachingRequired,
      teachingNote: newReview.teachingNote || "—",
      helpfulCount: 0,
    }
    setProgramReviews((prev) => [entry, ...prev])
    resetNewReviewForm()
    setReviewStep(1)
    setNewReviewOpen(false)
  }

  const handleHelpful = (reviewId: number) => {
    setProgramReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r
      )
    )
  }

  const getRoleBadge = (post: ForumPost | ForumReply) => {
    if ("institution" in post && post.institution && post.role === "Faculty") {
      return <Badge className="bg-[#8B7EC8] text-white text-xs">Faculty · {post.institution}</Badge>
    }
    if ("institution" in post && post.institution && post.role === "PhD Student") {
      return (
        <Badge className="bg-[#7A9E7E] text-white text-xs">
          PhD Student · {post.institution}
          {post.department ? ` ${post.department}` : ""}
        </Badge>
      )
    }
    if (post.role === "Applicant") {
      return <Badge className="bg-[#D4A843] text-[#0F1A2E] text-xs">Applicant</Badge>
    }
    return null
  }

  const renderStars = (rating: number, size: "sm" | "md" = "sm") => {
    const sizeClass = size === "sm" ? "h-3 w-3" : "h-4 w-4"
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            className={`${sizeClass} ${i <= rating ? "fill-[#D4A843] text-[#D4A843]" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  const renderClickableStars = (rating: number, onChange: (val: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(i => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i)}
            className="p-0.5 hover:scale-110 transition-transform"
          >
            <Star
              className={`h-6 w-6 ${i <= rating ? "fill-[#D4A843] text-[#D4A843]" : "text-gray-300 hover:text-[#D4A843]"}`}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-[#1a1a1a]" : "bg-[#FAF7F2]"}`}>
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-serif text-lg text-foreground">GradPenguin</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDarkMode(!darkMode)}
                  className="rounded-full"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-8">
          {/* Page Title */}
          <div className={`mb-8 transition-all duration-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <h1 className="font-serif text-4xl text-foreground mb-2">Community</h1>
            <p className="text-muted-foreground">Learn from students who&apos;ve been where you are.</p>
          </div>

          {/* Tab Switcher */}
          <div className="relative mb-8">
            <div className="flex gap-8 border-b border-border">
              <button
                onClick={() => setActiveTab("forum")}
                className={`pb-3 font-medium transition-colors relative ${
                  activeTab === "forum" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Forum
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`pb-3 font-medium transition-colors relative ${
                  activeTab === "reviews" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Program Reviews
              </button>
            </div>
            {/* Animated underline */}
            <div
              className="absolute bottom-0 h-0.5 bg-[#D4A843] transition-all duration-300 ease-out"
              style={{
                left: activeTab === "forum" ? "0px" : "calc(0px + 52px + 32px)",
                width: activeTab === "forum" ? "52px" : "125px"
              }}
            />
          </div>

          {/* Forum Tab */}
          {activeTab === "forum" && (
            <div className={`transition-all duration-300 ${mounted ? "opacity-100" : "opacity-0"}`}>
              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      selectedCategory === cat.id
                        ? "bg-[#D4A843] text-[#0F1A2E]"
                        : "bg-card border border-border text-muted-foreground hover:border-[#D4A843]"
                    }`}
                  >
                    {cat.icon && <cat.icon className="h-4 w-4" />}
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Posts */}
              <div className="space-y-4">
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-4xl mb-4">🌱</p>
                    <p className="text-muted-foreground">No posts yet. Be the first to share! 🌱</p>
                  </div>
                ) : (
                  filteredPosts.map((post, index) => (
                    <Card
                      key={post.id}
                      className={`cursor-pointer hover:shadow-md transition-all duration-300 ${
                        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: `${index * 50}ms` }}
                      onClick={() => setSelectedPost(post)}
                    >
                      <CardContent className="p-5">
                        {/* Pinned indicator */}
                        {post.pinned && (
                          <div className="flex items-center gap-1 text-[#D4A843] text-xs mb-2">
                            <Pin className="h-3 w-3" />
                            <span>Pinned</span>
                          </div>
                        )}

                        {/* Title and Category */}
                        <div className="flex flex-wrap items-start gap-2 mb-3">
                          <h3 className="font-semibold text-foreground flex-1">{post.title}</h3>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              post.category === "ask" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" :
                              post.category === "advice" ? "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200" :
                              post.category === "firstgen" ? "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200" :
                              "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            }`}
                          >
                            {categories.find(c => c.id === post.category)?.label}
                          </Badge>
                        </div>

                        {/* Author */}
                        <div className="flex items-center gap-2 mb-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                            style={{ backgroundColor: post.author.color }}
                          >
                            {post.author.initial}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium text-foreground">{post.author.name}</span>
                            {getRoleBadge(post)}
                            {post.isFirstGen && (
                              <Badge variant="outline" className="text-xs gap-1 border-[#C75B4A] text-[#C75B4A]">
                                <Heart className="h-3 w-3 fill-current" />
                                First-Gen
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground ml-auto">{post.timestamp}</span>
                        </div>

                        {/* Body preview */}
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                          <TextWithTooltips text={post.body} />
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {post.tags.map((tag: string) => (
                            <Badge key={tag} variant="secondary" className="text-xs bg-muted text-muted-foreground">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-4 pt-3 border-t border-border">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleUpvote(post.id) }}
                            className={`flex items-center gap-1 text-sm transition-colors ${
                              post.upvoted
                                ? "text-[#D4A843]"
                                : "text-muted-foreground hover:text-[#D4A843]"
                            }`}
                          >
                            <ThumbsUp className={`h-4 w-4 shrink-0 ${post.upvoted ? "fill-[#D4A843] text-[#D4A843]" : ""}`} />
                            <span>{post.upvotes}</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleBookmark(post.id) }}
                            className={`transition-colors ${
                              post.bookmarked
                                ? "text-[#D4A843]"
                                : "text-muted-foreground hover:text-[#D4A843]"
                            }`}
                          >
                            {post.bookmarked ? (
                              <BookmarkCheck className="h-4 w-4 fill-[#D4A843] text-[#D4A843]" />
                            ) : (
                              <Bookmark className="h-4 w-4" />
                            )}
                          </button>
                          <Badge variant="secondary" className="text-xs ml-auto">
                            {post.replies.length} {post.replies.length === 1 ? "reply" : "replies"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {/* New Post FAB */}
              <button
                onClick={() => setNewPostOpen(true)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-[#D4A843] rounded-full shadow-lg flex items-center justify-center text-[#0F1A2E] hover:bg-[#e6c875] transition-all hover:scale-105 animate-pulse hover:animate-none z-50"
              >
                <Plus className="h-6 w-6" />
              </button>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div className={`transition-all duration-300 ${mounted ? "opacity-100" : "opacity-0"}`}>
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by university or program..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={degreeFilter} onValueChange={setDegreeFilter}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Degree Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Degrees</SelectItem>
                      <SelectItem value="phd">PhD</SelectItem>
                      <SelectItem value="ms">MS</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="helpful">Most Helpful</SelectItem>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Write Review Button */}
              <Button
                onClick={() => setNewReviewOpen(true)}
                className="mb-6 bg-[#D4A843] text-[#0F1A2E] hover:bg-[#e6c875]"
              >
                <Plus className="h-4 w-4 mr-2" />
                Write a Review
              </Button>

              {/* Reviews */}
              <div className="space-y-6">
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-4xl mb-4">⭐</p>
                    <p className="text-muted-foreground">
                      No reviews yet. Help future students by sharing yours! ⭐
                    </p>
                  </div>
                ) : (
                  filteredReviews.map((review, index) => (
                  <Card
                    key={review.id}
                    className={`transition-all duration-300 ${
                      mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-serif shrink-0"
                          style={{ backgroundColor: review.universityColor }}
                        >
                          {review.universityInitial}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-xl text-foreground">{review.university}</h3>
                          <p className="text-sm text-muted-foreground">{review.program}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {renderStars(review.overallRating, "md")}
                            <span className="text-sm font-medium text-foreground">{review.overallRating.toFixed(1)}</span>
                          </div>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <p>{review.date}</p>
                          <p className="flex items-center gap-1 justify-end mt-1">
                            {review.author} · {review.year}
                            {review.isFirstGen && <Heart className="h-3 w-3 fill-[#C75B4A] text-[#C75B4A]" />}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Rating Breakdown */}
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3 bg-muted rounded-lg">
                        {[
                          { key: "advisor", label: "Advisor" },
                          { key: "funding", label: "Funding" },
                          { key: "firstGen", label: "First-Gen Support" },
                          { key: "workLife", label: "Work-Life" },
                          { key: "community", label: "Community" }
                        ].map(({ key, label }) => (
                          <div key={key} className="text-center">
                            <p className="text-xs text-muted-foreground mb-1">{label}</p>
                            <div className="flex justify-center">
                              {renderStars(review.ratings[key as keyof typeof review.ratings])}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Review Body */}
                      <div>
                        <p className={`text-sm text-foreground ${expandedReview !== review.id ? "line-clamp-2" : ""}`}>
                          <TextWithTooltips text={review.body} />
                        </p>
                        {review.body.length > 150 && (
                          <button
                            onClick={() => setExpandedReview(expandedReview === review.id ? null : review.id)}
                            className="text-sm text-[#D4A843] hover:underline mt-1"
                          >
                            {expandedReview === review.id ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>

                      {/* Pros & Cons */}
                      <div>
                        <button
                          onClick={() => setExpandedProsConsId(expandedProsConsId === review.id ? null : review.id)}
                          className="text-sm font-medium text-foreground hover:text-[#D4A843] transition-colors"
                        >
                          {expandedProsConsId === review.id ? "Hide" : "Show"} Pros & Cons
                        </button>
                        {expandedProsConsId === review.id && (
                          <div className="grid sm:grid-cols-2 gap-4 mt-3 animate-in fade-in duration-300">
                            <div>
                              <p className="text-sm font-medium text-[#7A9E7E] mb-2">Pros</p>
                              <ul className="space-y-1">
                                {review.pros.map((pro: string, i: number) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                                    <CheckCircle2 className="h-4 w-4 text-[#7A9E7E] shrink-0 mt-0.5" />
                                    {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">Cons</p>
                              <ul className="space-y-1">
                                {review.cons.map((con: string, i: number) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                                    <AlertCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                                    {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Funding Snapshot */}
                      <div className="flex flex-wrap gap-4 p-3 bg-muted rounded-lg text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground">Stipend</p>
                          <p className="font-medium text-foreground">
                            ${review.stipendMin.toLocaleString()} – ${review.stipendMax.toLocaleString()}/year
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Funding Guaranteed?</p>
                          <Badge className={review.fundingGuaranteed ? "bg-[#7A9E7E] text-white" : "bg-muted-foreground text-white"}>
                            {review.fundingGuaranteed ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Teaching Required?</p>
                          <p className="text-foreground">{review.teachingRequired ? `Yes — ${review.teachingNote}` : "No"}</p>
                        </div>
                      </div>

                      {/* Helpful */}
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <button
                          onClick={() => handleHelpful(review.id)}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#D4A843] transition-colors"
                        >
                          <ThumbsUp className="h-4 w-4" />
                          <span>{review.helpfulCount} people found this helpful</span>
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))
                )}
              </div>
            </div>
          )}
        </main>

        {/* Post Detail Dialog */}
        <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedPost && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    {selectedPost.pinned && (
                      <Badge className="bg-[#D4A843] text-[#0F1A2E]">
                        <Pin className="h-3 w-3 mr-1" />
                        Pinned
                      </Badge>
                    )}
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        selectedPost.category === "ask" ? "bg-blue-100 text-blue-800" :
                        selectedPost.category === "advice" ? "bg-amber-100 text-amber-800" :
                        selectedPost.category === "firstgen" ? "bg-pink-100 text-pink-800" :
                        "bg-green-100 text-green-800"
                      }`}
                    >
                      {categories.find(c => c.id === selectedPost.category)?.label}
                    </Badge>
                  </div>
                  <DialogTitle className="text-xl">{selectedPost.title}</DialogTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                      style={{ backgroundColor: selectedPost.author.color }}
                    >
                      {selectedPost.author.initial}
                    </div>
                    <span className="text-sm font-medium">{selectedPost.author.name}</span>
                    {getRoleBadge(selectedPost)}
                    {selectedPost.isFirstGen && (
                      <Badge variant="outline" className="text-xs gap-1 border-[#C75B4A] text-[#C75B4A]">
                        <Heart className="h-3 w-3 fill-current" />
                        First-Gen
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground ml-auto">{selectedPost.timestamp}</span>
                  </div>
                </DialogHeader>

                <div className="mt-4">
                  <p className="text-foreground leading-relaxed">
                    <TextWithTooltips text={selectedPost.body} />
                  </p>

                  <div className="flex flex-wrap gap-1 mt-4">
                    {selectedPost.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                    <button
                      type="button"
                      onClick={() => handleUpvote(selectedPost.id)}
                      className={`flex items-center gap-1 text-sm transition-colors ${
                        selectedPost.upvoted
                          ? "text-[#D4A843]"
                          : "text-muted-foreground hover:text-[#D4A843]"
                      }`}
                    >
                      <ThumbsUp className={`h-4 w-4 shrink-0 ${selectedPost.upvoted ? "fill-[#D4A843] text-[#D4A843]" : ""}`} />
                      <span>{selectedPost.upvotes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookmark(selectedPost.id)}
                      className={`transition-colors ${
                        selectedPost.bookmarked
                          ? "text-[#D4A843]"
                          : "text-muted-foreground hover:text-[#D4A843]"
                      }`}
                    >
                      {selectedPost.bookmarked ? (
                        <BookmarkCheck className="h-4 w-4 fill-[#D4A843] text-[#D4A843]" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Replies */}
                {selectedPost.replies.length > 0 && (
                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-medium text-foreground mb-4">{selectedPost.replies.length} {selectedPost.replies.length === 1 ? "Reply" : "Replies"}</h4>
                    <div className="space-y-4">
                      {selectedPost.replies.map(reply => (
                        <div key={reply.id} className="p-4 bg-muted rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                              style={{ backgroundColor: reply.author.color }}
                            >
                              {reply.author.initial}
                            </div>
                            <span className="text-sm font-medium">{reply.author.name}</span>
                            {getRoleBadge(reply)}
                            {reply.isFirstGen && (
                              <Badge variant="outline" className="text-xs gap-1 border-[#C75B4A] text-[#C75B4A]">
                                <Heart className="h-3 w-3 fill-current" />
                              </Badge>
                            )}
                            {"isVerified" in reply && reply.isVerified && (
                              <CheckCircle2 className="h-4 w-4 text-[#7A9E7E]" />
                            )}
                            <span className="text-xs text-muted-foreground ml-auto">{reply.timestamp}</span>
                          </div>
                          <p className="text-sm text-foreground leading-relaxed">
                            <TextWithTooltips text={reply.body} />
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleReplyUpvote(selectedPost.id, reply.id)
                              }
                              className={`flex items-center gap-1 text-xs transition-colors ${
                                reply.upvoted
                                  ? "text-[#D4A843]"
                                  : "text-muted-foreground hover:text-[#D4A843]"
                              }`}
                            >
                              <ThumbsUp className={`h-3 w-3 shrink-0 ${reply.upvoted ? "fill-[#D4A843] text-[#D4A843]" : ""}`} />
                              <span>{reply.upvotes}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reply Input */}
                <div className="mt-6 pt-6 border-t">
                  <Textarea
                    placeholder="Share your experience..."
                    className="min-h-[100px] mb-3"
                  />
                  <Button className="bg-[#D4A843] text-[#0F1A2E] hover:bg-[#e6c875]">
                    Post Reply
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* New Post Dialog */}
        <Dialog open={newPostOpen} onOpenChange={setNewPostOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a New Post</DialogTitle>
              <DialogDescription>Ask a question or share your experience with the community.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="post-title">Title</Label>
                <Input
                  id="post-title"
                  placeholder="What's your question or topic?"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="post-category">Category</Label>
                <Select value={newPost.category} onValueChange={(v) => setNewPost({ ...newPost, category: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c.id !== "all").map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="post-body">Your Post</Label>
                <Textarea
                  id="post-body"
                  placeholder="What would you like to ask or share?"
                  value={newPost.body}
                  onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
                  className="min-h-[120px]"
                />
              </div>
              <div>
                <Label htmlFor="post-tags">Tags (comma-separated)</Label>
                <Input
                  id="post-tags"
                  placeholder="e.g., sop, first-gen, funding"
                  value={newPost.tags}
                  onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="anonymous"
                  checked={newPost.anonymous}
                  onCheckedChange={(v) => setNewPost({ ...newPost, anonymous: v })}
                />
                <Label htmlFor="anonymous">Post anonymously</Label>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setNewPostOpen(false)}>Cancel</Button>
                <Button
                  type="button"
                  className="bg-[#D4A843] text-[#0F1A2E] hover:bg-[#e6c875]"
                  onClick={handleSubmitNewPost}
                  disabled={!newPost.title.trim() || !newPost.body.trim()}
                >
                  Post
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* New Review Multi-Step Dialog */}
        <Dialog open={newReviewOpen} onOpenChange={(open) => { setNewReviewOpen(open); if (!open) setReviewStep(1); }}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>
                {reviewStep === 1 && "Step 1: Program Information"}
                {reviewStep === 2 && "Step 2: Ratings"}
                {reviewStep === 3 && "Step 3: Details"}
                {reviewStep === 4 && "Step 4: Review & Submit"}
              </DialogTitle>
              <DialogDescription>
                {reviewStep === 1 && "Tell us about the program you're reviewing."}
                {reviewStep === 2 && "Rate different aspects of the program."}
                {reviewStep === 3 && "Share the details of your experience."}
                {reviewStep === 4 && "Review your submission before posting."}
              </DialogDescription>
            </DialogHeader>

            {/* Progress bar */}
            <Progress value={(reviewStep / 4) * 100} className="h-2" />

            <div className="space-y-4 mt-4">
              {/* Step 1 */}
              {reviewStep === 1 && (
                <>
                  <div>
                    <Label>University Name</Label>
                    <Input
                      placeholder="e.g., Stanford University"
                      value={newReview.university}
                      onChange={(e) => setNewReview({ ...newReview, university: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Program Name</Label>
                    <Input
                      placeholder="e.g., PhD in Computer Science"
                      value={newReview.program}
                      onChange={(e) => setNewReview({ ...newReview, program: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Degree Type</Label>
                    <Select value={newReview.degreeType} onValueChange={(v) => setNewReview({ ...newReview, degreeType: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PhD">PhD</SelectItem>
                        <SelectItem value="MS">MS</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Your Year</Label>
                    <Select value={newReview.year} onValueChange={(v) => setNewReview({ ...newReview, year: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st Year">1st Year</SelectItem>
                        <SelectItem value="2nd Year">2nd Year</SelectItem>
                        <SelectItem value="3rd Year">3rd Year</SelectItem>
                        <SelectItem value="4th Year">4th Year</SelectItem>
                        <SelectItem value="5th Year+">5th Year+</SelectItem>
                        <SelectItem value="Alumni">Alumni</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={newReview.isFirstGen}
                      onCheckedChange={(v) => setNewReview({ ...newReview, isFirstGen: v })}
                    />
                    <Label>I am a first-generation student</Label>
                  </div>
                </>
              )}

              {/* Step 2 */}
              {reviewStep === 2 && (
                <div className="space-y-4">
                  {[
                    { key: "advisor", label: "Advisor Accessibility", tip: "How available and responsive is your advisor? Do they meet with you regularly?" },
                    { key: "funding", label: "Funding Reliability", tip: "Is the stipend enough to live on? Is funding consistent year-to-year?" },
                    { key: "firstGen", label: "First-Gen Support", tip: "Are there communities and resources specifically for first-generation students?" },
                    { key: "workLife", label: "Work-Life Balance", tip: "What's the culture around working hours? Is there pressure to overwork?" },
                    { key: "community", label: "Community Feel", tip: "How's the cohort bonding? Is the department welcoming?" }
                  ].map(({ key, label, tip }) => (
                    <div key={key} className="flex items-center justify-between">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="text-sm font-medium cursor-help underline decoration-dotted">{label}</span>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p className="text-sm">{tip}</p>
                        </TooltipContent>
                      </Tooltip>
                      {renderClickableStars(
                        newReview.ratings[key as keyof typeof newReview.ratings],
                        (val) => setNewReview({ ...newReview, ratings: { ...newReview.ratings, [key]: val } })
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Step 3 */}
              {reviewStep === 3 && (
                <>
                  <div>
                    <Label>Your Review</Label>
                    <Textarea
                      placeholder="Share your honest experience. What should future students know about this program?"
                      value={newReview.body}
                      onChange={(e) => setNewReview({ ...newReview, body: e.target.value })}
                      className="min-h-[100px]"
                    />
                  </div>
                  <div>
                    <Label>Pros (one per line)</Label>
                    <Textarea
                      placeholder="What's great about this program?"
                      value={newReview.pros}
                      onChange={(e) => setNewReview({ ...newReview, pros: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Cons (one per line)</Label>
                    <Textarea
                      placeholder="What could be better?"
                      value={newReview.cons}
                      onChange={(e) => setNewReview({ ...newReview, cons: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Min Stipend ($)</Label>
                      <Input
                        type="number"
                        placeholder="22000"
                        value={newReview.stipendMin}
                        onChange={(e) => setNewReview({ ...newReview, stipendMin: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Max Stipend ($)</Label>
                      <Input
                        type="number"
                        placeholder="28000"
                        value={newReview.stipendMax}
                        onChange={(e) => setNewReview({ ...newReview, stipendMax: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={newReview.fundingGuaranteed}
                      onCheckedChange={(v) => setNewReview({ ...newReview, fundingGuaranteed: v })}
                    />
                    <Label>Funding is guaranteed for full program</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={newReview.teachingRequired}
                      onCheckedChange={(v) => setNewReview({ ...newReview, teachingRequired: v })}
                    />
                    <Label>Teaching is required</Label>
                  </div>
                  {newReview.teachingRequired && (
                    <div>
                      <Label>Teaching Details</Label>
                      <Input
                        placeholder="e.g., 2 semesters required"
                        value={newReview.teachingNote}
                        onChange={(e) => setNewReview({ ...newReview, teachingNote: e.target.value })}
                      />
                    </div>
                  )}
                </>
              )}

              {/* Step 4 */}
              {reviewStep === 4 && (
                <div className="space-y-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-[#0F1A2E] flex items-center justify-center text-white font-serif">
                          {newReview.university[0] || "?"}
                        </div>
                        <div>
                          <h4 className="font-serif text-lg">{newReview.university || "University Name"}</h4>
                          <p className="text-sm text-muted-foreground">{newReview.program || "Program Name"}</p>
                        </div>
                      </div>
                      <div className="flex gap-1 mb-3">
                        {renderStars(
                          Object.values(newReview.ratings).reduce((a, b) => a + b, 0) / 5,
                          "md"
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Anonymous · {newReview.year} · {newReview.isFirstGen ? "First-Gen" : ""}
                      </p>
                      <p className="text-sm">{newReview.body || "Your review will appear here..."}</p>
                    </CardContent>
                  </Card>
                  <p className="text-xs text-muted-foreground text-center">
                    All reviews are posted anonymously. Your identity is never shared.
                  </p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-4">
                {reviewStep > 1 ? (
                  <Button variant="outline" onClick={() => setReviewStep(reviewStep - 1)}>
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back
                  </Button>
                ) : (
                  <Button variant="outline" onClick={() => setNewReviewOpen(false)}>Cancel</Button>
                )}
                {reviewStep < 4 ? (
                  <Button
                    className="bg-[#D4A843] text-[#0F1A2E] hover:bg-[#e6c875]"
                    onClick={() => setReviewStep(reviewStep + 1)}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="bg-[#D4A843] text-[#0F1A2E] hover:bg-[#e6c875]"
                    onClick={handleSubmitNewReview}
                    disabled={
                      !newReview.university.trim() ||
                      !newReview.program.trim() ||
                      !newReview.body.trim() ||
                      Object.values(newReview.ratings).some((v) => v < 1)
                    }
                  >
                    Submit Review
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}
