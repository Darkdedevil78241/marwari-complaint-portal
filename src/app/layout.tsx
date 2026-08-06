import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import { AuthProvider } from "@/context/AuthContext";
import { UserProvider } from "@/context/UserContext";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Marwari College Complaint Portal",
  description: "Report and track campus issues until they are resolved.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning is required for next-themes to work properly
    <html lang="en" suppressHydrationWarning>
      <body className="bg-amber-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased min-h-screen flex flex-col transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>
            <UserProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm border-t border-gray-800">
                <p>© 2026 Marwari College Complaint Portal. Empowering better campuses.</p>
              </footer>
            </UserProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}