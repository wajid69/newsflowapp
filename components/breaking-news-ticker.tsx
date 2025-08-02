"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import newsData from "@/data/news.json"

export function BreakingNewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  const breakingNews = newsData.articles.filter((article) => article.breaking)

  useEffect(() => {
    setMounted(true)
    if (breakingNews.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % breakingNews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [breakingNews.length])

  if (!mounted || breakingNews.length === 0) return null

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Badge className="bg-white text-red-600 font-bold mr-4 animate-pulse">BREAKING NEWS</Badge>
          <div className="flex-1 overflow-hidden">
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {breakingNews.map((article) => (
                <div key={article.id} className="flex-shrink-0 w-full">
                  <Link href={`/article/${article.slug}`} className="block hover:underline">
                    <span className="text-sm font-medium">{article.title}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="flex space-x-1 ml-4">
            {breakingNews.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
