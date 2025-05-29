"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { examCategories } from "@/lib/exam-categories";
import { StudentManagement } from "@/components/admin/student-management";
import { ExamManagement } from "@/components/admin/exam-management";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  // Fix hydration mismatch issue
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Redirect to login if no user after authentication check
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  // Show a loading message while verifying authentication
  if (!isClient || isLoading) {
    return <p className="text-center mt-10 text-lg">Verifying authentication...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Logo />
            <h1 className="text-xl font-bold">QUIZNET</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {user?.role === "admin" ? <AdminDashboard /> : <StudentDashboard />}
      </main>
    </div>
  );
}

function StudentDashboard() {
  const router = useRouter();

  const handleExamSelect = (examId: string) => {
    router.push(`/exams/${examId}/instructions`);
  };

  return (
    <>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <p className="text-gray-600">Select an exam category to begin</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examCategories.map((category) => (
          <Card key={category.id} className="overflow-hidden transition-all duration-200 hover:shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-md ${category.color}`}>
                  <category.icon className="h-5 w-5" />
                </div>
                <CardTitle>{category.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{category.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleExamSelect(category.id)}>
                Start Exam
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}

function AdminDashboard() {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Admin Dashboard</h2>
        <p className="text-gray-600">Manage exams, students, and view statistics</p>
      </div>

      <Tabs defaultValue="exams" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="exams">Exam Management</TabsTrigger>
          <TabsTrigger value="students">Student Management</TabsTrigger>
        </TabsList>

        <TabsContent value="exams" className="mt-0">
          <ExamManagement />
        </TabsContent>

        <TabsContent value="students" className="mt-0">
          <StudentManagement />
        </TabsContent>
      </Tabs>
    </>
  );
}
