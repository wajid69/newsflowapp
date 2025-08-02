import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Filter, Clock, Eye, User } from "lucide-react"
import newsData from "@/data/news.json"

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = newsData.categories.find((c) => c.slug === params.slug)

  if (!category) {
    notFound()
  }

  const categoryArticles = newsData.articles
    .filter((article) => article.category === category.name)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  const featuredArticle = categoryArticles.find((article) => article.featured) || categoryArticles[0]
  const otherArticles = categoryArticles.filter((article) => article.id !== featuredArticle?.id)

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
          <div className="flex items-center space-x-4 mb-6">
            <div className="text-4xl">{category.icon}</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{category.name}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">{category.description}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-sm">
              {categoryArticles.length} articles
            </Badge>
            <Button variant="outline" size="sm" className="hover:bg-gray-100 dark:hover:bg-gray-800 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter & Sort
            </Button>
          </div>
        </div>

        {featuredArticle && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Featured Story</h2>
            <Link href={`/article/${featuredArticle.slug}`}>
              <Card className="group hover:shadow-xl transition-all duration-300 border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <Image
                      src={featuredArticle.image || "/placeholder.svg"}
                      alt={featuredArticle.title}
                      width={600}
                      height={400}
                      className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="md:w-1/2 p-8">
                    <div className="flex items-center space-x-2 mb-4">
                      <Badge className="bg-red-600 text-white">FEATURED</Badge>
                      {featuredArticle.breaking && (
                        <Badge className="bg-yellow-500 text-black animate-pulse">BREAKING</Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">{featuredArticle.excerpt}</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{featuredArticle.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatDate(featuredArticle.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{formatViews(featuredArticle.views)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        )}

        {otherArticles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">No other articles found in this category.</p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">All {category.name} News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherArticles.map((article) => (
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

                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{formatDate(article.publishedAt)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{formatViews(article.views)}</span>
                          </div>
                        </div>
                        <span>{article.readTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return newsData.categories.map((category) => ({
    slug: category.slug,
  }))
}
