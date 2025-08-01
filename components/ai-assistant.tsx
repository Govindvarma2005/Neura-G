"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Sparkles,
  Lightbulb,
  Target,
  Zap,
  Brain,
  Star,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Award,
  BarChart3,
  Eye,
} from "lucide-react"
import type { ResumeData } from "@/types/resume"

interface AIAssistantProps {
  resumeData: ResumeData
  onSuggestionApply: (data: ResumeData) => void
}

interface ScoreBreakdown {
  category: string
  score: number
  maxScore: number
  status: "excellent" | "good" | "needs-improvement" | "poor"
  issues: string[]
  suggestions: string[]
}

export function AIAssistant({ resumeData, onSuggestionApply }: AIAssistantProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showDetailedScore, setShowDetailedScore] = useState(false)

  const analyzeResume = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const scoreBreakdown = getDetailedScore()
    const newSuggestions = generateSmartSuggestions(scoreBreakdown)

    setSuggestions(newSuggestions)
    setIsAnalyzing(false)
  }

  const getDetailedScore = (): { breakdown: ScoreBreakdown[]; totalScore: number; grade: string } => {
    const breakdown: ScoreBreakdown[] = []

    // 1. Personal Information (15 points)
    const personalScore = evaluatePersonalInfo()
    breakdown.push(personalScore)

    // 2. Professional Summary (15 points)
    const summaryScore = evaluateSummary()
    breakdown.push(summaryScore)

    // 3. Work Experience (30 points)
    const experienceScore = evaluateExperience()
    breakdown.push(experienceScore)

    // 4. Education (15 points)
    const educationScore = evaluateEducation()
    breakdown.push(educationScore)

    // 5. Skills (15 points)
    const skillsScore = evaluateSkills()
    breakdown.push(skillsScore)

    // 6. Content Quality (10 points)
    const contentScore = evaluateContentQuality()
    breakdown.push(contentScore)

    const totalScore = breakdown.reduce((sum, item) => sum + item.score, 0)
    const grade = getGrade(totalScore)

    return { breakdown, totalScore, grade }
  }

  const evaluatePersonalInfo = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    // Full Name (3 points)
    if (resumeData.personalInfo.fullName.trim()) {
      score += 3
    } else {
      issues.push("Missing full name")
      suggestions.push("Add your complete full name")
    }

    // Email (3 points)
    if (resumeData.personalInfo.email.trim()) {
      if (isValidEmail(resumeData.personalInfo.email)) {
        score += 3
      } else {
        score += 1
        issues.push("Invalid email format")
        suggestions.push("Use a professional email address")
      }
    } else {
      issues.push("Missing email address")
      suggestions.push("Add a professional email address")
    }

    // Phone (2 points)
    if (resumeData.personalInfo.phone.trim()) {
      score += 2
    } else {
      issues.push("Missing phone number")
      suggestions.push("Add your phone number for contact")
    }

    // Location (2 points)
    if (resumeData.personalInfo.location.trim()) {
      score += 2
    } else {
      suggestions.push("Add your location (city, state)")
    }

    // LinkedIn (2 points)
    if (resumeData.personalInfo.linkedin.trim()) {
      score += 2
    } else {
      suggestions.push("Add your LinkedIn profile URL")
    }

    // Website/Portfolio (3 points)
    if (resumeData.personalInfo.website.trim()) {
      score += 3
    } else {
      suggestions.push("Consider adding a portfolio or personal website")
    }

    return {
      category: "Personal Information",
      score,
      maxScore: 15,
      status: score >= 12 ? "excellent" : score >= 9 ? "good" : score >= 6 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const evaluateSummary = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    if (!resumeData.personalInfo.summary.trim()) {
      issues.push("Missing professional summary")
      suggestions.push("Add a compelling 2-3 sentence professional summary")
      return {
        category: "Professional Summary",
        score: 0,
        maxScore: 15,
        status: "poor",
        issues,
        suggestions,
      }
    }

    const summary = resumeData.personalInfo.summary.trim()
    const wordCount = summary.split(" ").length
    const sentences = summary.split(/[.!?]+/).filter((s) => s.trim().length > 0).length

    // Length check (5 points)
    if (wordCount >= 30 && wordCount <= 80) {
      score += 5
    } else if (wordCount >= 20 && wordCount <= 100) {
      score += 3
    } else {
      score += 1
      if (wordCount < 20) {
        issues.push("Summary too short")
        suggestions.push("Expand your summary to 30-80 words")
      } else {
        issues.push("Summary too long")
        suggestions.push("Shorten your summary to 30-80 words")
      }
    }

    // Structure check (5 points)
    if (sentences >= 2 && sentences <= 4) {
      score += 5
    } else {
      score += 2
      suggestions.push("Use 2-4 clear sentences in your summary")
    }

    // Content quality (5 points)
    const hasKeywords = /\b(experienced?|skilled?|professional|expert|specialist|leader|manager)\b/i.test(summary)
    const hasNumbers = /\d+/.test(summary)
    const hasAction = /\b(led|managed|developed|created|implemented|achieved|improved)\b/i.test(summary)

    if (hasKeywords && hasAction) score += 3
    else if (hasKeywords || hasAction) score += 2
    else score += 1

    if (hasNumbers) score += 2
    else suggestions.push("Include quantifiable achievements in your summary")

    return {
      category: "Professional Summary",
      score,
      maxScore: 15,
      status: score >= 12 ? "excellent" : score >= 9 ? "good" : score >= 6 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const evaluateExperience = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    if (resumeData.experience.length === 0) {
      issues.push("No work experience added")
      suggestions.push("Add at least 2-3 work experiences")
      return {
        category: "Work Experience",
        score: 0,
        maxScore: 30,
        status: "poor",
        issues,
        suggestions,
      }
    }

    // Number of experiences (8 points)
    if (resumeData.experience.length >= 3) {
      score += 8
    } else if (resumeData.experience.length >= 2) {
      score += 6
    } else {
      score += 3
      suggestions.push("Add more work experiences (aim for 3+)")
    }

    // Experience completeness (10 points)
    let completeExperiences = 0
    resumeData.experience.forEach((exp) => {
      if (exp.company && exp.position && exp.startDate && exp.description.length > 50) {
        completeExperiences++
      }
    })

    if (completeExperiences === resumeData.experience.length && completeExperiences >= 2) {
      score += 10
    } else if (completeExperiences >= Math.ceil(resumeData.experience.length * 0.7)) {
      score += 7
    } else {
      score += 4
      issues.push("Incomplete experience entries")
      suggestions.push("Complete all experience entries with detailed descriptions")
    }

    // Description quality (12 points)
    let qualityDescriptions = 0
    let hasQuantifiableResults = 0
    let hasActionVerbs = 0

    resumeData.experience.forEach((exp) => {
      const desc = exp.description
      if (desc.length >= 100) qualityDescriptions++
      if (/\d+%|\d+\+|\$\d+|\d+ (people|team|projects|clients)/i.test(desc)) hasQuantifiableResults++
      if (/\b(led|managed|developed|created|implemented|achieved|improved|increased|reduced|optimized)\b/i.test(desc))
        hasActionVerbs++
    })

    // Quality descriptions (4 points)
    if (qualityDescriptions >= Math.ceil(resumeData.experience.length * 0.8)) {
      score += 4
    } else if (qualityDescriptions >= Math.ceil(resumeData.experience.length * 0.5)) {
      score += 2
    } else {
      suggestions.push("Write more detailed job descriptions (100+ words)")
    }

    // Quantifiable results (4 points)
    if (hasQuantifiableResults >= Math.ceil(resumeData.experience.length * 0.7)) {
      score += 4
    } else if (hasQuantifiableResults >= 1) {
      score += 2
    } else {
      issues.push("Missing quantifiable achievements")
      suggestions.push("Add numbers, percentages, and measurable results")
    }

    // Action verbs (4 points)
    if (hasActionVerbs >= Math.ceil(resumeData.experience.length * 0.8)) {
      score += 4
    } else if (hasActionVerbs >= Math.ceil(resumeData.experience.length * 0.5)) {
      score += 2
    } else {
      suggestions.push("Use strong action verbs (led, achieved, implemented)")
    }

    return {
      category: "Work Experience",
      score,
      maxScore: 30,
      status: score >= 25 ? "excellent" : score >= 20 ? "good" : score >= 12 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const evaluateEducation = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    if (resumeData.education.length === 0) {
      issues.push("No education added")
      suggestions.push("Add your educational background")
      return {
        category: "Education",
        score: 0,
        maxScore: 15,
        status: "poor",
        issues,
        suggestions,
      }
    }

    // Has education (8 points)
    score += 8

    // Education completeness (7 points)
    let completeEducation = 0
    resumeData.education.forEach((edu) => {
      if (edu.institution && edu.degree && edu.field && edu.startDate && edu.endDate) {
        completeEducation++
      }
    })

    if (completeEducation === resumeData.education.length) {
      score += 7
    } else if (completeEducation >= Math.ceil(resumeData.education.length * 0.7)) {
      score += 5
    } else {
      score += 2
      suggestions.push("Complete all education entries with dates and details")
    }

    return {
      category: "Education",
      score,
      maxScore: 15,
      status: score >= 12 ? "excellent" : score >= 9 ? "good" : score >= 6 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const evaluateSkills = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    if (resumeData.skills.length === 0) {
      issues.push("No skills added")
      suggestions.push("Add relevant technical and soft skills")
      return {
        category: "Skills",
        score: 0,
        maxScore: 15,
        status: "poor",
        issues,
        suggestions,
      }
    }

    // Number of skills (8 points)
    if (resumeData.skills.length >= 8) {
      score += 8
    } else if (resumeData.skills.length >= 5) {
      score += 6
    } else if (resumeData.skills.length >= 3) {
      score += 4
    } else {
      score += 2
      suggestions.push("Add more skills (aim for 8+ relevant skills)")
    }

    // Skill diversity (7 points)
    const categories = new Set(resumeData.skills.map((skill) => skill.category))
    if (categories.size >= 3) {
      score += 7
    } else if (categories.size >= 2) {
      score += 5
    } else {
      score += 2
      suggestions.push("Add skills from different categories (Technical, Soft, Language)")
    }

    return {
      category: "Skills",
      score,
      maxScore: 15,
      status: score >= 12 ? "excellent" : score >= 9 ? "good" : score >= 6 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const evaluateContentQuality = (): ScoreBreakdown => {
    let score = 0
    const issues: string[] = []
    const suggestions: string[] = []

    // Overall content length (5 points)
    const totalContent = resumeData.personalInfo.summary + resumeData.experience.map((e) => e.description).join(" ")

    if (totalContent.length >= 500) {
      score += 5
    } else if (totalContent.length >= 300) {
      score += 3
    } else {
      score += 1
      suggestions.push("Add more detailed content throughout your resume")
    }

    // Consistency (5 points)
    const hasConsistentDates = resumeData.experience.every((exp) => exp.startDate)
    const hasConsistentCompanies = resumeData.experience.every((exp) => exp.company)

    if (hasConsistentDates && hasConsistentCompanies) {
      score += 5
    } else {
      score += 2
      suggestions.push("Ensure all entries have consistent formatting and complete information")
    }

    return {
      category: "Content Quality",
      score,
      maxScore: 10,
      status: score >= 8 ? "excellent" : score >= 6 ? "good" : score >= 4 ? "needs-improvement" : "poor",
      issues,
      suggestions,
    }
  }

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const getGrade = (score: number): string => {
    if (score >= 90) return "A+"
    if (score >= 85) return "A"
    if (score >= 80) return "A-"
    if (score >= 75) return "B+"
    if (score >= 70) return "B"
    if (score >= 65) return "B-"
    if (score >= 60) return "C+"
    if (score >= 55) return "C"
    if (score >= 50) return "C-"
    if (score >= 45) return "D+"
    if (score >= 40) return "D"
    return "F"
  }

  const generateSmartSuggestions = (breakdown: ScoreBreakdown[]): string[] => {
    const suggestions: string[] = []

    breakdown.forEach((category) => {
      if (category.status === "poor" || category.status === "needs-improvement") {
        suggestions.push(...category.suggestions.slice(0, 2))
      }
    })

    return suggestions.slice(0, 6) // Limit to top 6 suggestions
  }

  const { breakdown, totalScore, grade } = getDetailedScore()

  return (
    <Card className="bg-white/60 backdrop-blur-sm border border-white/30 shadow-xl">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
          </div>
          <div>
            <CardTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Resume Analyzer
            </CardTitle>
            <CardDescription className="text-gray-600 font-medium">
              Advanced scoring with detailed feedback
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enhanced Resume Score */}
        <div className="relative p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full -translate-y-10 translate-x-10"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-yellow-500" />
                <div>
                  <span className="font-bold text-gray-800 text-lg">Resume Score</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      className={`${
                        totalScore >= 85
                          ? "bg-green-500"
                          : totalScore >= 70
                            ? "bg-yellow-500"
                            : totalScore >= 55
                              ? "bg-orange-500"
                              : "bg-red-500"
                      } text-white`}
                    >
                      Grade {grade}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowDetailedScore(!showDetailedScore)}
                      className="text-xs"
                    >
                      <BarChart3 className="w-3 h-3 mr-1" />
                      {showDetailedScore ? "Hide" : "Show"} Details
                    </Button>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-3xl font-bold ${
                    totalScore >= 85
                      ? "text-green-600"
                      : totalScore >= 70
                        ? "text-yellow-600"
                        : totalScore >= 55
                          ? "text-orange-600"
                          : "text-red-600"
                  }`}
                >
                  {totalScore}
                </div>
                <div className="text-gray-500 font-medium">/100</div>
              </div>
            </div>

            <Progress value={totalScore} className="h-4 mb-3" />

            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>
                {totalScore >= 90
                  ? "🏆 Outstanding!"
                  : totalScore >= 80
                    ? "🎉 Excellent!"
                    : totalScore >= 70
                      ? "👍 Good progress"
                      : totalScore >= 55
                        ? "📈 Needs improvement"
                        : "🚀 Let's build this up!"}
              </span>
              <span>{totalScore >= 70 ? "ATS Ready" : "Needs Work"}</span>
            </div>
          </div>
        </div>

        {/* Detailed Score Breakdown */}
        {showDetailedScore && (
          <div className="space-y-4">
            <h4 className="font-bold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-500" />
              Detailed Breakdown
            </h4>
            <div className="space-y-3">
              {breakdown.map((category, index) => (
                <div key={index} className="p-4 bg-white/80 rounded-xl border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {category.status === "excellent" && <CheckCircle className="w-4 h-4 text-green-500" />}
                      {category.status === "good" && <CheckCircle className="w-4 h-4 text-blue-500" />}
                      {category.status === "needs-improvement" && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                      {category.status === "poor" && <XCircle className="w-4 h-4 text-red-500" />}
                      <span className="font-medium text-gray-800">{category.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">
                        {category.score}/{category.maxScore}
                      </span>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          category.status === "excellent"
                            ? "bg-green-100 text-green-800"
                            : category.status === "good"
                              ? "bg-blue-100 text-blue-800"
                              : category.status === "needs-improvement"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                        }`}
                      >
                        {category.status.replace("-", " ")}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={(category.score / category.maxScore) * 100} className="h-2 mb-2" />
                  {category.issues.length > 0 && (
                    <div className="text-xs text-red-600 mb-1">Issues: {category.issues.join(", ")}</div>
                  )}
                  {category.suggestions.length > 0 && (
                    <div className="text-xs text-blue-600">
                      Suggestions: {category.suggestions.slice(0, 2).join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Improvements */}
        <div className="space-y-3">
          <h4 className="font-bold text-gray-800 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            Priority Improvements
          </h4>
          <div className="space-y-2">
            {breakdown
              .filter((cat) => cat.status === "poor" || cat.status === "needs-improvement")
              .slice(0, 3)
              .map((category, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100"
                >
                  <Target className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-orange-800">{category.category}</span>
                    <p className="text-xs text-orange-700">{category.suggestions[0]}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* AI Analysis Button */}
        <Button
          onClick={analyzeResume}
          disabled={isAnalyzing}
          className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 py-6"
        >
          <Sparkles className="w-5 h-5" />
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Analyzing Resume...
            </>
          ) : (
            "Get Advanced AI Analysis"
          )}
        </Button>

        {/* AI Suggestions */}
        {suggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-bold text-gray-800 flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-500" />
              AI Recommendations
            </h4>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="p-4 bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 border border-yellow-200 rounded-xl"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Lightbulb className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-800 leading-relaxed">{suggestion}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Pro Tips */}
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 border border-emerald-200 rounded-xl">
            <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
              <Star className="w-4 h-4 text-emerald-600" />💡 Pro Scoring Tips
            </h4>
            <div className="space-y-2 text-sm text-emerald-700">
              <p>
                <strong>90+ (A+):</strong> Executive-level resume with quantified achievements
              </p>
              <p>
                <strong>80-89 (A):</strong> Strong professional resume, ATS-optimized
              </p>
              <p>
                <strong>70-79 (B):</strong> Good resume with room for improvement
              </p>
              <p>
                <strong>60-69 (C):</strong> Basic resume, needs significant enhancement
              </p>
              <p>
                <strong>Below 60:</strong> Requires major improvements before job applications
              </p>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200 rounded-xl">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600" />🎯 ATS Optimization
            </h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Scores above 70 are typically ATS-friendly. Focus on keywords, quantifiable results, and consistent
              formatting to improve your chances with applicant tracking systems.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
