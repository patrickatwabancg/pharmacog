"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function NewProjectPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in to create a project");
      setLoading(false);
      return;
    }

    // Check if user has an account, if not create one
    let { data: accountMember } = await supabase
      .from("account_members")
      .select("account_id")
      .eq("user_id", user.id)
      .single();

    let accountId = accountMember?.account_id;

    if (!accountId) {
      // Create a personal account for the user
      const slug = `personal-${user.id.substring(0, 8)}`;
      const { data: newAccount, error: accountError } = await supabase
        .from("accounts")
        .insert({
          name: "Personal Account",
          slug,
        })
        .select()
        .single();

      if (accountError) {
        setError("Failed to create account: " + accountError.message);
        setLoading(false);
        return;
      }

      // Add user as account owner
      const { error: memberError } = await supabase
        .from("account_members")
        .insert({
          account_id: newAccount.id,
          user_id: user.id,
          role: "owner",
        });

      if (memberError) {
        setError("Failed to create account membership: " + memberError.message);
        setLoading(false);
        return;
      }

      accountId = newAccount.id;
    }

    // Create the project
    const { data: project, error: projectError } = await supabase
      .from("projects")
      .insert({
        account_id: accountId,
        name,
        description: description || null,
        status: "active",
      })
      .select()
      .single();

    if (projectError) {
      setError("Failed to create project: " + projectError.message);
      setLoading(false);
      return;
    }

    // Add user as project lead
    await supabase.from("project_members").insert({
      project_id: project.id,
      user_id: user.id,
      role: "lead",
    });

    router.push(`/projects/${project.id}`);
    router.refresh();
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <Link
          href="/projects"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Link>
      </div>

      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create New Project</CardTitle>
            <CardDescription>
              Set up a new consulting project for your team
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateProject}>
            <CardContent className="space-y-6">
              {error && (
                <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="name">Project Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="e.g., Drug Discovery Phase 1"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <textarea
                  id="description"
                  placeholder="Describe the project scope and objectives..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4">
              <Button variant="outline" type="button" asChild>
                <Link href="/projects">Cancel</Link>
              </Button>
              <Button type="submit" disabled={loading || !name.trim()}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Project
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
