"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Pencil,
  Plus,
  Trash2,
  Search,
  Clock,
  FileText,
  CheckSquare,
  BookOpen,
  HelpCircle,
  ListChecks,
  Settings,
  Tag,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { toast } from "@/components/ui/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { useExams } from "@/contexts/exam-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { examCategories } from "@/lib/exam-categories"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function ExamManagement() {
  const { user } = useAuth()
  const { exams, addExam, updateExam, removeExam } = useExams()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [examToDelete, setExamToDelete] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("basic")

  const [editExam, setEditExam] = useState<{
    id?: string
    title: string
    subject: string
    description: string
    duration: number
    questionCount: number
    optionsPerQuestion: number
    multipleChoice: boolean
    passingScore: number
  } | null>(null)

  const handleAddNew = () => {
    setEditExam({
      title: "",
      subject: "",
      description: "",
      duration: 30,
      questionCount: 10,
      optionsPerQuestion: 4,
      multipleChoice: false,
      passingScore: 60,
    })
    setActiveTab("basic")
    setIsDialogOpen(true)
  }

  const handleEdit = (exam: any) => {
    setEditExam({
      id: exam.id,
      title: exam.title,
      subject: exam.subject,
      description: exam.description,
      duration: exam.duration,
      questionCount: exam.questionCount,
      optionsPerQuestion: exam.optionsPerQuestion,
      multipleChoice: exam.multipleChoice,
      passingScore: exam.passingScore,
    })
    setActiveTab("basic")
    setIsDialogOpen(true)
  }

  const handleDelete = (examId: string) => {
    setExamToDelete(examId)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!examToDelete) return

    try {
      await removeExam(examToDelete)
      toast({
        title: "Success",
        description: "Exam removed successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove exam",
        variant: "destructive",
      })
    } finally {
      setIsDeleteDialogOpen(false)
      setExamToDelete(null)
    }
  }

  const handleSave = async () => {
    if (!editExam) return

    // Validate form
    if (!editExam.title.trim()) {
      toast({
        title: "Validation Error",
        description: "Exam title is required",
        variant: "destructive",
      })
      setActiveTab("basic")
      return
    }

    if (!editExam.subject.trim()) {
      toast({
        title: "Validation Error",
        description: "Subject is required",
        variant: "destructive",
      })
      setActiveTab("basic")
      return
    }

    try {
      if (editExam.id) {
        // Update existing exam
        await updateExam({
          ...editExam,
          id: editExam.id,
        })
        toast({
          title: "Success",
          description: "Exam updated successfully",
        })
      } else {
        // Add new exam
        await addExam(editExam)
        toast({
          title: "Success",
          description: "Exam added successfully",
        })
      }
      setIsDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save exam information",
        variant: "destructive",
      })
    }
  }

  const filteredExams = exams.filter(
    (exam) =>
      exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Get category color for a subject
  const getSubjectColor = (subject: string) => {
    const category = examCategories.find((cat) => cat.title.toLowerCase() === subject.toLowerCase())
    return category?.color || "bg-gray-100 text-gray-700"
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-primary" />
              Exam Management
            </CardTitle>
            <CardDescription>Create and manage subject-specific exams</CardDescription>
          </div>
          <Button
            onClick={handleAddNew}
            className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
          >
            <Plus className="h-4 w-4" />
            Create Exam
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search exams..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Questions</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="w-[120px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExams.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                    {searchQuery ? "No exams match your search" : "No exams found"}
                  </TableCell>
                </TableRow>
              ) : (
                filteredExams.map((exam) => (
                  <TableRow key={exam.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">{exam.title}</TableCell>
                    <TableCell>
                      <Badge className={cn("font-normal", getSubjectColor(exam.subject))}>{exam.subject}</Badge>
                    </TableCell>
                    <TableCell className="flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      {exam.questionCount} questions
                    </TableCell>
                    <TableCell className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                      {exam.duration} minutes
                    </TableCell>
                    <TableCell>
                      <Badge variant={exam.multipleChoice ? "secondary" : "outline"}>
                        {exam.multipleChoice ? "Multiple Choice" : "Single Choice"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(exam)}>
                                <Pencil className="h-4 w-4" />
                                <span className="sr-only">Edit</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Edit Exam</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(exam.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Delete Exam</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden">
            <DialogHeader className="px-6 pt-6 pb-2">
              <DialogTitle className="text-2xl flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                {editExam?.id ? "Edit Exam" : "Create New Exam"}
              </DialogTitle>
              <DialogDescription>
                {editExam?.id ? "Update exam details and settings." : "Configure a new subject-specific exam."}
              </DialogDescription>
            </DialogHeader>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="px-6">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="basic" className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Basic Details
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Advanced Settings
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="px-6">
                <TabsContent value="basic" className="mt-0 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title" className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-primary" />
                        Exam Title
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="title"
                        value={editExam?.title || ""}
                        onChange={(e) => setEditExam((prev) => (prev ? { ...prev, title: e.target.value } : null))}
                        placeholder="Enter exam title"
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="subject" className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Subject
                        <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={editExam?.subject || ""}
                        onValueChange={(value) => setEditExam((prev) => (prev ? { ...prev, subject: value } : null))}
                      >
                        <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-primary/20">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {examCategories.map((category) => (
                            <SelectItem key={category.id} value={category.title}>
                              <div className="flex items-center gap-2">
                                <div className={`p-1 rounded-md ${category.color}`}>
                                  <category.icon className="h-3 w-3" />
                                </div>
                                {category.title}
                              </div>
                            </SelectItem>
                          ))}
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {editExam?.subject === "Other" && (
                        <Input
                          className="mt-2"
                          placeholder="Enter custom subject"
                          value={editExam?.subject === "Other" ? "" : editExam?.subject || ""}
                          onChange={(e) => setEditExam((prev) => (prev ? { ...prev, subject: e.target.value } : null))}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="description" className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary" />
                      Description
                    </Label>
                    <Input
                      id="description"
                      value={editExam?.description || ""}
                      onChange={(e) => setEditExam((prev) => (prev ? { ...prev, description: e.target.value } : null))}
                      placeholder="Enter a brief description of the exam"
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="duration" className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        Exam Duration (minutes)
                      </Label>
                      <div className="flex items-center gap-4">
                        <Slider
                          id="duration"
                          min={5}
                          max={180}
                          step={5}
                          value={[editExam?.duration || 30]}
                          onValueChange={(value) =>
                            setEditExam((prev) => (prev ? { ...prev, duration: value[0] } : null))
                          }
                          className="flex-1"
                        />
                        <div className="w-16">
                          <Input
                            type="number"
                            min={5}
                            max={180}
                            value={editExam?.duration || 30}
                            onChange={(e) =>
                              setEditExam((prev) =>
                                prev ? { ...prev, duration: Number.parseInt(e.target.value) } : null,
                              )
                            }
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="passingScore" className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        Passing Score (%)
                      </Label>
                      <div className="flex items-center gap-4">
                        <Slider
                          id="passingScore"
                          min={1}
                          max={100}
                          step={1}
                          value={[editExam?.passingScore || 60]}
                          onValueChange={(value) =>
                            setEditExam((prev) => (prev ? { ...prev, passingScore: value[0] } : null))
                          }
                          className="flex-1"
                        />
                        <div className="w-16">
                          <Input
                            type="number"
                            min={1}
                            max={100}
                            value={editExam?.passingScore || 60}
                            onChange={(e) =>
                              setEditExam((prev) =>
                                prev ? { ...prev, passingScore: Number.parseInt(e.target.value) } : null,
                              )
                            }
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="mt-0 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="questionCount" className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        Number of Questions
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground ml-1" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Total number of questions in the exam</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </Label>
                      <div className="flex items-center gap-4">
                        <Slider
                          id="questionCount"
                          min={1}
                          max={50}
                          step={1}
                          value={[editExam?.questionCount || 10]}
                          onValueChange={(value) =>
                            setEditExam((prev) => (prev ? { ...prev, questionCount: value[0] } : null))
                          }
                          className="flex-1"
                        />
                        <div className="w-16">
                          <Input
                            type="number"
                            min={1}
                            max={50}
                            value={editExam?.questionCount || 10}
                            onChange={(e) =>
                              setEditExam((prev) =>
                                prev ? { ...prev, questionCount: Number.parseInt(e.target.value) } : null,
                              )
                            }
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="optionsPerQuestion" className="flex items-center gap-2">
                        <ListChecks className="h-4 w-4 text-primary" />
                        Options Per Question
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground ml-1" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Number of answer choices for each question</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </Label>
                      <div className="flex items-center gap-4">
                        <Slider
                          id="optionsPerQuestion"
                          min={2}
                          max={6}
                          step={1}
                          value={[editExam?.optionsPerQuestion || 4]}
                          onValueChange={(value) =>
                            setEditExam((prev) => (prev ? { ...prev, optionsPerQuestion: value[0] } : null))
                          }
                          className="flex-1"
                        />
                        <div className="w-16">
                          <Input
                            type="number"
                            min={2}
                            max={6}
                            value={editExam?.optionsPerQuestion || 4}
                            onChange={(e) =>
                              setEditExam((prev) =>
                                prev ? { ...prev, optionsPerQuestion: Number.parseInt(e.target.value) } : null,
                              )
                            }
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center">
                        <Label htmlFor="multipleChoice" className="flex items-center gap-2 cursor-pointer">
                          <CheckSquare className="h-4 w-4 text-primary" />
                          Allow Multiple Choice Answers
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-3.5 w-3.5 text-muted-foreground ml-1" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>If enabled, students can select multiple answers for each question</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </Label>
                        <Switch
                          id="multipleChoice"
                          checked={editExam?.multipleChoice || false}
                          onCheckedChange={(checked) =>
                            setEditExam((prev) => (prev ? { ...prev, multipleChoice: checked } : null))
                          }
                          className="ml-auto"
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {editExam?.multipleChoice
                          ? "Students can select multiple correct answers"
                          : "Students can select only one answer per question"}
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>

            <Separator className="my-2" />

            <DialogFooter className="px-6 py-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
              >
                {editExam?.id ? "Update Exam" : "Create Exam"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the exam and all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  )
}

