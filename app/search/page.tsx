"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Search, Clock, Eye, User } from "lucide-react"
import newsData from "@/data/news.json"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const category = searchParams.get("category") || "All Categories"
  const [results, setResults] = useState<any[]>([])
  const [sortBy, setSortBy] = useState("relevance")

  useEffect(() => {
    if (query) {
      let filtered = newsData.articles.filter((article) => {
        const matchesQuery =
          article.title.toLowerCase().includes(query.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          article.content.toLowerCase().includes(query.toLowerCase()) ||
          article.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())) ||
          article.author.toLowerCase().includes(query.toLowerCase())

        const matchesCategory = category === "All Categories" || article.category === category

        return matchesQuery && matchesCategory
      })

      if (sortBy === "date") {
        filtered = filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      } else if (sortBy === "views") {
        filtered = filtered.sort((a, b) => b.views - a.views)
      } else {
        filtered = filtered.sort((a, b) => {
          const aScore = calculateRelevanceScore(a, query)
          const bScore = calculateRelevanceScore(b, query)
          return bScore - aScore
        })
      }

      setResults(filtered)
    }
  }, [query, category, sortBy])

  const calculateRelevanceScore = (article: any, searchQuery: string) => {
    let score = 0
    const lowerQuery = searchQuery.toLowerCase()

    if (article.title.toLowerCase().includes(lowerQuery)) score += 10
    if (article.excerpt.toLowerCase().includes(lowerQuery)) score += 5
    if (article.tags.some((tag: string) => tag.toLowerCase().includes(lowerQuery))) score += 8
    if (article.breaking) score += 3
    if (article.featured) score += 2

    return score
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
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
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6 hover:bg-gray-100 dark:hover:bg-gray-800">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Search className="h-8 w-8 text-red-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Search Results</h1>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-gray-600 dark:text-gray-400">
                Results for: <span className="font-semibold text-gray-900 dark:text-white">"{query}"</span>
              </p>
              {category !== "All Categories" && (
                <Badge variant="secondary" className="w-fit">
                  Category: {category}
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-sm">
                {results.length} results found
              </Badge>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="date">Sort by Date</option>
                <option value="views">Sort by Views</option>
              </select>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="text-center py-16">
            <Search className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Results Found</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              We couldn't find any articles matching your search criteria. Try adjusting your search terms or browse our
              categories.
            </p>
            <Link href="/">
              <Button className="bg-red-600 hover:bg-red-700 text-white">Browse All News</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((article) => (
              <Link key={article.id} href={`/article/${article.slug}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-gray-200 dark:border-gray-700 h-full">
                  <div className="relative">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <Badge className="bg-blue-600 text-white">{article.category}</Badge>
                      {article.breaking && <Badge className="bg-red-600 text-white animate-pulse">BREAKING</Badge>}
                    </div>
                  </div>

                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{formatViews(article.views)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                      <span>{article.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
