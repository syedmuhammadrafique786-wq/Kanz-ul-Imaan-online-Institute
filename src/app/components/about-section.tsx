"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)

  // Handle scroll-based animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.2,
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  // Handle subtle parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!frameRef.current || !isVisible) return

      const { left, top, width, height } = frameRef.current.getBoundingClientRect()
      const x = (e.clientX - left) / width - 0.5
      const y = (e.clientY - top) / height - 0.5

      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      {/* Container with max-width constraints for different screen sizes */}
      <div className="container mx-auto max-w-screen-xl">
        {/* Main flex container with improved responsive behavior - force row layout on all screens */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 xl:gap-16">
          {/* Image column with fixed width constraints */}
          <div
            ref={frameRef}
            className={cn(
              "w-full md:w-1/2 transition-all duration-1000 transform",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-24",
            )}
          >
            {/* Decorative frame container with proper sizing */}
            <div className="relative mx-auto max-w-md md:max-w-full">
              {/* Main image with decorative border */}
              <div
                className="relative z-10 rounded-lg overflow-hidden shadow-xl"
                style={{
                  transform: isVisible
                    ? `perspective(1000px) rotateY(${mousePosition.x * 5}deg) rotateX(${-mousePosition.y * 5}deg)`
                    : "none",
                  transition: "transform 0.2s ease-out",
                }}
              >
                {/* Decorative border */}
                <div className="absolute inset-0 border-[8px] border-white rounded-lg shadow-inner z-20"></div>

                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-teal-600 rounded-tl-lg z-30"></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-teal-600 rounded-tr-lg z-30"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-teal-600 rounded-bl-lg z-30"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-teal-600 rounded-br-lg z-30"></div>

                {/* Main image with aspect ratio constraint */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <div className={cn("transition-transform duration-700 ease-out scale-110", isVisible && "scale-100")}>
                    <Image
                      src="/placeholder.svg?height=600&width=800"
                      alt="Students learning Quran"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>

                  {/* Overlay with subtle gradient */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/20 to-transparent"></div>
                </div>
              </div>

              {/* Decorative elements positioned relative to container */}
              <div
                className={cn(
                  "absolute -top-6 -right-6 w-32 h-32 border-4 border-teal-600/30 rounded-lg z-0",
                  "transition-all duration-1000 delay-300",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              ></div>

              <div
                className={cn(
                  "absolute -bottom-6 -left-6 w-32 h-32 border-4 border-teal-600/30 rounded-lg z-0",
                  "transition-all duration-1000 delay-500",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              ></div>

              {/* Floating Islamic pattern elements */}
              <div
                className={cn(
                  "absolute top-1/4 -left-10 w-20 h-20 opacity-20 z-0",
                  "transition-all duration-1000 delay-700",
                  isVisible ? "opacity-20 translate-x-0" : "opacity-0 -translate-x-12",
                )}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-teal-700">
                  <path fill="currentColor" d="M50,0 L100,50 L50,100 L0,50 Z M50,20 L80,50 L50,80 L20,50 Z" />
                </svg>
              </div>

              <div
                className={cn(
                  "absolute bottom-1/4 -right-10 w-20 h-20 opacity-20 z-0",
                  "transition-all duration-1000 delay-900",
                  isVisible ? "opacity-20 translate-x-0" : "opacity-0 translate-x-12",
                )}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-teal-700">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="8" />
                </svg>
              </div>

              {/* Floating caption */}
              <div
                className={cn(
                  "absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-lg z-30",
                  "transition-all duration-1000 delay-1000",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              >
                <p className="text-teal-800 font-medium text-center">Nurturing Islamic Education</p>
              </div>
            </div>
          </div>

          {/* Content column with fixed width constraints */}
          <div
            className={cn(
              "w-full md:w-1/2 transition-all duration-1000 md:pl-8 lg:pl-12",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-24",
            )}
          >
            <div className="mb-3 flex items-center">
              <div
                className={cn(
                  "h-1 bg-teal-600 mr-4 transition-all duration-1500 ease-in-out",
                  isVisible ? "w-16" : "w-0",
                )}
              ></div>
              <span
                className={cn("text-teal-600 font-medium tracking-wider text-sm uppercase relative overflow-hidden")}
              >
                <span
                  className={cn(
                    "inline-block transition-transform duration-1000 delay-300",
                    isVisible ? "translate-y-0" : "translate-y-full",
                  )}
                >
                  About Us
                </span>
              </span>
            </div>

            <h2 className="relative overflow-hidden mb-6">
              <span
                className={cn(
                  "text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-bold text-gray-800 leading-tight inline-block",
                  "transition-all duration-1000 delay-500",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              >
                Get To Know More About{" "}
                <span className="relative text-teal-600 inline-block">
                  Kanz-ul-Imaan
                  <span
                    className={cn(
                      "absolute bottom-2 left-0 h-2 bg-teal-200/50 w-full -z-10",
                      "transition-all duration-1000 delay-1200",
                      isVisible ? "w-full" : "w-0",
                    )}
                  ></span>
                </span>
              </span>
            </h2>

            <div className="space-y-6">
              {[
                "Kanz-ul-Imaan Institute is dedicated to providing high-quality Islamic education online. Our experienced teachers are committed to helping students of all ages learn to read, understand, and memorize the Quran in a supportive environment.",
                "We offer flexible scheduling, personalized learning plans, and one-on-one attention to ensure that each student progresses at their own pace and achieves their goals.",
              ].map((paragraph, idx) => (
                <div key={idx} className="overflow-hidden">
                  <p
                    className={cn(
                      "text-gray-600 text-base lg:text-lg xl:text-xl transition-all duration-1000",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                    )}
                    style={{ transitionDelay: `${700 + idx * 200}ms` }}
                  >
                    {paragraph}
                  </p>
                </div>
              ))}

              {/* Features grid with animated icons - adjusted for better spacing */}
              <div
                className={cn(
                  "pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 xl:gap-6",
                  "transition-all duration-1000 delay-1100",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              >
                {[
                  { icon: "🎓", text: "Qualified Teachers" },
                  { icon: "👤", text: "One-on-One Classes" },
                  { icon: "🕒", text: "Flexible Scheduling" },
                  { icon: "📝", text: "Personalized Learning" },
                  { icon: "💻", text: "Interactive Sessions" },
                  { icon: "📊", text: "Progress Tracking" },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center p-3 rounded-lg transition-all duration-500 group",
                      "hover:bg-teal-50 hover:shadow-sm",
                    )}
                    style={{
                      transitionDelay: `${1200 + index * 100}ms`,
                      animation: isVisible ? `fadeSlideUp 0.5s ease-out forwards ${1200 + index * 100}ms` : "none",
                    }}
                  >
                    <div className="mr-3 flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 flex items-center justify-center bg-teal-100 rounded-full text-xl xl:text-2xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <span className="text-gray-700 font-medium text-sm lg:text-base xl:text-lg">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA button with animated border */}
              <div
                className={cn(
                  "pt-8 transition-all duration-1000 delay-[1800ms]",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
              >
                <button className="relative overflow-hidden group">
                  <span className="relative z-10 block bg-teal-600 text-white px-6 lg:px-8 py-3 rounded-md font-medium transition-all duration-300 group-hover:bg-teal-700 text-base lg:text-lg xl:text-xl">
                    Learn More About Us
                  </span>
                  <span className="absolute inset-0 border-2 border-teal-600 rounded-md z-0 transition-all duration-300 group-hover:scale-105"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .hover-scale {
          transition: transform 0.3s ease;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  )
}

