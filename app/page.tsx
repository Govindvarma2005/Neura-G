"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  FileText,
  Download,
  Eye,
  UserIcon,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  Zap,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  Target,
  TrendingUp,
  BookOpen,
  Lightbulb,
  Star,
  CheckCircle,
  BarChart3,
  Settings,
  HelpCircle,
  Save,
  RefreshCw,
} from "lucide-react"
import { PersonalInfoForm } from "@/components/personal-info-form"
import { ExperienceForm } from "@/components/experience-form"
import { EducationForm } from "@/components/education-form"
import { SkillsForm } from "@/components/skills-form"
import { ResumePreview } from "@/components/resume-preview"
import { AIAssistant } from "@/components/ai-assistant"
import { TemplateSelector } from "@/components/template-selector"
import { generateResumePDF } from "@/lib/pdf-generator"
import type { ResumeData } from "@/types/resume"
import { NavigationHelper } from "@/components/navigation-helper"
import { AuthWrapper } from "@/components/auth/auth-wrapper"

function ResumeBuilder({ user }: { user: any }) {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.email,
      phone: "",
      location: "",
      linkedin: "",
      website: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    template: "modern",
  })

  const [activeTab, setActiveTab] = useState("personal")
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [activeSidebarTab, setActiveSidebarTab] = useState("assistant")

  // Add after existing state and navigation functions
  const handlePreviewClick = () => {
    // Smooth transition to preview mode
    document.body.style.overflow = "hidden" // Prevent scroll jump

    requestAnimationFrame(() => {
      setIsPreviewMode(true)
      // Restore scroll after transition
      setTimeout(() => {
        document.body.style.overflow = "auto"
      }, 100)
    })
  }

  const handleBackToEditor = () => {
    // Smooth transition back to editor
    document.body.style.overflow = "hidden"

    requestAnimationFrame(() => {
      setIsPreviewMode(false)
      setTimeout(() => {
        document.body.style.overflow = "auto"
      }, 100)
    })
  }

  // Add navigation logic
  const tabOrder = ["personal", "experience", "education", "skills", "template"]

  const getCurrentTabIndex = () => tabOrder.indexOf(activeTab)

  const canGoNext = () => {
    const currentIndex = getCurrentTabIndex()
    return currentIndex < tabOrder.length - 1
  }

  const canGoBack = () => {
    const currentIndex = getCurrentTabIndex()
    return currentIndex > 0
  }

  const goToNextTab = () => {
    const currentIndex = getCurrentTabIndex()
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1])
    }
  }

  const goToPreviousTab = () => {
    const currentIndex = getCurrentTabIndex()
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1])
    }
  }

  // Validation logic for each section
  const isPersonalInfoValid = () => {
    return resumeData.personalInfo.fullName.trim() !== "" && resumeData.personalInfo.email.trim() !== ""
  }

  const isCurrentSectionValid = () => {
    switch (activeTab) {
      case "personal":
        return isPersonalInfoValid()
      case "experience":
        return true // Experience is optional but recommended
      case "education":
        return true // Education is optional
      case "skills":
        return resumeData.skills.length >= 3 // Recommend at least 3 skills
      case "template":
        return true // Template is always valid
      default:
        return true
    }
  }

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem(`resumeBuilder_data_${user.id}`)
    if (savedData) {
      const parsedData = JSON.parse(savedData)
      // Ensure user info is up to date
      parsedData.personalInfo.fullName = parsedData.personalInfo.fullName || `${user.firstName} ${user.lastName}`
      parsedData.personalInfo.email = parsedData.personalInfo.email || user.email
      setResumeData(parsedData)
    }
    const savedTime = localStorage.getItem(`resumeBuilder_lastSaved_${user.id}`)
    if (savedTime) {
      setLastSaved(new Date(savedTime))
    }
  }, [user])

  // Save data whenever resumeData changes
  useEffect(() => {
    localStorage.setItem(`resumeBuilder_data_${user.id}`, JSON.stringify(resumeData))
    const now = new Date()
    localStorage.setItem(`resumeBuilder_lastSaved_${user.id}`, now.toISOString())
    setLastSaved(now)
  }, [resumeData, user.id])

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle navigation if not typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return
      }

      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case "ArrowLeft":
            event.preventDefault()
            if (canGoBack()) goToPreviousTab()
            break
          case "ArrowRight":
            event.preventDefault()
            if (canGoNext()) goToNextTab()
            break
          case "s":
            event.preventDefault()
            // Manual save trigger
            const now = new Date()
            setLastSaved(now)
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeTab])

  const updateResumeData = (section: keyof ResumeData, data: any) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: data,
    }))
  }

  const exportToPDF = async () => {
    if (!resumeData.personalInfo.fullName) {
      alert("Please add your name before exporting!")
      return
    }

    setIsExporting(true)

    try {
      // If we're not in preview mode, temporarily switch to it
      const wasInPreviewMode = isPreviewMode
      if (!wasInPreviewMode) {
        setIsPreviewMode(true)
        // Wait for the preview to render
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }

      const result = await generateResumePDF(resumeData)

      if (result.success) {
        // Show success message
        const successDiv = document.createElement("div")
        successDiv.innerHTML = `
          <div style="position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 16px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-family: system-ui;">
            ✅ PDF downloaded successfully!<br>
            <small>File: ${result.fileName}</small>
          </div>
        `
        document.body.appendChild(successDiv)
        setTimeout(() => document.body.removeChild(successDiv), 4000)
      } else {
        throw new Error(result.error)
      }

      // Switch back to original mode if needed
      if (!wasInPreviewMode) {
        setIsPreviewMode(false)
      }
    } catch (error) {
      console.error("Export failed:", error)

      // Show error message
      const errorDiv = document.createElement("div")
      errorDiv.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: #ef4444; color: white; padding: 16px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-family: system-ui;">
          ❌ Export failed!<br>
          <small>${error.message}</small>
        </div>
      `
      document.body.appendChild(errorDiv)
      setTimeout(() => document.body.removeChild(errorDiv), 5000)
    } finally {
      setIsExporting(false)
    }
  }

  const getCompletionPercentage = () => {
    let completed = 0
    const total = 4

    if (resumeData.personalInfo.fullName && resumeData.personalInfo.email) completed++
    if (resumeData.experience.length > 0) completed++
    if (resumeData.education.length > 0) completed++
    if (resumeData.skills.length > 0) completed++

    return Math.round((completed / total) * 100)
  }

  const getEstimatedTime = () => {
    const completion = getCompletionPercentage()
    if (completion >= 90) return "Almost done! 2-3 minutes"
    if (completion >= 70) return "5-10 minutes remaining"
    if (completion >= 50) return "10-15 minutes remaining"
    if (completion >= 25) return "15-20 minutes remaining"
    return "20-30 minutes to complete"
  }

  const getWordCount = () => {
    const summary = resumeData.personalInfo.summary || ""
    const experienceText = resumeData.experience.map((exp) => exp.description).join(" ")
    return (summary + " " + experienceText).split(" ").filter((word) => word.length > 0).length
  }

  const getResumeStats = () => {
    return {
      sections: [
        resumeData.personalInfo.fullName ? 1 : 0,
        resumeData.experience.length > 0 ? 1 : 0,
        resumeData.education.length > 0 ? 1 : 0,
        resumeData.skills.length > 0 ? 1 : 0,
      ].reduce((a, b) => a + b, 0),
      totalSections: 4,
      wordCount: getWordCount(),
      experienceYears: resumeData.experience.length,
      skillsCount: resumeData.skills.length,
      educationCount: resumeData.education.length,
    }
  }

  // Add this function after the other navigation functions
  const handleComplete = () => {
    // Check if resume has minimum required data
    if (!resumeData.personalInfo.fullName || !resumeData.personalInfo.email) {
      alert("Please complete the required fields (Name and Email) before finishing!")
      setActiveTab("personal")
      return
    }

    // Show completion modal or redirect to preview
    setIsPreviewMode(true)

    // Show success message
    const successDiv = document.createElement("div")
    successDiv.innerHTML = `
      <div style="position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 16px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-family: system-ui;">
        🎉 Resume completed successfully!<br>
        <small>You can now preview and export your resume</small>
      </div>
    `
    document.body.appendChild(successDiv)
    setTimeout(() => {
      if (document.body.contains(successDiv)) {
        document.body.removeChild(successDiv)
      }
    }, 4000)
  }

  const stats = getResumeStats()

  if (isPreviewMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <header className="backdrop-blur-md bg-white/80 border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleBackToEditor}
                  className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70 transition-all duration-200"
                  disabled={isExporting}
                >
                  ← Back to Editor
                </Button>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">Resume Preview</h1>
                    <p className="text-sm text-gray-600">Welcome, {user.firstName}!</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={exportToPDF}
                  disabled={isExporting}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Export PDF
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-6">
          <div
            id="resume-preview"
            className="transform-gpu will-change-transform"
            style={{
              minHeight: "800px",
              contain: "layout style paint",
            }}
          >
            <ResumePreview data={resumeData} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Enhanced Professional Navbar */}
      <header className="relative backdrop-blur-lg bg-white/85 border-b border-gray-200/50 sticky top-0 z-50 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left Section - Brand and Welcome */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-md">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Neura-G
                  </h1>
                  <p className="text-sm text-gray-600">Welcome back, {user.firstName}!</p>
                </div>
              </div>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center gap-4">
              {/* User Info */}
              <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 bg-white/50 px-3 py-2 rounded-full">
                <UserIcon className="w-4 h-4" />
                <span>
                  {user.firstName} {user.lastName}
                </span>
              </div>

              {/* Auto-save indicator */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Save className="w-4 h-4 text-green-500" />
                <span>{lastSaved ? `Saved ${lastSaved.toLocaleTimeString()}` : "Not saved"}</span>
              </div>

              {/* Progress Indicator */}
              <div className="group relative">
                <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-full hover:from-emerald-100 hover:to-green-100 hover:border-emerald-300 transition-all duration-300 hover:scale-105">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full group-hover:bg-emerald-600 transition-colors duration-300"></div>
                  <span className="text-sm font-semibold text-emerald-700 group-hover:text-emerald-800 transition-colors duration-300">
                    {getCompletionPercentage()}% Complete
                  </span>
                </div>

                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                  Resume Progress
                </div>
              </div>

              {/* Preview Button */}
              <Button
                variant="outline"
                onClick={handlePreviewClick}
                className="group relative bg-white/70 border-gray-300 hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center gap-2"
                disabled={isExporting}
              >
                <Eye className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium">Preview</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-200"></div>
              </Button>

              {/* Export Button */}
              <Button
                onClick={exportToPDF}
                disabled={isExporting}
                className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2 font-semibold"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    <span>Export PDF</span>
                  </>
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-md"></div>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              {/* Tab Navigation */}
              <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-sm border border-gray-200/50 rounded-xl p-1 shadow-sm hover:shadow-md transition-all duration-300">
                <TabsTrigger
                  value="personal"
                  className="group flex items-center gap-2 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50 relative overflow-hidden"
                >
                  <UserIcon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden sm:inline font-medium">Personal</span>
                  <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </TabsTrigger>

                <TabsTrigger
                  value="experience"
                  className="group flex items-center gap-2 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50 relative overflow-hidden"
                >
                  <Briefcase className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden sm:inline font-medium">Experience</span>
                  <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </TabsTrigger>

                <TabsTrigger
                  value="education"
                  className="group flex items-center gap-2 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50 relative overflow-hidden"
                >
                  <GraduationCap className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden sm:inline font-medium">Education</span>
                  <div className="absolute inset-0 bg-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </TabsTrigger>

                <TabsTrigger
                  value="skills"
                  className="group flex items-center gap-2 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50 relative overflow-hidden"
                >
                  <Award className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden sm:inline font-medium">Skills</span>
                  <div className="absolute inset-0 bg-yellow-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </TabsTrigger>

                <TabsTrigger
                  value="template"
                  className="group flex items-center gap-2 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50 relative overflow-hidden"
                >
                  <FileText className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden sm:inline font-medium">Template</span>
                  <div className="absolute inset-0 bg-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <PersonalInfoForm
                  data={resumeData.personalInfo}
                  onChange={(data) => updateResumeData("personalInfo", data)}
                />
              </TabsContent>

              <TabsContent value="experience">
                <ExperienceForm
                  data={resumeData.experience}
                  onChange={(data) => updateResumeData("experience", data)}
                />
              </TabsContent>

              <TabsContent value="education">
                <EducationForm data={resumeData.education} onChange={(data) => updateResumeData("education", data)} />
              </TabsContent>

              <TabsContent value="skills">
                <SkillsForm data={resumeData.skills} onChange={(data) => updateResumeData("skills", data)} />
              </TabsContent>

              <TabsContent value="template">
                <TemplateSelector
                  selectedTemplate={resumeData.template}
                  onChange={(template) => updateResumeData("template", template)}
                />
              </TabsContent>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-gray-200/50">
                <Button
                  variant="outline"
                  onClick={goToPreviousTab}
                  disabled={!canGoBack()}
                  className="flex items-center gap-2 px-6 py-3 bg-white/70 border-gray-300 hover:bg-white hover:border-gray-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </Button>

                <div className="flex items-center gap-3">
                  {/* Progress Dots */}
                  <div className="flex items-center gap-2">
                    {tabOrder.map((tab, index) => {
                      const isActive = activeTab === tab
                      const isCompleted = index < getCurrentTabIndex()
                      const isCurrent = index === getCurrentTabIndex()

                      return (
                        <div
                          key={tab}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            isCompleted
                              ? "bg-green-500 shadow-lg shadow-green-500/30"
                              : isCurrent
                                ? "bg-blue-500 shadow-lg shadow-blue-500/30 scale-125"
                                : "bg-gray-300"
                          }`}
                          title={tab.charAt(0).toUpperCase() + tab.slice(1)}
                        />
                      )
                    })}
                  </div>

                  {/* Current Step Indicator */}
                  <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    Step {getCurrentTabIndex() + 1} of {tabOrder.length}
                  </span>
                </div>

                <Button
                  onClick={activeTab === "template" ? handleComplete : goToNextTab}
                  disabled={!canGoNext() && activeTab !== "template"}
                  className={`flex items-center gap-2 px-6 py-3 transition-all duration-300 ${
                    canGoNext() || activeTab === "template"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {activeTab === "template" ? (
                    <>
                      Complete Resume
                      <Check className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </Tabs>
          </div>

          {/* Enhanced Comprehensive Sidebar */}
          <div className="space-y-6">
            {/* Sidebar Navigation Tabs */}
            <Card className="bg-white/60 backdrop-blur-sm border border-white/30 shadow-xl">
              <CardContent className="p-4">
                <Tabs value={activeSidebarTab} onValueChange={setActiveSidebarTab}>
                  <TabsList className="grid w-full grid-cols-4 bg-gray-100 rounded-lg p-1">
                    <TabsTrigger value="assistant" className="text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI
                    </TabsTrigger>
                    <TabsTrigger value="progress" className="text-xs">
                      <BarChart3 className="w-3 h-3 mr-1" />
                      Stats
                    </TabsTrigger>
                    <TabsTrigger value="tips" className="text-xs">
                      <Lightbulb className="w-3 h-3 mr-1" />
                      Tips
                    </TabsTrigger>
                    <TabsTrigger value="tools" className="text-xs">
                      <Settings className="w-3 h-3 mr-1" />
                      Tools
                    </TabsTrigger>
                  </TabsList>

                  {/* AI Assistant Tab */}
                  <TabsContent value="assistant" className="mt-4">
                    <AIAssistant resumeData={resumeData} onSuggestionApply={setResumeData} />
                  </TabsContent>

                  {/* Progress & Stats Tab */}
                  <TabsContent value="progress" className="mt-4 space-y-4">
                    {/* Detailed Progress */}
                    <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <TrendingUp className="w-5 h-5 text-blue-600" />
                          Progress Overview
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Overall Completion</span>
                            <span className="text-lg font-bold text-blue-600">{getCompletionPercentage()}%</span>
                          </div>
                          <Progress value={getCompletionPercentage()} className="h-3" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-center">
                          <div className="p-3 bg-white/80 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{stats.sections}</div>
                            <div className="text-xs text-gray-600">Sections Done</div>
                          </div>
                          <div className="p-3 bg-white/80 rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">{stats.wordCount}</div>
                            <div className="text-xs text-gray-600">Total Words</div>
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-2">
                          {[
                            {
                              label: "Personal Info",
                              completed: resumeData.personalInfo.fullName && resumeData.personalInfo.email,
                              icon: <UserIcon className="w-4 h-4" />,
                              color: "blue",
                            },
                            {
                              label: "Experience",
                              completed: resumeData.experience.length > 0,
                              icon: <Briefcase className="w-4 h-4" />,
                              color: "emerald",
                            },
                            {
                              label: "Education",
                              completed: resumeData.education.length > 0,
                              icon: <GraduationCap className="w-4 h-4" />,
                              color: "orange",
                            },
                            {
                              label: "Skills",
                              completed: resumeData.skills.length > 0,
                              icon: <Award className="w-4 h-4" />,
                              color: "purple",
                            },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/60">
                              <div className="flex items-center gap-2">
                                {item.icon}
                                <span className="text-sm font-medium">{item.label}</span>
                              </div>
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                  item.completed ? `bg-${item.color}-500 text-white` : "bg-gray-200 text-gray-400"
                                }`}
                              >
                                {item.completed ? <Check className="w-3 h-3" /> : "○"}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Time Estimation */}
                    <Card className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-orange-600" />
                          <span className="font-semibold text-orange-800">Time Estimate</span>
                        </div>
                        <p className="text-sm text-orange-700">{getEstimatedTime()}</p>
                      </CardContent>
                    </Card>

                    {/* Resume Statistics */}
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <BarChart3 className="w-4 h-4 text-green-600" />
                          Resume Stats
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-2 bg-white/60 rounded-lg">
                            <div className="text-lg font-bold text-green-600">{stats.experienceYears}</div>
                            <div className="text-xs text-gray-600">Experiences</div>
                          </div>
                          <div className="text-center p-2 bg-white/60 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">{stats.skillsCount}</div>
                            <div className="text-xs text-gray-600">Skills</div>
                          </div>
                        </div>
                        <div className="text-center p-2 bg-white/60 rounded-lg">
                          <div className="text-lg font-bold text-purple-600">{stats.educationCount}</div>
                          <div className="text-xs text-gray-600">Education Entries</div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Tips & Guidance Tab */}
                  <TabsContent value="tips" className="mt-4 space-y-4">
                    <NavigationHelper activeTab={activeTab} resumeData={resumeData} />

                    {/* Industry Tips */}
                    <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <BookOpen className="w-4 h-4 text-yellow-600" />
                          Industry Best Practices
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2 text-sm">
                          <div className="p-2 bg-white/60 rounded-lg">
                            <p className="font-medium text-yellow-800">💼 Corporate/Finance</p>
                            <p className="text-yellow-700 text-xs">
                              Use conservative templates, emphasize achievements with numbers
                            </p>
                          </div>
                          <div className="p-2 bg-white/60 rounded-lg">
                            <p className="font-medium text-yellow-800">💻 Tech/Engineering</p>
                            <p className="text-yellow-700 text-xs">
                              Highlight technical skills, include GitHub/portfolio links
                            </p>
                          </div>
                          <div className="p-2 bg-white/60 rounded-lg">
                            <p className="font-medium text-yellow-800">🎨 Creative/Design</p>
                            <p className="text-yellow-700 text-xs">
                              Use creative templates, showcase portfolio prominently
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Tips */}
                    <Card className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Target className="w-4 h-4 text-indigo-600" />
                          Quick Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-indigo-700">
                              Use action verbs like "Led", "Achieved", "Implemented"
                            </span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-indigo-700">Quantify achievements with numbers and percentages</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-indigo-700">Keep descriptions concise but impactful</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-indigo-700">Tailor content to the job you're applying for</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Tools & Utilities Tab */}
                  <TabsContent value="tools" className="mt-4 space-y-4">
                    {/* Quick Actions */}
                    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Zap className="w-4 h-4 text-purple-600" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePreviewClick}
                            className="flex items-center gap-1 text-xs bg-transparent"
                          >
                            <Eye className="w-3 h-3" />
                            Preview
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={exportToPDF}
                            disabled={isExporting}
                            className="flex items-center gap-1 text-xs bg-transparent"
                          >
                            <Download className="w-3 h-3" />
                            Export
                          </Button>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full flex items-center gap-1 text-xs bg-transparent"
                          onClick={() => {
                            const now = new Date()
                            setLastSaved(now)
                          }}
                        >
                          <RefreshCw className="w-3 h-3" />
                          Force Save
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Keyboard Shortcuts */}
                    <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <HelpCircle className="w-4 h-4 text-gray-600" />
                          Keyboard Shortcuts
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Next Section</span>
                            <Badge variant="secondary" className="text-xs">
                              Ctrl + →
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Previous Section</span>
                            <Badge variant="secondary" className="text-xs">
                              Ctrl + ←
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Save</span>
                            <Badge variant="secondary" className="text-xs">
                              Ctrl + S
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Resume Health */}
                    <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Star className="w-4 h-4 text-emerald-600" />
                          Resume Health
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">ATS Compatibility</span>
                          <Badge className={getCompletionPercentage() >= 70 ? "bg-green-500" : "bg-yellow-500"}>
                            {getCompletionPercentage() >= 70 ? "Good" : "Needs Work"}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Content Quality</span>
                          <Badge className={stats.wordCount >= 200 ? "bg-green-500" : "bg-orange-500"}>
                            {stats.wordCount >= 200 ? "Excellent" : "Add More"}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Completeness</span>
                          <Badge className={stats.sections >= 3 ? "bg-green-500" : "bg-red-500"}>
                            {stats.sections >= 3 ? "Complete" : "Incomplete"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return <AuthWrapper>{(user) => <ResumeBuilder user={user} />}</AuthWrapper>
}
