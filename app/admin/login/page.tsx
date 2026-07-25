import type { Metadata } from "next";
import { Card } from "@heroui/react";
import { AdminLoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin login — Aeon Sign",
  description: "Sign in to view Aeon Sign Live Demo registrations.",
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <Card className="w-full max-w-sm">
        <Card.Header>
          <Card.Title>Admin login</Card.Title>
          <Card.Description>Sign in to view registrations.</Card.Description>
        </Card.Header>
        <Card.Content>
          <AdminLoginForm />
        </Card.Content>
      </Card>
    </main>
  );
}
