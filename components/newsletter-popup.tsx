"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Mail, Gift, CheckCircle } from "lucide-react"

export function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    setEmail("")
    setIsSubscribed(false)

    setTimeout(() => {
      setIsOpen(true)
    }, 15000)
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubscribed(true)
    setIsLoading(false)

    setTimeout(() => {
      handleClose()
    }, 2000)
  }

  if (!mounted || !isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white dark:bg-gray-900 border-0 shadow-2xl relative animate-in zoom-in-95 duration-300">
     
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors z-10"
          aria-label="Close popup"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            Stay Updated!
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Get the latest breaking news and exclusive stories delivered to your inbox
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {!isSubscribed ? (
            <>
            
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Gift className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Exclusive breaking news alerts
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Gift className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Weekly digest of top stories
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Gift className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    No spam, unsubscribe anytime
                  </span>
                </div>
              </div>

            
              <form onSubmit={handleSubscribe} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  required
                />
                <Button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700"
                  disabled={isLoading}
                >
                  {isLoading ? "Subscribing..." : "Subscribe Now"}
                </Button>
              </form>

              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                By subscribing, you agree to our{" "}
                <a href="/privacy" className="text-red-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </>
          ) : (
          
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Welcome aboard! 🎉
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You've successfully subscribed to our newsletter. Check your inbox for the latest updates!
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
} 