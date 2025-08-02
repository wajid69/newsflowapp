import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, User, Calendar, Share2, Bookmark, ArrowLeft, Eye, MapPin } from "lucide-react"
import newsData from "@/data/news.json"

interface ArticlePageProps {
  params: {
    slug: string
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = newsData.articles.find((a) => a.slug === params.slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = newsData.articles
    .filter(
      (a) =>
        a.id !== article.id && (a.category === article.category || a.tags.some((tag) => article.tags.includes(tag))),
    )
    .slice(0, 3)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatViews = (views: number) => {
    return new Intl.NumberFormat().format(views)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6 hover:bg-gray-100 dark:hover:bg-gray-800">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <article className="space-y-8">
          <header className="space-y-6">
            <div className="flex items-center space-x-2">
              <Badge className="bg-red-600 hover:bg-red-700 text-white">{article.category}</Badge>
              {article.breaking && (
                <Badge className="bg-yellow-500 text-black animate-pulse font-bold">BREAKING NEWS</Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
              {article.title}
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-6">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="font-medium">By {article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(article.publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4" />
                <span>{formatViews(article.views)} views</span>
              </div>
              {article.location && (
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{article.location}</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-red-50 hover:border-red-200 dark:hover:bg-red-950 bg-transparent"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share Article
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-blue-50 hover:border-blue-200 dark:hover:bg-blue-950 bg-transparent"
              >
                <Bookmark className="h-4 w-4 mr-2" />
                Save for Later
              </Button>
            </div>
          </header>

          <div className="relative">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              width={800}
              height={500}
              className="w-full h-[400px] md:h-[500px] object-cover rounded-xl"
              priority
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            {article.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="mb-6 leading-relaxed text-gray-800 dark:text-gray-200 text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="hover:bg-gray-100 dark:hover:bg-gray-800">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-gray-200 dark:border-gray-700 pt-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Link key={relatedArticle.id} href={`/article/${relatedArticle.slug}`}>
                  <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-gray-200 dark:border-gray-700 h-full">
                    <div className="relative">
                      <Image
                        src={relatedArticle.image || "/placeholder.svg"}
                        alt={relatedArticle.title}
                        width={300}
                        height={200}
                        className="w-full h-40 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-3 left-3 bg-red-600 text-white text-xs">
                        {relatedArticle.category}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-2">
                        {relatedArticle.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{relatedArticle.readTime}</span>
                        <span>{formatViews(relatedArticle.views)} views</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return newsData.articles.map((article) => ({
    slug: article.slug,
  }))
}
