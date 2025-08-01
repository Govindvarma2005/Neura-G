"use client"

import { useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Briefcase, Palette, FileText, Users, Code } from "lucide-react"

interface TemplateSelectorProps {
  selectedTemplate: string
  onChange: (template: string) => void
}

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary design with subtle colors",
    preview: "bg-gradient-to-br from-blue-50 to-white",
    popular: true,
    category: "Professional",
    icon: <Zap className="w-4 h-4" />,
    bestFor: "Tech, Startups, Creative roles",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout with serif fonts",
    preview: "bg-gradient-to-br from-gray-50 to-white",
    popular: false,
    category: "Traditional",
    icon: <Briefcase className="w-4 h-4" />,
    bestFor: "Finance, Law, Corporate",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold design with vibrant colors for creative roles",
    preview: "bg-gradient-to-br from-purple-50 to-pink-50",
    popular: true,
    category: "Creative",
    icon: <Palette className="w-4 h-4" />,
    bestFor: "Design, Marketing, Arts",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and clean with focus on content",
    preview: "bg-white border-2 border-gray-200",
    popular: false,
    category: "Simple",
    icon: <FileText className="w-4 h-4" />,
    bestFor: "Any industry, ATS-friendly",
  },
  // NEW TEMPLATES
  {
    id: "plain",
    name: "Plain Text",
    description: "Ultra-simple black and white design",
    preview: "bg-white border border-gray-300",
    popular: false,
    category: "Simple",
    icon: <FileText className="w-4 h-4" />,
    bestFor: "ATS systems, Conservative industries",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Sophisticated design for senior positions",
    preview: "bg-gradient-to-br from-slate-100 to-gray-50",
    popular: true,
    category: "Professional",
    icon: <Users className="w-4 h-4" />,
    bestFor: "C-level, Management, Consulting",
  },
  {
    id: "tech",
    name: "Tech Pro",
    description: "Modern tech-focused design with clean lines",
    preview: "bg-gradient-to-br from-cyan-50 to-blue-50",
    popular: true,
    category: "Tech",
    icon: <Code className="w-4 h-4" />,
    bestFor: "Software, Engineering, IT",
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Refined design with elegant typography",
    preview: "bg-gradient-to-br from-rose-50 to-orange-50",
    popular: false,
    category: "Creative",
    icon: <Star className="w-4 h-4" />,
    bestFor: "Fashion, Luxury, Hospitality",
  },
  {
    id: "academic",
    name: "Academic",
    description: "Clean layout perfect for academic positions",
    preview: "bg-gradient-to-br from-green-50 to-emerald-50",
    popular: false,
    category: "Academic",
    icon: <FileText className="w-4 h-4" />,
    bestFor: "Education, Research, Non-profit",
  },
  {
    id: "bold",
    name: "Bold Impact",
    description: "Eye-catching design that stands out",
    preview: "bg-gradient-to-br from-orange-50 to-red-50",
    popular: false,
    category: "Creative",
    icon: <Zap className="w-4 h-4" />,
    bestFor: "Sales, Marketing, Entrepreneurship",
  },
  {
    id: "sidebar",
    name: "Sidebar",
    description: "Two-column layout with sidebar for skills",
    preview: "bg-gradient-to-r from-indigo-50 to-white",
    popular: true,
    category: "Professional",
    icon: <Briefcase className="w-4 h-4" />,
    bestFor: "Most industries, Skills-heavy roles",
  },
  {
    id: "timeline",
    name: "Timeline",
    description: "Chronological timeline design",
    preview: "bg-gradient-to-br from-teal-50 to-cyan-50",
    popular: false,
    category: "Creative",
    icon: <Star className="w-4 h-4" />,
    bestFor: "Project managers, Consultants",
  },
]

const categories = ["All", "Simple", "Professional", "Creative", "Tech", "Academic", "Traditional"]

export function TemplateSelector({ selectedTemplate, onChange }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredTemplates =
    selectedCategory === "All" ? templates : templates.filter((template) => template.category === selectedCategory)

  return (
    <div className="space-y-6">
      <Card className="bg-white/60 backdrop-blur-sm border border-white/30 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Choose Your Template
              </span>
              <CardDescription className="text-gray-600 font-medium mt-1">
                Select a template that best fits your industry and personal style
              </CardDescription>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "bg-white hover:bg-gray-50 border-gray-200"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className={`relative border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedTemplate === template.id
                    ? "border-blue-500 bg-blue-50 shadow-xl shadow-blue-500/20"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-lg bg-white/80"
                }`}
                onClick={() => onChange(template.id)}
              >
                {/* Selection Indicator */}
                {selectedTemplate === template.id && (
                  <div className="absolute top-3 right-3 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {template.popular && (
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 shadow-lg">
                      <Star className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                  <Badge variant="secondary" className="bg-white/80 text-gray-700 border border-gray-200">
                    {template.category}
                  </Badge>
                </div>

                {/* Template Preview */}
                <div
                  className={`w-full h-40 rounded-xl mb-4 mt-8 ${template.preview} flex items-center justify-center relative overflow-hidden`}
                >
                  {/* Mock Resume Content */}
                  <div className="text-center p-4 w-full">
                    <div className="flex items-center justify-center mb-3">{template.icon}</div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-400 rounded w-3/4 mx-auto opacity-60"></div>
                      <div className="h-2 bg-gray-300 rounded w-1/2 mx-auto opacity-40"></div>
                      <div className="h-2 bg-gray-300 rounded w-2/3 mx-auto opacity-40"></div>
                      <div className="mt-3 space-y-1">
                        <div className="h-1 bg-gray-300 rounded w-full opacity-30"></div>
                        <div className="h-1 bg-gray-300 rounded w-5/6 opacity-30"></div>
                        <div className="h-1 bg-gray-300 rounded w-4/5 opacity-30"></div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Template Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{template.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{template.description}</p>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                    <p className="text-xs font-medium text-blue-800">
                      <span className="font-semibold">Best for:</span> {template.bestFor}
                    </p>
                  </div>

                  <Button
                    variant={selectedTemplate === template.id ? "default" : "outline"}
                    size="sm"
                    className={`w-full transition-all duration-300 ${
                      selectedTemplate === template.id
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                        : "bg-white hover:bg-gray-50 border-gray-200"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onChange(template.id)
                    }}
                  >
                    {selectedTemplate === template.id ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Selected
                      </>
                    ) : (
                      "Select Template"
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Template Recommendation */}
          <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 border border-yellow-200 rounded-2xl">
            <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />💡 Template Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-gray-700 mb-2">🏢 Corporate/Finance:</p>
                <p className="text-gray-600">Classic, Executive, Plain Text</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700 mb-2">💻 Tech/Engineering:</p>
                <p className="text-gray-600">Tech Pro, Modern, Sidebar</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700 mb-2">🎨 Creative/Design:</p>
                <p className="text-gray-600">Creative, Elegant, Bold Impact</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700 mb-2">🎓 Academic/Research:</p>
                <p className="text-gray-600">Academic, Plain Text, Minimal</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
