"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, ChevronDown, Clock, TrendingUp, X } from "lucide-react"
import newsData from "@/data/news.json"

interface PowerfulSearchBarProps {
  onClose?: () => void
}

export function PowerfulSearchBar({ onClose }: PowerfulSearchBarProps) {
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [trendingTopics] = useState(["AI Breakthrough", "Climate Summit", "Quantum Computing", "Gene Therapy"])
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  const categories = ["All Categories", ...newsData.categories.map((cat) => cat.name)]

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (query.length > 1) {
      const filtered = newsData.articles
        .filter((article) => {
          const matchesQuery =
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
            article.content.toLowerCase().includes(query.toLowerCase()) ||
            article.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())) ||
            article.author.toLowerCase().includes(query.toLowerCase())

          const matchesCategory = selectedCategory === "All Categories" || article.category === selectedCategory

          return matchesQuery && matchesCategory
        })
        .sort((a, b) => {
          const aScore = calculateRelevanceScore(a, query)
          const bScore = calculateRelevanceScore(b, query)
          return bScore - aScore
        })
        .slice(0, 8)

      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(query.length === 0)
    }
  }, [query, selectedCategory])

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

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query
    if (finalQuery.trim()) {
      const newRecentSearches = [finalQuery, ...recentSearches.filter((s) => s !== finalQuery)].slice(0, 5)
      setRecentSearches(newRecentSearches)
      localStorage.setItem("recentSearches", JSON.stringify(newRecentSearches))

      router.push(`/search?q=${encodeURIComponent(finalQuery)}&category=${encodeURIComponent(selectedCategory)}`)
      setShowSuggestions(false)
      setQuery("")
      onClose?.()
    }
  }

  const handleSuggestionClick = (article: any) => {
    router.push(`/article/${article.slug}`)
    setShowSuggestions(false)
    setQuery("")
    onClose?.()
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem("recentSearches")
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="px-3 py-2 rounded-none border-r border-gray-300 dark:border-gray-600">
              <span className="text-xs font-medium max-w-20 truncate">
                {selectedCategory === "All Categories" ? "All" : selectedCategory}
              </span>
              <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {categories.map((category) => (
              <DropdownMenuItem key={category} onClick={() => setSelectedCategory(category)}>
                {category}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Input
          type="text"
          placeholder="Search breaking news, topics, authors..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          onFocus={() => setShowSuggestions(true)}
          className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
        />

        <Button onClick={() => handleSearch()} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-none">
          <Search className="h-4 w-4" />
        </Button>
      </div>

      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          {query.length === 0 ? (
            <div className="p-4">
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Recent Searches
                    </h4>
                    <Button variant="ghost" size="sm" onClick={clearRecentSearches}>
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="space-y-1">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(search)}
                        className="block w-full text-left px-2 py-1 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending Topics
                </h4>
                <div className="flex flex-wrap gap-2">
                  {trendingTopics.map((topic) => (
                    <Badge
                      key={topic}
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100 hover:text-red-800 dark:hover:bg-red-900 dark:hover:text-red-200"
                      onClick={() => handleSearch(topic)}
                    >
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : suggestions.length > 0 ? (
            <div className="p-2">
              <div className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1 mb-2">
                {suggestions.length} results found
              </div>
              {suggestions.map((article) => (
                <div
                  key={article.id}
                  onClick={() => handleSuggestionClick(article)}
                  className="flex items-start space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer rounded-lg"
                >
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    width={80}
                    height={60}
                    className="rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
                      {article.title}
                    </h4>
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge variant="secondary" className="text-xs">
                        {article.category}
                      </Badge>
                      {article.breaking && (
                        <Badge className="bg-red-600 text-white text-xs animate-pulse">BREAKING</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{article.author}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{new Intl.NumberFormat().format(article.views)} views</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No results found for "{query}"</p>
              <p className="text-xs mt-1">Try different keywords or browse categories</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
