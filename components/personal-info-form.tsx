"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Sparkles, User, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react"
import type { PersonalInfo } from "@/types/resume"

interface PersonalInfoFormProps {
  data: PersonalInfo
  onChange: (data: PersonalInfo) => void
}

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)

  const handleInputChange = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...data,
      [field]: value,
    })
  }

  const generateAISummary = async () => {
    setIsGeneratingSummary(true)

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const aiSummary = `Experienced ${data.fullName ? "professional" : "individual"} with a strong background in technology and innovation. Passionate about creating impactful solutions and driving business growth through strategic thinking and technical expertise. Proven track record of delivering high-quality results in fast-paced environments.`

    handleInputChange("summary", aiSummary)
    setIsGeneratingSummary(false)
  }

  return (
    <Card className="bg-white/60 backdrop-blur-sm border border-white/30 shadow-xl">
      <CardHeader className="pb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Personal Information
            </CardTitle>
            <CardDescription className="text-gray-600 font-medium">
              Add your basic information and professional summary
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <User className="w-4 h-4 text-blue-500" />
              Full Name *
            </Label>
            <Input
              id="fullName"
              value={data.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              placeholder="John Doe"
              required
              className="bg-white/80 border-white/50 focus:bg-white focus:border-blue-300 transition-all duration-300"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Mail className="w-4 h-4 text-purple-500" />
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="john.doe@example.com"
              required
              className="bg-white/80 border-white/50 focus:bg-white focus:border-purple-300 transition-all duration-300"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Phone className="w-4 h-4 text-emerald-500" />
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              value={data.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="bg-white/80 border-white/50 focus:bg-white focus:border-emerald-300 transition-all duration-300"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <MapPin className="w-4 h-4 text-orange-500" />
              Location
            </Label>
            <Input
              id="location"
              value={data.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="New York, NY"
              className="bg-white/80 border-white/50 focus:bg-white focus:border-orange-300 transition-all duration-300"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Linkedin className="w-4 h-4 text-blue-600" />
              LinkedIn Profile
            </Label>
            <Input
              id="linkedin"
              value={data.linkedin}
              onChange={(e) => handleInputChange("linkedin", e.target.value)}
              placeholder="linkedin.com/in/johndoe"
              className="bg-white/80 border-white/50 focus:bg-white focus:border-blue-300 transition-all duration-300"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Globe className="w-4 h-4 text-indigo-500" />
              Website/Portfolio
            </Label>
            <Input
              id="website"
              value={data.website}
              onChange={(e) => handleInputChange("website", e.target.value)}
              placeholder="johndoe.com"
              className="bg-white/80 border-white/50 focus:bg-white focus:border-indigo-300 transition-all duration-300"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="summary" className="text-sm font-semibold text-gray-700">
              Professional Summary
            </Label>
            <Button
              variant="outline"
              size="sm"
              onClick={generateAISummary}
              disabled={isGeneratingSummary}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {isGeneratingSummary ? "Generating..." : "AI Generate"}
            </Button>
          </div>
          <Textarea
            id="summary"
            value={data.summary}
            onChange={(e) => handleInputChange("summary", e.target.value)}
            placeholder="Write a brief professional summary highlighting your key skills and experience..."
            rows={4}
            className="bg-white/80 border-white/50 focus:bg-white focus:border-purple-300 transition-all duration-300 resize-none"
          />
          <p className="text-xs text-gray-500 bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg border border-blue-100">
            💡 2-3 sentences highlighting your professional background and key strengths
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
