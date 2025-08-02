import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import newsData from "@/data/news.json"

export function CategoryGrid() {
  const categoriesWithCounts = newsData.categories.map((category) => ({
    ...category,
    count: newsData.articles.filter((article) => article.category === category.name).length,
  }))

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categoriesWithCounts.map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`}>
          <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gradient-to-br from-background to-muted/20 dark:from-background dark:to-muted/10 backdrop-blur-sm border-muted/20">
            <CardContent className="p-4 text-center">
              <div
                className={`w-12 h-12 rounded-full ${category.color} mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <span className="text-white font-bold text-lg">{category.name.charAt(0)}</span>
              </div>
              <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
              <Badge variant="secondary" className="text-xs">
                {category.count} articles
              </Badge>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
