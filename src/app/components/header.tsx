"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Phone, Mail, Facebook, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isButtonHovered, setIsButtonHovered] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Add scroll detection for enhanced header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <header className={cn("w-full sticky top-0 z-50 transition-all duration-300", isScrolled && "shadow-md")}>
      {/* Top bar with contact info */}
      <div className="bg-teal-800 text-white py-2 px-4 md:px-8">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4 md:space-x-6">
            <div className="flex items-center space-x-2 group">
              <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              <span className="text-xs md:text-sm">+92 334-433-3319</span>
            </div>
            <div className="hidden md:flex items-center space-x-2 group">
              <Mail className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-sm">hmabuhurer300@gmail.com</span>
            </div>
          </div>
          <div>
            <Link
              href="https://facebook.com"
              aria-label="Facebook"
              className="transition-transform duration-300 hover:scale-125 inline-block"
            >
              <Facebook className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="bg-white">
        <div className="container mx-auto py-4 px-4 md:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <div className="relative h-12 w-36 md:h-16 md:w-48 transition-transform duration-300 hover:scale-105">
                  <Image
                    src="/placeholder.svg?height=64&width=192"
                    alt="Kanz-ul-Imaan Logo"
                    width={192}
                    height={64}
                    className="object-contain"
                  />
                </div>
              </Link>
            </div>

            {/* Desktop navigation with button at the end */}
            <div className="hidden lg:flex items-center space-x-8">
              <nav className="flex items-center space-x-6 xl:space-x-8">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about-us", label: "About Us" },
                  { href: "/courses", label: "Courses" },
                  { href: "/fees", label: "Fees Of Course" },
                  { href: "/teachers", label: "Teachers" },
                  { href: "/contact", label: "Contact Us" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-700 hover:text-teal-600 font-medium transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Animated Book Free Trial button - last item in desktop nav */}
              <div
                className="relative"
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
              >
                <Button
                  className={cn(
                    "bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-all duration-500 relative z-10 overflow-hidden",
                    "animate-pulse-subtle",
                  )}
                >
                  <span className="relative z-10">Book Free Trial</span>
                  <span
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r from-teal-500 to-teal-700 transition-transform duration-500 ease-in-out",
                      isButtonHovered ? "translate-x-0" : "-translate-x-full",
                    )}
                  ></span>
                </Button>

                {/* Animated rings */}
                <span
                  className={cn(
                    "absolute inset-0 rounded-md border-2 border-teal-400 transition-all duration-500",
                    isButtonHovered ? "scale-110 opacity-0" : "scale-100 opacity-0",
                  )}
                ></span>
                <span
                  className={cn(
                    "absolute inset-0 rounded-md border-2 border-teal-400 transition-all duration-700 delay-100",
                    isButtonHovered ? "scale-125 opacity-0" : "scale-100 opacity-0",
                  )}
                ></span>
              </div>
            </div>

            {/* Mobile menu button - hidden on large screens */}
            <div className="lg:hidden flex items-center">
              {/* Mobile/Tablet Book Free Trial button */}
              <div className="mr-4">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse-subtle">
                  Book Free Trial
                </Button>
              </div>

              <button
                onClick={toggleMenu}
                className="p-2 text-gray-700 hover:text-teal-600 focus:outline-none"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 transition-transform duration-300 rotate-90" />
                ) : (
                  <Menu className="h-6 w-6 transition-transform duration-300 hover:rotate-90" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile/Tablet navigation menu - expanded when menu is open */}
          <div
            className={cn(
              "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
              isMenuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0",
            )}
          >
            <nav className="flex flex-col space-y-4 py-4">
              {[
                { href: "/", label: "Home" },
                { href: "/about-us", label: "About Us" },
                { href: "/courses", label: "Courses" },
                { href: "/fees", label: "Fees Of Course" },
                { href: "/teachers", label: "Teachers" },
                { href: "/contact", label: "Contact Us" },
              ].map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-teal-600 font-medium transition-all duration-300 hover:translate-x-2 pl-2 border-l-2 border-transparent hover:border-teal-600"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: isMenuOpen ? "slideIn 0.3s ease-out forwards" : "none",
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulseShadow {
          0% {
            box-shadow: 0 0 0 0 rgba(13, 148, 136, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(13, 148, 136, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(13, 148, 136, 0);
          }
        }
        
        .animate-pulse-subtle {
          animation: pulseShadow 2s infinite;
        }
      `}</style>
    </header>
  )
}

