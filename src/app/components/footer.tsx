"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const footerRef = useRef<HTMLDivElement>(null)

  // Detect when footer is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
      },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current)
      }
    }
  }, [])

  // Detect scroll position for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // Social media links with animations
  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="h-5 w-5" />, href: "#", label: "Instagram" },
  ]

  // Quick links with animations
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/courses", label: "Courses" },
    { href: "/fees", label: "Fees Of Course" },
    { href: "/teachers", label: "Teachers" },
    { href: "/contact", label: "Contact Us" },
  ]

  // Contact info with animations
  const contactInfo = [
    { icon: <Phone className="h-5 w-5 text-teal-400 mr-3 mt-1" />, text: "+92 334-433-3319" },
    { icon: <Mail className="h-5 w-5 text-teal-400 mr-3 mt-1" />, text: "hmabuhurera@gmail.com" },
    { icon: <MapPin className="h-5 w-5 text-teal-400 mr-3 mt-1" />, text: "Online Classes Available Worldwide" },
  ]

  return (
    <footer ref={footerRef} className="bg-[#003344] text-gray-300 pt-10 pb-0 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 via-teal-400 to-teal-600"></div>
      <div
        className={cn(
          "absolute top-10 right-10 w-32 h-32 rounded-full bg-teal-600/5 transition-all duration-1000 delay-300",
          isVisible ? "opacity-100" : "opacity-0",
        )}
      ></div>
      <div
        className={cn(
          "absolute bottom-20 left-10 w-40 h-40 rounded-full bg-teal-600/5 transition-all duration-1000 delay-500",
          isVisible ? "opacity-100" : "opacity-0",
        )}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* About section */}
          <div
            className={cn(
              "transition-all duration-1000 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            <h3 className="text-lg font-bold mb-3 text-white relative inline-block">
              Kanz-ul-Imaan
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-teal-500 transition-all duration-1000 delay-300",
                  isVisible ? "w-full" : "w-0",
                )}
              ></span>
            </h3>
            <p className="text-gray-400 mb-4 text-sm">
              An online education platform designed for Muslims seeking to study the holy Quran securely from their
              home.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={cn(
                    "text-gray-400 hover:text-teal-400 transition-all duration-300 transform hover:scale-125",
                    "relative overflow-hidden group",
                  )}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    animation: isVisible ? `fadeIn 0.5s ease-out forwards ${300 + index * 100}ms` : "none",
                  }}
                >
                  {social.icon}
                  <span className="absolute inset-0 rounded-full border border-teal-400/0 group-hover:border-teal-400/50 group-hover:scale-150 transition-all duration-500"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links section */}
          <div
            className={cn(
              "transition-all duration-1000 delay-200 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            <h3 className="text-lg font-bold mb-3 text-white relative inline-block">
              Quick Links
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-teal-500 transition-all duration-1000 delay-500",
                  isVisible ? "w-full" : "w-0",
                )}
              ></span>
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link, index) => (
                <li
                  key={link.href}
                  className={cn(
                    "transform transition-all duration-500",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4",
                  )}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-teal-500 mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info section */}
          <div
            className={cn(
              "transition-all duration-1000 delay-400 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            <h3 className="text-lg font-bold mb-3 text-white relative inline-block">
              Contact Info
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-teal-500 transition-all duration-1000 delay-700",
                  isVisible ? "w-full" : "w-0",
                )}
              ></span>
            </h3>
            <ul className="space-y-3 text-sm">
              {contactInfo.map((item, index) => (
                <li
                  key={index}
                  className={cn(
                    "flex items-start group transition-all duration-500 transform",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4",
                  )}
                  style={{ transitionDelay: `${700 + index * 100}ms` }}
                >
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:text-teal-400">
                    {item.icon}
                  </div>
                  <span className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright section - redesigned */}
        <div className={cn("mt-8 transition-all duration-1000 delay-1000", isVisible ? "opacity-100" : "opacity-0")}>
          <div className="relative py-4 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"></div>

            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 via-teal-800/20 to-teal-900/20 opacity-50"></div>

            {/* Content */}
            <div className="relative flex flex-col sm:flex-row justify-between items-center">
              <p className="text-center text-gray-400 text-sm mb-2 sm:mb-0">
                © {new Date().getFullYear()} <span className="text-teal-400">Kanz-ul-Imaan Institute</span>. All rights
                reserved.
              </p>

              <div className="flex items-center space-x-4">
                <span className="text-xs text-gray-500">Designed with</span>
                <span className="text-teal-400 animate-pulse">❤</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-6 right-6 bg-teal-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50",
          "hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-50",
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none",
        )}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </footer>
  )
}

