"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Carousel slide data
const slides = [
  {
    id: 1,
    title: "In the name of Allah, the creator of the universe",
    description:
      "An online education platform designed for Muslims seeking to study the holy Quran securely from their home. Our mission is to deliver Quranic education with convenience, promoting spiritual tranquility.",
    image: "/placeholder.svg?height=800&width=1600",
  },
  {
    id: 2,
    title: "Learn Quran with Expert Teachers",
    description:
      "We offer one-on-one classes to ensure optimal results, as personalized education has a track record of effectiveness. Our qualified teachers provide individual attention to each student.",
    image: "/placeholder.svg?height=800&width=1600&text=Slide+2",
  },
  {
    id: 3,
    title: "Flexible Learning Schedule",
    description:
      "Choose your own learning schedule that fits your lifestyle. We provide classes 24/7 to accommodate students from different time zones around the world.",
    image: "/placeholder.svg?height=800&width=1600&text=Slide+3",
  },
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    // Reset autoplay timer when manually changing slides
    setIsAutoPlaying(true)
  }

  // Handle touch events for swipe functionality
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      // Swipe left
      nextSlide()
    }

    if (touchStart - touchEnd < -50) {
      // Swipe right
      prevSlide()
    }
  }

  // Auto-play functionality
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isAutoPlaying) {
      interval = setInterval(() => {
        nextSlide()
      }, 5000) // Change slide every 5 seconds
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isAutoPlaying, nextSlide])

  // Pause auto-play when user interacts with carousel
  const pauseAutoPlay = () => {
    setIsAutoPlaying(false)
  }

  // Resume auto-play after a period of inactivity
  const resumeAutoPlay = () => {
    setTimeout(() => {
      setIsAutoPlaying(true)
    }, 10000) // Resume after 10 seconds of inactivity
  }

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: "calc(100vh - 150px)", minHeight: "500px" }}
      onMouseEnter={pauseAutoPlay}
      onMouseLeave={resumeAutoPlay}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute top-0 left-0 w-full h-full bg-cover bg-center transition-transform duration-1000 ease-in-out",
            index === currentSlide
              ? "z-10 translate-x-0"
              : index < currentSlide
                ? "-translate-x-full"
                : "translate-x-full",
          )}
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${slide.image}')`,
          }}
        >
          <div className="container mx-auto px-4 py-20 md:py-32 h-full flex items-center">
            <div className="max-w-2xl text-white">
              {/* Arabic calligraphy - placeholder */}
              <div className={cn("mb-6 opacity-0", index === currentSlide && "animate-float opacity-100")}>
                <svg viewBox="0 0 200 50" className="w-full max-w-md">
                  <path d="M10,25 Q50,5 100,25 T190,25" fill="none" stroke="white" strokeWidth="1" />
                </svg>
              </div>

              <h1
                className={cn(
                  "text-4xl md:text-5xl font-bold mb-6 opacity-0 translate-y-8",
                  index === currentSlide && "animate-slide-up opacity-100 translate-y-0",
                )}
              >
                {slide.title}
              </h1>

              <p
                className={cn(
                  "text-lg mb-8 opacity-0 translate-y-8",
                  index === currentSlide && "animate-slide-up opacity-100 translate-y-0",
                )}
                style={{ animationDelay: "0.2s" }}
              >
                {slide.description}
              </p>

              <div
                className={cn(
                  "flex flex-col sm:flex-row gap-4 opacity-0 translate-y-8",
                  index === currentSlide && "animate-slide-up opacity-100 translate-y-0",
                )}
                style={{ animationDelay: "0.4s" }}
              >
                <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md transition-transform duration-300 hover:scale-105">
                  Book Free Trial
                </Button>
                <Button
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10 px-6 py-2 rounded-md transition-transform duration-300 hover:scale-105"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 focus:outline-none"
        onClick={() => {
          prevSlide()
          pauseAutoPlay()
          resumeAutoPlay()
        }}
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 focus:outline-none"
        onClick={() => {
          nextSlide()
          pauseAutoPlay()
          resumeAutoPlay()
        }}
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentSlide ? "bg-white w-8" : "bg-white/50 hover:bg-white/80",
            )}
            onClick={() => {
              goToSlide(index)
              pauseAutoPlay()
              resumeAutoPlay()
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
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

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

