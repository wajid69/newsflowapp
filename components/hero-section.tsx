"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, User, Eye, ChevronLeft, ChevronRight } from "lucide-react"
import newsData from "@/data/news.json"

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const featuredArticles = newsData.articles.filter((article) => article.featured).slice(0, 3)
  const sideArticles = newsData.articles.filter((article) => !article.featured).slice(0, 4)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredArticles.length)
    }, 8000)

    return () => clearInterval(timer)
  }, [featuredArticles.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`
    }
    return views.toString()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="relative h-[500px] rounded-xl overflow-hidden group">
            {featuredArticles.map((article, index) => (
              <div
                key={article.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white">{article.category}</Badge>
                    {article.breaking && (
                      <Badge className="bg-yellow-500 text-black animate-pulse font-bold">BREAKING</Badge>
                    )}
                  </div>

                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{article.title}</h1>

                  <p className="text-gray-200 text-lg mb-6 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center space-x-6 mb-6 text-gray-300 text-sm">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>{formatViews(article.views)} views</span>
                    </div>
                  </div>

                  <Link href={`/article/${article.slug}`}>
                    <Button className="bg-red-600 hover:bg-red-700 text-white">Read Full Story</Button>
                  </Link>
                </div>
              </div>
            ))}

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextSlide}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {featuredArticles.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? "bg-white w-8" : "bg-white/50"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Latest News</h2>
            <Link href="/latest" className="text-red-600 hover:text-red-700 text-sm font-medium">
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {sideArticles.map((article, index) => (
              <Link key={article.id} href={`/article/${article.slug}`}>
                <div className="flex space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
                  <div className="flex-shrink-0">
                    <span className="text-2xl font-bold text-gray-300 dark:text-gray-600">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {article.category}
                      </Badge>
                      {article.breaking && (
                        <Badge className="bg-red-600 text-white text-xs animate-pulse">BREAKING</Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {article.title}
                    </h3>
                    <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{formatDate(article.publishedAt)}</span>
                      <span>•</span>
                      <span>{formatViews(article.views)} views</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
