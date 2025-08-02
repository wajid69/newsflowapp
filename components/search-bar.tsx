"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, ChevronDown } from "lucide-react"
import newsData from "@/data/news.json"
import Image from "next/image"

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  const categories = ["All Categories", ...newsData.categories.map((cat) => cat.name)]

  useEffect(() => {
    if (query.length > 2) {
      const filtered = newsData.articles
        .filter((article) => {
          const matchesQuery =
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
            article.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))

          const matchesCategory = selectedCategory === "All Categories" || article.category === selectedCategory

          return matchesQuery && matchesCategory
        })
        .slice(0, 5)

      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [query, selectedCategory])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}&category=${encodeURIComponent(selectedCategory)}`)
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (article: any) => {
    router.push(`/article/${article.slug}`)
    setShowSuggestions(false)
    setQuery("")
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <form onSubmit={handleSearch} className="flex">
        <div className="relative flex-1">
          <div className="flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-r-none border-r-0 px-3 bg-transparent">
                  <span className="hidden sm:inline text-xs">
                    {selectedCategory.length > 12 ? selectedCategory.slice(0, 12) + "..." : selectedCategory}
                  </span>
                  <span className="sm:hidden text-xs">All</span>
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {categories.map((category) => (
                  <DropdownMenuItem key={category} onClick={() => setSelectedCategory(category)}>
                    {category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Input
              type="text"
              placeholder="Search news, topics, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-l-none rounded-r-none border-l-0 border-r-0 focus-visible:ring-0"
            />

            <Button type="submit" className="rounded-l-none px-3">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-background/95 backdrop-blur-sm border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {suggestions.map((article) => (
            <div
              key={article.id}
              onClick={() => handleSuggestionClick(article)}
              className="flex items-center space-x-3 p-3 hover:bg-muted/50 cursor-pointer border-b last:border-b-0"
            >
              <Image
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                width={60}
                height={40}
                className="rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{article.title}</h4>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {article.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{article.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
