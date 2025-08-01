"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, X } from "lucide-react"
import type { Skill } from "@/types/resume"

interface SkillsFormProps {
  data: Skill[]
  onChange: (data: Skill[]) => void
}

export function SkillsForm({ data, onChange }: SkillsFormProps) {
  const [newSkill, setNewSkill] = useState({
    name: "",
    level: "Intermediate" as Skill["level"],
    category: "Technical" as Skill["category"],
  })

  const addSkill = () => {
    if (!newSkill.name.trim()) return

    const skill: Skill = {
      id: Date.now().toString(),
      ...newSkill,
    }

    onChange([...data, skill])
    setNewSkill({
      name: "",
      level: "Intermediate",
      category: "Technical",
    })
  }

  const removeSkill = (id: string) => {
    onChange(data.filter((skill) => skill.id !== id))
  }

  const suggestedSkills = {
    Technical: ["JavaScript", "React", "Node.js", "Python", "SQL", "AWS", "Docker", "Git"],
    Soft: ["Leadership", "Communication", "Problem Solving", "Team Work", "Project Management"],
    Language: ["English", "Spanish", "French", "German", "Mandarin"],
  }

  const addSuggestedSkill = (skillName: string, category: Skill["category"]) => {
    if (data.some((skill) => skill.name.toLowerCase() === skillName.toLowerCase())) return

    const skill: Skill = {
      id: Date.now().toString(),
      name: skillName,
      level: "Intermediate",
      category,
    }

    onChange([...data, skill])
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
          <CardDescription>Add your technical and soft skills</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="skillName">Skill Name</Label>
              <Input
                id="skillName"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                placeholder="e.g., JavaScript, Leadership"
                onKeyPress={(e) => e.key === "Enter" && addSkill()}
              />
            </div>
            <div>
              <Label htmlFor="skillLevel">Level</Label>
              <Select
                value={newSkill.level}
                onValueChange={(value: Skill["level"]) => setNewSkill({ ...newSkill, level: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="Expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="skillCategory">Category</Label>
              <Select
                value={newSkill.category}
                onValueChange={(value: Skill["category"]) => setNewSkill({ ...newSkill, category: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Technical">Technical</SelectItem>
                  <SelectItem value="Soft">Soft Skills</SelectItem>
                  <SelectItem value="Language">Language</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button onClick={addSkill} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Skill
          </Button>
        </CardContent>
      </Card>

      {/* Current Skills */}
      {data.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Skills ({data.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {data.map((skill) => (
                <Badge key={skill.id} variant="secondary" className="flex items-center gap-2 px-3 py-1">
                  <span>{skill.name}</span>
                  <span className="text-xs opacity-70">({skill.level})</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkill(skill.id)}
                    className="h-4 w-4 p-0 hover:bg-transparent"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Suggested Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Suggested Skills</CardTitle>
          <CardDescription>Click to add popular skills in different categories</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(suggestedSkills).map(([category, skills]) => (
            <div key={category}>
              <h4 className="font-medium mb-2">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skillName) => (
                  <Button
                    key={skillName}
                    variant="outline"
                    size="sm"
                    onClick={() => addSuggestedSkill(skillName, category as Skill["category"])}
                    disabled={data.some((skill) => skill.name.toLowerCase() === skillName.toLowerCase())}
                    className="h-8"
                  >
                    {skillName}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
