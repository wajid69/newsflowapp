import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Clock, User } from "lucide-react"

interface ArticleCardProps {
  article: {
    id: string
    title: string
    slug: string
    excerpt: string
    image: string
    category: string
    tags: string[]
    author: string
    publishedAt: string
    readTime: string
    breaking?: boolean
  }
  variant?: "default" | "compact" | "featured"
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  if (variant === "compact") {
    return (
      <Link href={`/article/${article.slug}`}>
        <Card className="group hover:shadow-lg transition-all duration-300 bg-background/50 dark:bg-background/30 backdrop-blur-sm border-muted/20">
          <CardContent className="p-4">
            <div className="flex space-x-4">
              <Image
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                width={100}
                height={80}
                className="rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {article.category}
                  </Badge>
                  {article.breaking && (
                    <Badge className="bg-red-600 hover:bg-red-700 text-xs animate-pulse">BREAKING</Badge>
                  )}
                </div>
                <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  return (
    <Link href={`/article/${article.slug}`}>
      <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] bg-background/50 dark:bg-background/30 backdrop-blur-sm border-muted/20">
        <CardHeader className="p-0">
          <div className="relative overflow-hidden rounded-t-lg">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4 flex items-center space-x-2">
              <Badge className="bg-blue-600 hover:bg-blue-700">{article.category}</Badge>
              {article.breaking && <Badge className="bg-red-600 hover:bg-red-700 animate-pulse">BREAKING</Badge>}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{article.excerpt}</p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-muted-foreground">{formatDate(article.publishedAt)}</span>
            <div className="flex flex-wrap gap-1">
              {article.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
