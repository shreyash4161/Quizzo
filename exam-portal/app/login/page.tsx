"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserCircle2, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"student" | "admin">("student");
  const [isClient, setIsClient] = useState(false);
  const router = useRouter(); // Next.js router

  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      console.log("Attempting login...");

      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, role: selectedRole }),
      });

      console.log("Response received:", response);

      const data = await response.json();
      console.log("Response data:", data);

      if (!response.ok) {
        throw new Error(data.message || "Invalid login credentials");
      }

      console.log("Login successful! Redirecting to dashboard...");

      // Store user info in localStorage
      localStorage.setItem("user", JSON.stringify({ username, role: selectedRole }));

      // Use Next.js router for redirection
      router.push("/dashboard");

      // Fallback: force redirection using window.location
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 500);

    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center login-background">
      <div className="relative z-10 w-full max-w-md px-4">
        <Card className="login-card">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">QUIZNET</CardTitle>
            <CardDescription>The next generation learning platform</CardDescription>
          </CardHeader>
          <CardContent>
            {isClient && (
              <Tabs
                defaultValue="student"
                className="w-full"
                onValueChange={(value) => setSelectedRole(value as "student" | "admin")}
              >
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="student">
                    <UserCircle2 className="w-4 h-4" />
                    Student
                  </TabsTrigger>
                  <TabsTrigger value="admin">
                    <ShieldCheck className="w-4 h-4" />
                    Admin
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="student">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Username</Label>
                      <Input
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    {error && <p className="text-red-500">{error}</p>}
                    <Button type="submit" disabled={isLoading} className="w-full">
                      {isLoading ? "Logging in..." : `Login as ${selectedRole}`}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            )}
          </CardContent>
          <CardFooter className="text-center text-sm text-muted-foreground">
            <p className="w-full opacity-75">
              Demo credentials: username: student, password: student123
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
