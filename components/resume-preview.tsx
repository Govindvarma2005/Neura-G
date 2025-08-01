"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, Phone, Globe, Linkedin, Calendar } from "lucide-react"
import type { ResumeData } from "@/types/resume"

interface ResumePreviewProps {
  data: ResumeData
}

export function ResumePreview({ data }: ResumePreviewProps) {
  // Prevent layout shifts with stable dimensions
  const containerStyle = {
    minHeight: "1000px",
    maxWidth: "210mm", // A4 width
    margin: "0 auto",
    contain: "layout style paint",
    willChange: "auto",
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  const getTemplateStyles = () => {
    switch (data.template) {
      case "modern":
        return {
          container: "bg-white shadow-2xl",
          header: "bg-gradient-to-r from-blue-600 to-blue-700 text-white",
          section: "border-l-4 border-blue-600 pl-4 mb-6",
          accent: "text-blue-600",
          title: "text-2xl font-bold",
          subtitle: "text-lg font-semibold",
          body: "text-gray-700",
        }

      case "classic":
        return {
          container: "bg-white shadow-lg border border-gray-200",
          header: "bg-gray-800 text-white",
          section: "border-l-4 border-gray-800 pl-4 mb-6",
          accent: "text-gray-800",
          title: "text-2xl font-bold font-serif",
          subtitle: "text-lg font-semibold font-serif",
          body: "text-gray-700 font-serif",
        }

      case "creative":
        return {
          container: "bg-white shadow-2xl border-t-4 border-purple-500",
          header: "bg-gradient-to-r from-purple-600 to-pink-600 text-white",
          section: "border-l-4 border-purple-600 pl-4 mb-6",
          accent: "text-purple-600",
          title: "text-2xl font-bold",
          subtitle: "text-lg font-semibold",
          body: "text-gray-700",
        }

      case "minimal":
        return {
          container: "bg-white border border-gray-300",
          header: "bg-white text-gray-900 border-b border-gray-300 pb-4",
          section: "mb-6",
          accent: "text-gray-700",
          title: "text-xl font-medium",
          subtitle: "text-lg font-medium",
          body: "text-gray-600",
        }

      case "plain":
        return {
          container: "bg-white border border-gray-400",
          header: "bg-white text-black border-b-2 border-black pb-2",
          section: "mb-4",
          accent: "text-black",
          title: "text-xl font-bold uppercase tracking-wide",
          subtitle: "text-base font-bold",
          body: "text-black",
        }

      case "executive":
        return {
          container: "bg-white shadow-xl border-l-8 border-slate-600",
          header: "bg-gradient-to-r from-slate-700 to-gray-800 text-white",
          section: "border-l-2 border-slate-300 pl-6 mb-8",
          accent: "text-slate-700",
          title: "text-3xl font-light tracking-wide",
          subtitle: "text-xl font-medium",
          body: "text-gray-700 leading-relaxed",
        }

      case "tech":
        return {
          container: "bg-white shadow-2xl border border-cyan-200",
          header: "bg-gradient-to-r from-cyan-600 to-blue-600 text-white",
          section: "border-l-4 border-cyan-500 pl-4 mb-6 bg-cyan-50/30 py-2",
          accent: "text-cyan-600",
          title: "text-2xl font-bold font-mono",
          subtitle: "text-lg font-semibold font-mono",
          body: "text-gray-700",
        }

      case "elegant":
        return {
          container: "bg-white shadow-xl border-t-8 border-rose-400",
          header: "bg-gradient-to-r from-rose-500 to-orange-500 text-white",
          section: "border-l-2 border-rose-200 pl-6 mb-8",
          accent: "text-rose-600",
          title: "text-3xl font-light italic",
          subtitle: "text-xl font-medium italic",
          body: "text-gray-700 leading-relaxed",
        }

      case "academic":
        return {
          container: "bg-white shadow-lg border border-green-200",
          header: "bg-white text-gray-900 border-b-4 border-green-600 pb-4",
          section: "mb-8",
          accent: "text-green-700",
          title: "text-2xl font-bold text-center",
          subtitle: "text-lg font-semibold underline decoration-green-600",
          body: "text-gray-700 leading-relaxed",
        }

      case "bold":
        return {
          container: "bg-white shadow-2xl border-4 border-orange-500",
          header: "bg-gradient-to-r from-orange-600 to-red-600 text-white transform -skew-y-1",
          section: "border-l-8 border-orange-500 pl-6 mb-6 bg-orange-50/50 py-3",
          accent: "text-orange-600",
          title: "text-3xl font-black uppercase",
          subtitle: "text-xl font-bold uppercase tracking-wide",
          body: "text-gray-800 font-medium",
        }

      case "sidebar":
        return {
          container: "bg-white shadow-xl flex",
          header: "bg-gradient-to-b from-indigo-600 to-purple-700 text-white",
          section: "mb-6",
          accent: "text-indigo-600",
          title: "text-2xl font-bold",
          subtitle: "text-lg font-semibold",
          body: "text-gray-700",
        }

      case "timeline":
        return {
          container: "bg-white shadow-xl",
          header: "bg-gradient-to-r from-teal-600 to-cyan-600 text-white",
          section: "relative pl-8 mb-8 border-l-2 border-teal-300",
          accent: "text-teal-600",
          title: "text-2xl font-bold",
          subtitle: "text-lg font-semibold",
          body: "text-gray-700",
        }

      default:
        return {
          container: "bg-white shadow-lg",
          header: "bg-blue-600 text-white",
          section: "border-l-4 border-blue-600 pl-4 mb-6",
          accent: "text-blue-600",
          title: "text-2xl font-bold",
          subtitle: "text-lg font-semibold",
          body: "text-gray-700",
        }
    }
  }

  const styles = getTemplateStyles()

  // Special layout for sidebar template
  if (data.template === "sidebar") {
    return (
      <Card className={`${styles.container} overflow-hidden`} style={containerStyle}>
        <div className="flex min-h-[800px]">
          {/* Sidebar */}
          <div className={`w-1/3 ${styles.header} p-6`}>
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2">{data.personalInfo.fullName || "Your Name"}</h1>
              <div className="space-y-1 text-sm opacity-90">
                {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
                {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
                {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
              </div>
            </div>

            {/* Skills in Sidebar */}
            {data.skills.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-3 text-white">Skills</h3>
                <div className="space-y-2">
                  {data.skills.map((skill) => (
                    <div key={skill.id} className="bg-white/20 rounded px-3 py-1">
                      <div className="text-sm font-medium">{skill.name}</div>
                      <div className="text-xs opacity-75">{skill.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="w-2/3 p-8">
            {data.personalInfo.summary && (
              <div className={styles.section}>
                <h2 className={`${styles.subtitle} ${styles.accent} mb-3`}>Professional Summary</h2>
                <p className={`${styles.body} leading-relaxed`}>{data.personalInfo.summary}</p>
              </div>
            )}

            {data.experience.length > 0 && (
              <div className={styles.section}>
                <h2 className={`${styles.subtitle} ${styles.accent} mb-4`}>Experience</h2>
                <div className="space-y-4">
                  {data.experience.map((exp) => (
                    <div key={exp.id}>
                      <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                      <p className={`${styles.accent} font-medium`}>{exp.company}</p>
                      <p className="text-sm text-gray-600 mb-2">
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </p>
                      {exp.description && <p className={`${styles.body} text-sm`}>{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.education.length > 0 && (
              <div className={styles.section}>
                <h2 className={`${styles.subtitle} ${styles.accent} mb-4`}>Education</h2>
                <div className="space-y-3">
                  {data.education.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="font-semibold">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <p className={`${styles.accent} font-medium`}>{edu.institution}</p>
                      <p className="text-sm text-gray-600">
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    )
  }

  // Regular layout for other templates
  return (
    <Card className={`${styles.container}`} style={containerStyle}>
      <CardContent className="p-0">
        {/* Header */}
        <div className={`${styles.header} p-8 ${data.template === "bold" ? "mx-4 mt-4 rounded-lg" : ""}`}>
          <h1 className={`${styles.title} mb-2`}>{data.personalInfo.fullName || "Your Name"}</h1>
          <div className="flex flex-wrap gap-4 text-sm opacity-90">
            {data.personalInfo.email && (
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {data.personalInfo.email}
              </div>
            )}
            {data.personalInfo.phone && (
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                {data.personalInfo.phone}
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {data.personalInfo.location}
              </div>
            )}
            {data.personalInfo.linkedin && (
              <div className="flex items-center gap-1">
                <Linkedin className="w-4 h-4" />
                {data.personalInfo.linkedin}
              </div>
            )}
            {data.personalInfo.website && (
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                {data.personalInfo.website}
              </div>
            )}
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Professional Summary */}
          {data.personalInfo.summary && (
            <div className={styles.section}>
              <h2 className={`${styles.subtitle} ${styles.accent} mb-3`}>
                {data.template === "academic" ? "Research Interests" : "Professional Summary"}
              </h2>
              <p className={`${styles.body} leading-relaxed`}>{data.personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <div className={styles.section}>
              <h2 className={`${styles.subtitle} ${styles.accent} mb-4`}>
                {data.template === "timeline" && (
                  <div className="absolute -left-3 w-4 h-4 bg-teal-500 rounded-full border-2 border-white"></div>
                )}
                Professional Experience
              </h2>
              <div className="space-y-6">
                {data.experience.map((exp, index) => (
                  <div key={exp.id} className={data.template === "timeline" ? "relative" : ""}>
                    {data.template === "timeline" && (
                      <div className="absolute -left-3 w-4 h-4 bg-teal-300 rounded-full border-2 border-white mt-1"></div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className={`${styles.subtitle.replace("text-lg", "text-base")} text-gray-900`}>
                          {exp.position}
                        </h3>
                        <p className={`font-medium ${styles.accent}`}>{exp.company}</p>
                      </div>
                      <div className={`text-sm ${styles.body} text-right flex items-center gap-1`}>
                        {data.template === "tech" && <Calendar className="w-3 h-3" />}
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </div>
                    </div>
                    {exp.description && <p className={`${styles.body} leading-relaxed`}>{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <div className={styles.section}>
              <h2 className={`${styles.subtitle} ${styles.accent} mb-4`}>Education</h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className={`${styles.subtitle.replace("text-lg", "text-base")} text-gray-900`}>
                          {edu.degree} {edu.field && `in ${edu.field}`}
                        </h3>
                        <p className={`font-medium ${styles.accent}`}>{edu.institution}</p>
                      </div>
                      <div className={`text-sm ${styles.body} text-right`}>
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                        {edu.gpa && <div>GPA: {edu.gpa}</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills (for non-sidebar templates) */}
          {data.skills.length > 0 && data.template !== "sidebar" && (
            <div className={styles.section}>
              <h2 className={`${styles.subtitle} ${styles.accent} mb-4`}>Skills</h2>
              <div className="space-y-3">
                {["Technical", "Soft", "Language", "Other"].map((category) => {
                  const categorySkills = data.skills.filter((skill) => skill.category === category)
                  if (categorySkills.length === 0) return null

                  return (
                    <div key={category}>
                      <h4 className={`font-medium ${styles.body} mb-2`}>{category} Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {categorySkills.map((skill) => (
                          <Badge
                            key={skill.id}
                            variant="secondary"
                            className={`text-xs ${
                              data.template === "plain"
                                ? "bg-gray-100 text-black border border-gray-400"
                                : data.template === "tech"
                                  ? "bg-cyan-100 text-cyan-800 border border-cyan-200"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {skill.name} ({skill.level})
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
