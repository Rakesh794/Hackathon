"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Notice {
  id: number
  title: string
  content: string
  author: string
  date: string
  category: string
  priority: "high" | "medium" | "low"
}

const mockNotices: Notice[] = [
  {
    id: 1,
    title: "Midterm Exam Schedule",
    content: "Midterm exams will be held from Nov 15-20. Please check your exam schedule in the portal.",
    author: "Admin",
    date: "2025-11-01",
    category: "Academic",
    priority: "high",
  },
  {
    id: 2,
    title: "Library Maintenance",
    content: "Library will be closed for maintenance on Nov 5. We apologize for any inconvenience.",
    author: "Admin",
    date: "2025-11-01",
    category: "Administrative",
    priority: "medium",
  },
  {
    id: 3,
    title: "Free React Workshop",
    content: "Free coding workshop on React coming this Friday at 2 PM in Room 101. All students welcome!",
    author: "Dr. Williams",
    date: "2025-10-31",
    category: "Workshop",
    priority: "medium",
  },
]

export default function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>(mockNotices)
  const [showModal, setShowModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [formData, setFormData] = useState<Omit<Notice, "id">>({
    title: "",
    content: "",
    author: "Admin",
    date: new Date().toISOString().split("T")[0],
    category: "Academic",
    priority: "medium",
  })

  const filteredNotices = notices.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || n.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const postNotice = () => {
    if (!formData.title || !formData.content) {
      alert("Please fill in all required fields")
      return
    }

    const newNotice: Notice = {
      ...formData,
      id: Math.max(...notices.map((n) => n.id), 0) + 1,
    }
    setNotices([newNotice, ...notices])
    setShowModal(false)
    setFormData({
      title: "",
      content: "",
      author: "Admin",
      date: new Date().toISOString().split("T")[0],
      category: "Academic",
      priority: "medium",
    })
  }

  const deleteNotice = (id: number) => {
    if (confirm("Are you sure you want to delete this notice?")) {
      setNotices(notices.filter((n) => n.id !== id))
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-600/20 text-red-300"
      case "medium":
        return "bg-yellow-600/20 text-yellow-300"
      case "low":
        return "bg-green-600/20 text-green-300"
      default:
        return "bg-slate-600/20 text-slate-300"
    }
  }

  const categories = ["Academic", "Administrative", "Workshop", "Event"]

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Notice Board</h1>
            <p className="text-slate-400">Latest announcements and updates</p>
          </div>
          <Button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            Post Notice
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Notices</p>
            <p className="text-3xl font-bold text-blue-400">{notices.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">High Priority</p>
            <p className="text-3xl font-bold text-red-400">{notices.filter((n) => n.priority === "high").length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Categories</p>
            <p className="text-3xl font-bold text-blue-400">{new Set(notices.map((n) => n.category)).size}</p>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <Input
            type="text"
            placeholder="Search notices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === null ? "bg-blue-600 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-300"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat ? "bg-blue-600 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notices List */}
        <div className="space-y-4">
          {filteredNotices.length === 0 ? (
            <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
              <p className="text-slate-400">No notices found matching your criteria.</p>
            </Card>
          ) : (
            filteredNotices.map((notice) => (
              <Card
                key={notice.id}
                className="bg-slate-900/50 border-slate-800 p-6 hover:border-blue-600/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{notice.title}</h3>
                      <Badge className={getPriorityColor(notice.priority)}>
                        {notice.priority.charAt(0).toUpperCase() + notice.priority.slice(1)}
                      </Badge>
                    </div>
                    <Badge className="bg-slate-700/50 text-slate-300">{notice.category}</Badge>
                  </div>
                  <span className="text-xs text-slate-400">{notice.date}</span>
                </div>
                <p className="text-slate-300 mb-4">{notice.content}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">By {notice.author}</p>
                  <button
                    onClick={() => deleteNotice(notice.id)}
                    className="text-red-400 hover:text-red-300 font-medium text-sm"
                  >
                    Delete
                  </button>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Post Notice Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Post New Notice</DialogTitle>
            <DialogDescription className="text-slate-400">
              Create and post a new notice for all users to see.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Title *</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Notice title"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Content *</label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Detailed notice content"
                rows={4}
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option>Academic</option>
                <option>Administrative</option>
                <option>Workshop</option>
                <option>Event</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as "high" | "medium" | "low" })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Author</label>
              <Input
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="Your name"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={postNotice} className="bg-blue-600 hover:bg-blue-700 text-white">
              Post Notice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
