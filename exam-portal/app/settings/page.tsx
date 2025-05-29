"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/components/ui/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { User, Mail, Lock, Eye, EyeOff, CheckCircle2, XCircle, AlertCircle, Shield, UserCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
  const { user, updateUser } = useAuth()
  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [passwordFeedback, setPasswordFeedback] = useState("")

  // Password validation criteria
  const hasMinLength = newPassword.length >= 8
  const hasUpperCase = /[A-Z]/.test(newPassword)
  const hasLowerCase = /[a-z]/.test(newPassword)
  const hasNumber = /[0-9]/.test(newPassword)
  const hasSpecialChar = /[^A-Za-z0-9]/.test(newPassword)

  // Calculate password strength
  useEffect(() => {
    let strength = 0
    if (hasMinLength) strength += 20
    if (hasUpperCase) strength += 20
    if (hasLowerCase) strength += 20
    if (hasNumber) strength += 20
    if (hasSpecialChar) strength += 20

    setPasswordStrength(strength)

    if (strength < 40) {
      setPasswordFeedback("Weak password")
    } else if (strength < 80) {
      setPasswordFeedback("Moderate password")
    } else {
      setPasswordFeedback("Strong password")
    }
  }, [hasMinLength, hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar])

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      updateUser({ name, email })

      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match.",
        variant: "destructive",
      })
      return
    }

    if (passwordStrength < 60) {
      toast({
        title: "Weak Password",
        description: "Please choose a stronger password for better security.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Password Updated",
        description: "Your password has been successfully changed.",
      })

      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to change password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 40) return "bg-destructive"
    if (passwordStrength < 80) return "bg-amber-500"
    return "bg-green-500"
  }

  return (
    <div className="container max-w-4xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <UserCircle className="h-4 w-4" />
            Profile Information
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Profile Information
              </CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid gap-3">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="max-w-md transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="max-w-md transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-0">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Change Password
              </CardTitle>
              <CardDescription>Update your password to keep your account secure</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleChangePassword} className="space-y-6">
                <div className="grid gap-3">
                  <Label htmlFor="currentPassword" className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    Current Password
                  </Label>
                  <div className="relative max-w-md">
                    <Input
                      id="currentPassword"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="grid gap-3">
                  <Label htmlFor="newPassword" className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    New Password
                  </Label>
                  <div className="relative max-w-md">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {newPassword && (
                    <div className="space-y-2 max-w-md">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Password strength:</span>
                        <span
                          className={cn(
                            "text-sm font-medium",
                            passwordStrength < 40
                              ? "text-destructive"
                              : passwordStrength < 80
                                ? "text-amber-500"
                                : "text-green-500",
                          )}
                        >
                          {passwordFeedback}
                        </span>
                      </div>
                      <Progress
                        value={passwordStrength}
                        className="h-2"
                        indicatorClassName={getPasswordStrengthColor()}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        <div
                          className={cn(
                            "flex items-center gap-2 text-sm",
                            hasMinLength ? "text-green-500" : "text-muted-foreground",
                          )}
                        >
                          {hasMinLength ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          At least 8 characters
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-2 text-sm",
                            hasUpperCase ? "text-green-500" : "text-muted-foreground",
                          )}
                        >
                          {hasUpperCase ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          Uppercase letter
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-2 text-sm",
                            hasLowerCase ? "text-green-500" : "text-muted-foreground",
                          )}
                        >
                          {hasLowerCase ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          Lowercase letter
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-2 text-sm",
                            hasNumber ? "text-green-500" : "text-muted-foreground",
                          )}
                        >
                          {hasNumber ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          Number
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-2 text-sm",
                            hasSpecialChar ? "text-green-500" : "text-muted-foreground",
                          )}
                        >
                          {hasSpecialChar ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          Special character
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-3">
                  <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    Confirm New Password
                  </Label>
                  <div className="relative max-w-md">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {confirmPassword && newPassword && confirmPassword !== newPassword && (
                    <div className="flex items-center gap-2 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4" />
                      Passwords do not match
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || newPassword !== confirmPassword || passwordStrength < 60}
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
                >
                  {isLoading ? "Changing Password..." : "Change Password"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

