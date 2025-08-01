"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, Lightbulb, ArrowRight } from "lucide-react"
import type { ResumeData } from "@/types/resume"

interface NavigationHelperProps {
  activeTab: string
  resumeData: ResumeData
}

export function NavigationHelper({ activeTab, resumeData }: NavigationHelperProps) {
  const getTabStatus = (tab: string) => {
    switch (tab) {
      case "personal":
        const hasName = resumeData.personalInfo.fullName.trim() !== ""
        const hasEmail = resumeData.personalInfo.email.trim() !== ""
        const hasSummary = resumeData.personalInfo.summary.trim() !== ""

        return {
          isValid: hasName && hasEmail,
          isComplete: hasName && hasEmail && hasSummary,
          requirements: [
            { text: "Full Name", completed: hasName, required: true },
            { text: "Email Address", completed: hasEmail, required: true },
            { text: "Professional Summary", completed: hasSummary, required: false },
            { text: "Phone Number", completed: resumeData.personalInfo.phone.trim() !== "", required: false },
          ],
        }

      case "experience":
        const hasExperience = resumeData.experience.length > 0
        const hasDetailedExperience = resumeData.experience.some((exp) => exp.description.length > 50)

        return {
          isValid: true, // Experience is optional
          isComplete: hasExperience && hasDetailedExperience,
          requirements: [
            { text: "At least one work experience", completed: hasExperience, required: false },
            { text: "Detailed job descriptions", completed: hasDetailedExperience, required: false },
          ],
        }

      case "education":
        const hasEducation = resumeData.education.length > 0

        return {
          isValid: true, // Education is optional
          isComplete: hasEducation,
          requirements: [{ text: "Educational background", completed: hasEducation, required: false }],
        }

      case "skills":
        const hasMinSkills = resumeData.skills.length >= 3
        const hasGoodSkills = resumeData.skills.length >= 6

        return {
          isValid: true, // Skills are optional but recommended
          isComplete: hasGoodSkills,
          requirements: [
            { text: "At least 3 skills", completed: hasMinSkills, required: false },
            { text: "6+ skills (recommended)", completed: hasGoodSkills, required: false },
          ],
        }

      case "template":
        return {
          isValid: true,
          isComplete: true,
          requirements: [{ text: "Template selected", completed: true, required: true }],
        }

      default:
        return { isValid: true, isComplete: true, requirements: [] }
    }
  }

  const getTabTips = (tab: string) => {
    switch (tab) {
      case "personal":
        return [
          "Use your full legal name as it appears on official documents",
          "Add a professional email address (avoid nicknames)",
          "Include a 2-3 sentence summary highlighting your key strengths",
        ]

      case "experience":
        return [
          "List experiences in reverse chronological order (most recent first)",
          "Use action verbs like 'Led', 'Implemented', 'Achieved'",
          "Quantify your achievements with numbers and percentages",
        ]

      case "education":
        return [
          "Include your highest degree first",
          "Add GPA if it's 3.5 or higher",
          "Include relevant coursework, honors, or achievements",
        ]

      case "skills":
        return [
          "Mix technical and soft skills relevant to your target role",
          "Be honest about your skill levels",
          "Include programming languages, tools, and certifications",
        ]

      case "template":
        return [
          "Modern template works well for tech and creative roles",
          "Classic template is perfect for traditional industries",
          "Choose based on your industry and personal preference",
        ]

      default:
        return []
    }
  }

  const status = getTabStatus(activeTab)
  const tips = getTabTips(activeTab)

  return (
    <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border border-blue-200/50 shadow-sm">
      <CardContent className="p-6 space-y-4">
        {/* Section Status */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 capitalize">{activeTab} Section</h3>
          <div className="flex items-center gap-2">
            {status.isComplete ? (
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Complete
              </Badge>
            ) : status.isValid ? (
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                <AlertCircle className="w-3 h-3 mr-1" />
                In Progress
              </Badge>
            ) : (
              <Badge className="bg-red-100 text-red-800 border-red-200">
                <AlertCircle className="w-3 h-3 mr-1" />
                Required
              </Badge>
            )}
          </div>
        </div>

        {/* Requirements Checklist */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Requirements:</h4>
          <div className="space-y-1">
            {status.requirements.map((req, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    req.completed
                      ? "bg-green-500 text-white"
                      : req.required
                        ? "bg-red-200 text-red-600"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {req.completed ? "✓" : req.required ? "!" : "○"}
                </div>
                <span className={req.completed ? "text-green-700" : req.required ? "text-red-700" : "text-gray-600"}>
                  {req.text}
                  {req.required && <span className="text-red-500 ml-1">*</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        {tips.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700 flex items-center gap-1">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              Tips:
            </h4>
            <div className="space-y-1">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  <ArrowRight className="w-3 h-3 mt-0.5 text-blue-500 flex-shrink-0" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
