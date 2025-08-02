import { BreakingNewsTicker } from "@/components/breaking-news-ticker"
import newsData from "@/data/news.json"
import { HeroSection } from "@/components/hero-section"
import { CategorySection } from "@/components/category-section"
import { TrendingSection } from "@/components/trending-section"
import { LatestNewsGrid } from "@/components/latest-news-grid"

export default function HomePage() {
  const latestArticles = newsData.articles
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6)

  const trendingArticles = newsData.articles.filter((article) => article.featured || article.breaking).slice(0, 4)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <BreakingNewsTicker />
      <HeroSection />
      <CategorySection />
      <TrendingSection articles={trendingArticles} />
      <LatestNewsGrid articles={latestArticles} />
    </div>
  )
}
