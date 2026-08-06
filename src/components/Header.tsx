"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useUser } from "@/context/UserContext";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { isAdmin, isLoading: adminLoading, logout: adminLogout } = useAuth();
  const { user, isLoading: userLoading, logout: userLogout } = useUser();
  const pathname = usePathname();

  const handleAdminLogout = async () => {
    await adminLogout();
    window.location.href = "/";
  };

  const handleUserLogout = async () => {
    await userLogout();
    window.location.href = "/";
  };

  const stillLoading = adminLoading || userLoading;

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 dark:from-gray-900 dark:via-gray-800 dark:to-black text-white shadow-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title Section */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="bg-white/20 p-1 rounded-xl group-hover:bg-white/30 transition-all overflow-hidden flex items-center justify-center">
              <img 
                src="/logo.jpg" 
                alt="Marwari College Logo" 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover" 
              />
            </div>
            <div>
              {/* Scaled down text for mobile, normal size for screens (sm+) */}
              <h1 className="text-base sm:text-xl font-bold tracking-tight">Marwari College</h1>
              <p className="text-[10px] sm:text-xs text-blue-200 -mt-0.5 tracking-wider uppercase">Complaint Portal</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-2 sm:gap-2">
            
            {/* GenZ Navigation Links */}
            <div className="hidden md:flex items-center gap-1 mr-2 border-r border-white/20 pr-2">
                <Link
                  href="/"
                  className={`px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all ${
                    pathname === "/" ? "bg-white/15" : ""
                  }`}
                >
                  Home
                </Link>
                <Link href="/#about" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all">
                  About Us
                </Link>
                <Link href="/#team" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all">
                  Team
                </Link>
                <Link href="/#contact" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all">
                  Contact
                </Link>
            </div>

            {/* THEME TOGGLE COMPONENT */}
            <ThemeToggle />

            {/* Elevated Report Button - HIDDEN ON MOBILE (added hidden md:inline-flex) */}
            <Link
              href="/submit"
              className={`hidden md:inline-flex items-center px-4 py-2 rounded-full text-sm font-bold shadow-md transition-all transform hover:-translate-y-0.5 ml-1 sm:ml-2 ${
                pathname === "/submit" ? "bg-white text-blue-800" : "bg-white/10 hover:bg-white/25 text-white"
              }`}
            >
              + Report Issue
            </Link>

            {/* Authentication Logic Section */}
            {stillLoading ? (
              <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse ml-2" />
            ) : isAdmin ? (
              <>
                <div className="hidden sm:block w-px h-6 bg-white/20 mx-1" />
                <Link
                  href="/admin"
                  className={`hidden sm:flex px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all items-center gap-1.5 ${
                    pathname === "/admin" ? "bg-white/15" : ""
                  }`}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleAdminLogout}
                  className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-red-500/30 transition-all text-red-200 hover:text-red-100"
                >
                  Logout
                </button>
              </>
            ) : user ? (
              <>
                <div className="hidden sm:block w-px h-6 bg-white/20 mx-1" />
                <Link
                  href="/my-complaints"
                  className={`hidden sm:block px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/15 transition-all ${
                    pathname === "/my-complaints" ? "bg-white/15" : ""
                  }`}
                >
                  My Complaints
                </Link>
                <span className="hidden sm:block px-3 py-2 text-sm text-blue-100">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button
                  onClick={handleUserLogout}
                  className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-red-500/30 transition-all text-red-200 hover:text-red-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="hidden sm:block w-px h-6 bg-white/20 mx-1" />
                <Link
                  href="/login"
                  className="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-white text-blue-800 dark:text-gray-900 hover:bg-blue-50 shadow-md transition-all transform hover:-translate-y-0.5 ml-1"
                >
                  Login
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}