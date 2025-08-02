"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"
import newsData from "@/data/news.json"

export function FeaturedCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const featuredArticles = newsData.articles.filter((article) => article.featured)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredArticles.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [featuredArticles.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  if (featuredArticles.length === 0) return null

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 dark:from-blue-900/40 dark:to-purple-900/40 backdrop-blur-sm">
      <div className="absolute inset-0">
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
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-8">
          <div className="max-w-2xl">
            {featuredArticles[currentSlide] && (
              <>
                <div className="flex items-center space-x-2 mb-4">
                  <Badge className="bg-blue-600 hover:bg-blue-700">{featuredArticles[currentSlide].category}</Badge>
                  {featuredArticles[currentSlide].breaking && (
                    <Badge className="bg-red-600 hover:bg-red-700 animate-pulse">BREAKING</Badge>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {featuredArticles[currentSlide].title}
                </h1>
                <p className="text-lg text-gray-200 mb-6 line-clamp-2">{featuredArticles[currentSlide].excerpt}</p>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-gray-300 text-sm">By {featuredArticles[currentSlide].author}</span>
                  <div className="flex items-center space-x-1 text-gray-300 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>{featuredArticles[currentSlide].readTime}</span>
                  </div>
                </div>
                <Link href={`/article/${featuredArticles[currentSlide].slug}`}>
                  <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                    Read Full Story
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {featuredArticles.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? "bg-white w-8" : "bg-white/50"}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}
