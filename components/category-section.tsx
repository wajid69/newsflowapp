"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import newsData from "@/data/news.json"

export function CategorySection() {
  const categoriesWithCounts = newsData.categories.map((category) => ({
    ...category,
    count: newsData.articles.filter((article) => article.category === category.name).length,
  }))

  const duplicatedCategories = [...categoriesWithCounts, ...categoriesWithCounts]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Browse by Category</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Stay informed with the latest news across all major categories. From breaking technology updates to global
          environmental developments.
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex animate-scroll">
          {duplicatedCategories.map((category, index) => (
            <div key={`${category.slug}-${index}`} className="flex-shrink-0 mx-2">
              <Link href={`/category/${category.slug}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full w-24 h-24">
                  <CardContent className="p-3 text-center flex flex-col items-center justify-center h-full">
                    <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">{category.icon}</div>
                    <h3 className="font-semibold text-xs text-gray-900 dark:text-white leading-tight">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
