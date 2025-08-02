"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight,
  Heart
} from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Latest News", href: "/latest" },
    { name: "Trending", href: "/trending" },
    { name: "Search", href: "/search" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
  ]

  const categories = [
    { name: "Technology", href: "/category/technology", icon: "💻" },
    { name: "Science", href: "/category/science", icon: "🔬" },
    { name: "Environment", href: "/category/environment", icon: "🌍" },
    { name: "Health", href: "/category/health", icon: "🏥" },
    { name: "Business", href: "/category/business", icon: "💼" },
    { name: "Sports", href: "/category/sports", icon: "⚽" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#", color: "hover:text-blue-600" },
    { name: "Twitter", icon: Twitter, href: "#", color: "hover:text-sky-500" },
    { name: "Instagram", icon: Instagram, href: "#", color: "hover:text-pink-600" },
    { name: "LinkedIn", icon: Linkedin, href: "#", color: "hover:text-blue-700" },
    { name: "YouTube", icon: Youtube, href: "#", color: "hover:text-red-600" },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <h3 className="text-xl font-bold text-white">NewsHub</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted source for the latest news, breaking stories, and in-depth analysis. 
              Stay informed with real-time updates from around the world.
            </p>
            
           
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className={`p-2 bg-gray-800 rounded-lg transition-colors duration-200 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>


          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

  
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Categories</h4>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex items-center p-2 bg-gray-800/80 backdrop-blur-md rounded-lg hover:bg-gray-700/90 transition-colors duration-200 group"
                >
                  <span className="mr-2">{category.icon}</span>
                  <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>


          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Stay Updated</h4>
            <p className="text-gray-400 mb-4">
              Get the latest news delivered to your inbox. No spam, unsubscribe anytime.
            </p>
            
            <Card className="bg-gray-800/80 backdrop-blur-md border-gray-700/50">
              <CardContent className="p-2 pt-0 pb-0">
                <div className="flex space-x-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-red-500"
                  />
                  <Button size="sm" className="bg-red-600 hover:bg-red-700">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

  
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-gray-400">
                <Phone className="w-4 h-4 mr-3" />
                <span className="text-sm">+92 222 2222222</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Mail className="w-4 h-4 mr-3" />
                <span className="text-sm">contact@newshub.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin className="w-4 h-4 mr-3" />
                <span className="text-sm">Sector D, DHA Phase 5, Lahore</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-white">50K+</div>
              <div className="text-gray-400 text-sm">Daily Readers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">1M+</div>
              <div className="text-gray-400 text-sm">Monthly Views</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-gray-400 text-sm">News Coverage</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">150+</div>
              <div className="text-gray-400 text-sm">Countries</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>&copy; {currentYear} NewsHub. All rights reserved.</span>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Separator orientation="vertical" className="h-4 bg-gray-700" />
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </div>
            
            <div className="flex items-center text-sm text-gray-400">
              <span>Developed by</span>
              <Heart className="w-4 h-4 mx-1 text-red-500" />
              <span>Muhammad Wajid Ashraf</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 