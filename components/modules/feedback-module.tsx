"use client"

import type React from "react"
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

interface Feedback {
  id: number
  title: string
  message: string
  status: "pending" | "resolved" | "in-progress"
  date: string
  category: string
  submittedBy: string
  response?: string
}

const mockFeedbacks: Feedback[] = [
  {
    id: 1,
    title: "Library Opening Hours",
    message: "Please extend library hours during exam season",
    status: "resolved",
    date: "2025-10-28",
    category: "Facility",
    submittedBy: "Alex Johnson",
    response: "We have extended the library hours. Thank you for the feedback!",
  },
  {
    id: 2,
    title: "Better WiFi Coverage",
    message: "WiFi connectivity in the east wing is very poor. Please improve.",
    status: "in-progress",
    date: "2025-10-25",
    category: "Infrastructure",
    submittedBy: "Emma Wilson",
  },
  {
    id: 3,
    title: "More Vegetarian Options",
    message: "Cafeteria needs more vegetarian meal options",
    status: "pending",
    date: "2025-10-22",
    category: "Facility",
    submittedBy: "Michael Brown",
  },
]

export default function FeedbackModule() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(mockFeedbacks)
  const [showNewForm, setShowNewForm] = useState(false)
  const [showResponseModal, setShowResponseModal] = useState(false)
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null)
  const [response, setResponse] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    category: "General",
    submittedBy: "",
  })

  const filteredFeedbacks = feedbacks.filter((f) => {
    const matchesSearch =
      f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !selectedStatus || f.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.message || !formData.submittedBy) {
      alert("Please fill in all required fields")
      return
    }

    const newFeedback: Feedback = {
      id: Math.max(...feedbacks.map((f) => f.id), 0) + 1,
      ...formData,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
    }
    setFeedbacks([newFeedback, ...feedbacks])
    setShowNewForm(false)
    setFormData({ title: "", message: "", category: "General", submittedBy: "" })
  }

  const submitResponse = () => {
    if (!selectedFeedback || !response) return

    setFeedbacks(
      feedbacks.map((f) => (f.id === selectedFeedback.id ? { ...f, response, status: "resolved" as const } : f)),
    )
    setShowResponseModal(false)
    setResponse("")
    setSelectedFeedback(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-600/20 text-green-300"
      case "in-progress":
        return "bg-blue-600/20 text-blue-300"
      case "pending":
        return "bg-yellow-600/20 text-yellow-300"
      default:
        return "bg-slate-600/20 text-slate-300"
    }
  }

  const categories = ["General", "Facility", "Infrastructure", "Academics", "Other"]

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Feedback & Queries</h1>
            <p className="text-slate-400">Share your feedback or report issues</p>
          </div>
          <Button
            onClick={() => setShowNewForm(!showNewForm)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            {showNewForm ? "Cancel" : "Submit Feedback"}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Feedback</p>
            <p className="text-3xl font-bold text-blue-400">{feedbacks.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Resolved</p>
            <p className="text-3xl font-bold text-green-400">
              {feedbacks.filter((f) => f.status === "resolved").length}
            </p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">In Progress</p>
            <p className="text-3xl font-bold text-blue-400">
              {feedbacks.filter((f) => f.status === "in-progress").length}
            </p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Pending</p>
            <p className="text-3xl font-bold text-yellow-400">
              {feedbacks.filter((f) => f.status === "pending").length}
            </p>
          </Card>
        </div>

        {/* New Feedback Form */}
        {showNewForm && (
          <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Submit New Feedback</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Title *</label>
                <Input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Brief title of your feedback"
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message *</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detailed feedback or query"
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 min-h-32"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Your Name *</label>
                <Input
                  type="text"
                  value={formData.submittedBy}
                  onChange={(e) => setFormData({ ...formData, submittedBy: e.target.value })}
                  placeholder="Your name"
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              >
                Submit Feedback
              </Button>
            </form>
          </Card>
        )}

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <Input
            type="text"
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedStatus(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedStatus === null ? "bg-blue-600 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-300"
              }`}
            >
              All
            </button>
            {["pending", "in-progress", "resolved"].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedStatus === status
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedbacks.length === 0 ? (
            <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
              <p className="text-slate-400">No feedback found matching your criteria.</p>
            </Card>
          ) : (
            filteredFeedbacks.map((feedback) => (
              <Card key={feedback.id} className="bg-slate-900/50 border-slate-800 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-medium text-white">{feedback.title}</h4>
                      <Badge className={getStatusColor(feedback.status)}>
                        {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1).replace("-", " ")}
                      </Badge>
                    </div>
                    <Badge className="bg-slate-700/50 text-slate-300">{feedback.category}</Badge>
                  </div>
                  <span className="text-xs text-slate-400">{feedback.date}</span>
                </div>
                <p className="text-slate-300 mb-3">{feedback.message}</p>
                {feedback.response && (
                  <div className="mb-4 p-3 bg-green-600/10 border border-green-600/30 rounded-lg">
                    <p className="text-sm font-medium text-green-300 mb-1">Response:</p>
                    <p className="text-sm text-green-200">{feedback.response}</p>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">Submitted by {feedback.submittedBy}</p>
                  {feedback.status !== "resolved" && (
                    <button
                      onClick={() => {
                        setSelectedFeedback(feedback)
                        setShowResponseModal(true)
                      }}
                      className="text-blue-400 hover:text-blue-300 font-medium text-sm"
                    >
                      Add Response
                    </button>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Response Modal */}
      <Dialog open={showResponseModal} onOpenChange={setShowResponseModal}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Add Response</DialogTitle>
            <DialogDescription className="text-slate-400">Provide a response to this feedback</DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {selectedFeedback && (
              <div className="mb-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-sm font-medium text-slate-300 mb-1">Feedback:</p>
                <p className="text-sm text-slate-300">{selectedFeedback.title}</p>
              </div>
            )}
            <label className="text-sm font-medium text-slate-300 mb-2 block">Your Response *</label>
            <Textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Type your response here..."
              rows={4}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>

          <DialogFooter>
            <Button onClick={() => setShowResponseModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={submitResponse} className="bg-blue-600 hover:bg-blue-700 text-white">
              Submit Response
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
