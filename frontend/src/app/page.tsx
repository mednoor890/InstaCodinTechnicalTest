"use client";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { LoginForm } from "../components/LoginForm";
import { ManagementPage } from "../components/ManagemenPage";
function AppContent() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return isAuthenticated ? <ManagementPage /> : <LoginForm />;
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
