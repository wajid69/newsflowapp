"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Home, 
  Search, 
  ArrowLeft, 
  Newspaper, 
  TrendingUp,
  Globe,
  Zap
} from "lucide-react"
import { useState, useEffect } from "react"

export default function NotFound() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const quickLinks = [
    { name: "Latest News", href: "/latest", icon: Newspaper },
    { name: "Trending", href: "/trending", icon: TrendingUp },
    { name: "Search", href: "/search", icon: Search },
    { name: "Categories", href: "/", icon: Globe },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Main 404 Card */}
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-white/20 dark:border-gray-800/20 shadow-2xl">
          <CardContent className="p-12 text-center">
            {/* 404 Number */}
            <div className="mb-8">
              <h1 className="text-9xl font-bold bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-pulse">
                404
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-purple-600 mx-auto rounded-full animate-pulse"></div>
            </div>

            {/* Error Message */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Oops! Page Not Found
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                The page you're looking for seems to have wandered off into the digital wilderness. 
                Don't worry, we've got plenty of amazing content waiting for you!
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                asChild
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Link href="/" className="flex items-center space-x-2">
                  <Home className="w-5 h-5" />
                  <span>Go Home</span>
                </Link>
              </Button>
              
              <Button 
                asChild
                variant="outline"
                className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Link href="/search" className="flex items-center space-x-2">
                  <Search className="w-5 h-5" />
                  <span>Search News</span>
                </Link>
              </Button>
            </div>

          </CardContent>
        </Card>

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 animate-bounce">
          <div className="w-4 h-4 bg-red-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-20 right-20 animate-bounce delay-1000">
          <div className="w-3 h-3 bg-blue-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-20 left-20 animate-bounce delay-500">
          <div className="w-5 h-5 bg-purple-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-10 right-10 animate-bounce delay-1500">
          <div className="w-2 h-2 bg-green-400 rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  )
} 