"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Sparkles } from "lucide-react"
import type { Experience } from "@/types/resume"

interface ExperienceFormProps {
  data: Experience[]
  onChange: (data: Experience[]) => void
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const [editingId, setEditingId] = useState<string | null>(null)

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      achievements: [],
    }
    onChange([...data, newExperience])
    setEditingId(newExperience.id)
  }

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    onChange(data.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const deleteExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id))
  }

  const generateAIDescription = async (experience: Experience) => {
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Dynamic description templates based on different roles and industries
    const descriptionTemplates = [
      // Leadership focused
      `Spearheaded ${getRandomAction()} initiatives at ${experience.company}, resulting in ${getRandomMetric()}. Led cross-functional teams of ${getRandomNumber(5, 25)} members to deliver ${getRandomOutcome()}. Implemented strategic solutions that ${getRandomImpact()}.`,

      // Results focused
      `Achieved ${getRandomMetric()} while working as ${experience.position} at ${experience.company}. Optimized ${getRandomProcess()} processes, leading to ${getRandomImprovement()}. Collaborated with ${getRandomDepartment()} teams to ${getRandomAction()}.`,

      // Innovation focused
      `Developed and launched ${getRandomProject()} at ${experience.company}, driving ${getRandomMetric()}. Utilized ${getRandomSkills()} to streamline operations and enhance ${getRandomArea()}. Successfully managed ${getRandomResponsibility()}.`,

      // Problem-solving focused
      `Identified and resolved critical ${getRandomChallenge()} at ${experience.company}, improving ${getRandomMetric()}. Designed innovative solutions that ${getRandomImpact()}. Mentored ${getRandomNumber(3, 15)} team members in ${getRandomSkills()}.`,

      // Growth focused
      `Contributed to ${getRandomMetric()} growth at ${experience.company} through strategic ${getRandomAction()}. Built and maintained relationships with ${getRandomStakeholder()}, resulting in ${getRandomOutcome()}. Exceeded performance targets by ${getRandomNumber(10, 50)}%.`,

      // Technical focused
      `Engineered robust ${getRandomTechSolution()} at ${experience.company}, enhancing ${getRandomMetric()}. Implemented ${getRandomTechnology()} solutions that reduced ${getRandomProcess()} time by ${getRandomNumber(20, 60)}%. Collaborated with ${getRandomDepartment()} to deliver ${getRandomProject()}.`,
    ]

    // Helper functions for dynamic content
    function getRandomAction() {
      const actions = [
        "digital transformation",
        "process optimization",
        "strategic planning",
        "team development",
        "product innovation",
        "customer experience",
        "operational excellence",
        "market expansion",
        "quality improvement",
        "cost reduction",
        "revenue generation",
        "workflow automation",
      ]
      return actions[Math.floor(Math.random() * actions.length)]
    }

    function getRandomMetric() {
      const metrics = [
        "25% increase in efficiency",
        "40% cost reduction",
        "60% improvement in customer satisfaction",
        "30% revenue growth",
        "50% faster delivery times",
        "35% increase in productivity",
        "45% reduction in processing time",
        "20% improvement in quality scores",
        "55% increase in user engagement",
        "30% boost in team performance",
      ]
      return metrics[Math.floor(Math.random() * metrics.length)]
    }

    function getRandomOutcome() {
      const outcomes = [
        "exceptional project results",
        "improved customer satisfaction",
        "enhanced operational efficiency",
        "successful product launches",
        "streamlined business processes",
        "innovative solutions",
        "increased market share",
        "improved team collaboration",
        "enhanced user experience",
        "sustainable business growth",
      ]
      return outcomes[Math.floor(Math.random() * outcomes.length)]
    }

    function getRandomImpact() {
      const impacts = [
        "transformed business operations",
        "enhanced competitive positioning",
        "improved stakeholder satisfaction",
        "accelerated time-to-market",
        "strengthened customer relationships",
        "optimized resource allocation",
        "increased operational scalability",
        "enhanced data-driven decision making",
        "improved risk management",
        "fostered innovation culture",
      ]
      return impacts[Math.floor(Math.random() * impacts.length)]
    }

    function getRandomProcess() {
      const processes = [
        "workflow",
        "communication",
        "project management",
        "quality assurance",
        "customer service",
        "data analysis",
        "reporting",
        "inventory management",
        "recruitment",
        "training",
        "compliance",
        "vendor management",
      ]
      return processes[Math.floor(Math.random() * processes.length)]
    }

    function getRandomImprovement() {
      const improvements = [
        "significant cost savings",
        "enhanced productivity",
        "improved accuracy",
        "faster turnaround times",
        "better resource utilization",
        "increased automation",
        "enhanced quality control",
        "improved customer retention",
        "streamlined operations",
        "better risk mitigation",
      ]
      return improvements[Math.floor(Math.random() * improvements.length)]
    }

    function getRandomDepartment() {
      const departments = [
        "engineering",
        "marketing",
        "sales",
        "product",
        "design",
        "operations",
        "finance",
        "HR",
        "customer success",
        "business development",
        "IT",
        "legal",
      ]
      return departments[Math.floor(Math.random() * departments.length)]
    }

    function getRandomProject() {
      const projects = [
        "innovative software solutions",
        "comprehensive training programs",
        "strategic partnerships",
        "customer feedback systems",
        "performance monitoring tools",
        "automated workflows",
        "data analytics platforms",
        "mobile applications",
        "integration systems",
        "quality frameworks",
      ]
      return projects[Math.floor(Math.random() * projects.length)]
    }

    function getRandomSkills() {
      const skills = [
        "advanced analytics",
        "project management methodologies",
        "agile practices",
        "leadership techniques",
        "communication strategies",
        "problem-solving frameworks",
        "technical expertise",
        "strategic thinking",
        "change management",
        "innovation methods",
      ]
      return skills[Math.floor(Math.random() * skills.length)]
    }

    function getRandomArea() {
      const areas = [
        "customer experience",
        "operational efficiency",
        "product quality",
        "team performance",
        "market positioning",
        "brand recognition",
        "user satisfaction",
        "business processes",
        "competitive advantage",
        "organizational culture",
      ]
      return areas[Math.floor(Math.random() * areas.length)]
    }

    function getRandomResponsibility() {
      const responsibilities = [
        "multiple high-priority projects",
        "cross-functional initiatives",
        "strategic partnerships",
        "team development programs",
        "customer relationship management",
        "vendor negotiations",
        "budget planning and execution",
        "performance optimization",
        "risk assessment",
        "compliance monitoring",
      ]
      return responsibilities[Math.floor(Math.random() * responsibilities.length)]
    }

    function getRandomChallenge() {
      const challenges = [
        "operational bottlenecks",
        "system inefficiencies",
        "communication gaps",
        "process redundancies",
        "quality issues",
        "resource constraints",
        "performance gaps",
        "integration challenges",
        "scalability issues",
        "compliance concerns",
      ]
      return challenges[Math.floor(Math.random() * challenges.length)]
    }

    function getRandomStakeholder() {
      const stakeholders = [
        "key clients",
        "strategic partners",
        "senior executives",
        "external vendors",
        "industry experts",
        "regulatory bodies",
        "investor groups",
        "customer segments",
        "technology partners",
        "community leaders",
      ]
      return stakeholders[Math.floor(Math.random() * stakeholders.length)]
    }

    function getRandomTechSolution() {
      const solutions = [
        "cloud-based platforms",
        "API integrations",
        "database architectures",
        "mobile applications",
        "automation systems",
        "analytics dashboards",
        "security frameworks",
        "monitoring tools",
        "deployment pipelines",
        "scalable infrastructures",
      ]
      return solutions[Math.floor(Math.random() * solutions.length)]
    }

    function getRandomTechnology() {
      const technologies = [
        "machine learning",
        "cloud computing",
        "microservices",
        "containerization",
        "data visualization",
        "API development",
        "DevOps",
        "cybersecurity",
        "blockchain",
        "artificial intelligence",
      ]
      return technologies[Math.floor(Math.random() * technologies.length)]
    }

    function getRandomNumber(min: number, max: number) {
      return Math.floor(Math.random() * (max - min + 1)) + min
    }

    // Select a random template
    const selectedTemplate = descriptionTemplates[Math.floor(Math.random() * descriptionTemplates.length)]

    updateExperience(experience.id, "description", selectedTemplate)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Work Experience</CardTitle>
              <CardDescription>Add your professional work experience</CardDescription>
            </div>
            <Button onClick={addExperience} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Experience
            </Button>
          </div>
        </CardHeader>
      </Card>

      {data.map((experience) => (
        <Card key={experience.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{experience.position || "New Position"}</CardTitle>
                {experience.company && <CardDescription>{experience.company}</CardDescription>}
              </div>
              <div className="flex items-center gap-2">
                {experience.current && <Badge>Current</Badge>}
                <Button variant="outline" size="sm" onClick={() => deleteExperience(experience.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor={`company-${experience.id}`}>Company *</Label>
                <Input
                  id={`company-${experience.id}`}
                  value={experience.company}
                  onChange={(e) => updateExperience(experience.id, "company", e.target.value)}
                  placeholder="Company Name"
                  required
                />
              </div>
              <div>
                <Label htmlFor={`position-${experience.id}`}>Position *</Label>
                <Input
                  id={`position-${experience.id}`}
                  value={experience.position}
                  onChange={(e) => updateExperience(experience.id, "position", e.target.value)}
                  placeholder="Job Title"
                  required
                />
              </div>
              <div>
                <Label htmlFor={`startDate-${experience.id}`}>Start Date</Label>
                <Input
                  id={`startDate-${experience.id}`}
                  type="month"
                  value={experience.startDate}
                  onChange={(e) => updateExperience(experience.id, "startDate", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor={`endDate-${experience.id}`}>End Date</Label>
                <Input
                  id={`endDate-${experience.id}`}
                  type="month"
                  value={experience.endDate}
                  onChange={(e) => updateExperience(experience.id, "endDate", e.target.value)}
                  disabled={experience.current}
                />
                <div className="flex items-center space-x-2 mt-2">
                  <Checkbox
                    id={`current-${experience.id}`}
                    checked={experience.current}
                    onCheckedChange={(checked) => {
                      updateExperience(experience.id, "current", checked)
                      if (checked) {
                        updateExperience(experience.id, "endDate", "")
                      }
                    }}
                  />
                  <Label htmlFor={`current-${experience.id}`} className="text-sm">
                    I currently work here
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor={`description-${experience.id}`}>Job Description</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => generateAIDescription(experience)}
                  className="flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  AI Generate
                </Button>
              </div>
              <Textarea
                id={`description-${experience.id}`}
                value={experience.description}
                onChange={(e) => updateExperience(experience.id, "description", e.target.value)}
                placeholder="Describe your role, responsibilities, and key achievements..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {data.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500 mb-4">No work experience added yet</p>
            <Button onClick={addExperience} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Your First Experience
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
