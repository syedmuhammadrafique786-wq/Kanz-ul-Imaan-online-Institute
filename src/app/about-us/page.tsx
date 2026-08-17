"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AboutUs() {
  // State to track which sections are visible
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    story: false,
    mission: false,
    whyChoose: false,
  })

  // Refs for each section
  const heroRef = useRef<HTMLDivElement>(null)
  const storyRef = useRef<HTMLDivElement>(null)
  const missionRef = useRef<HTMLDivElement>(null)
  const whyChooseRef = useRef<HTMLDivElement>(null)

  // Set up intersection observers for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: "0px 0px -100px 0px",
    }

    const observerCallback = (entries: IntersectionObserverEntry[], sectionName: keyof typeof visibleSections) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections((prev) => ({ ...prev, [sectionName]: true }))
        }
      })
    }

    const heroObserver = new IntersectionObserver((entries) => observerCallback(entries, "hero"), observerOptions)

    const storyObserver = new IntersectionObserver((entries) => observerCallback(entries, "story"), observerOptions)

    const missionObserver = new IntersectionObserver((entries) => observerCallback(entries, "mission"), observerOptions)

    const whyChooseObserver = new IntersectionObserver(
      (entries) => observerCallback(entries, "whyChoose"),
      observerOptions,
    )

    if (heroRef.current) heroObserver.observe(heroRef.current)
    if (storyRef.current) storyObserver.observe(storyRef.current)
    if (missionRef.current) missionObserver.observe(missionRef.current)
    if (whyChooseRef.current) whyChooseObserver.observe(whyChooseRef.current)

    return () => {
      if (heroRef.current) heroObserver.unobserve(heroRef.current)
      if (storyRef.current) storyObserver.unobserve(storyRef.current)
      if (missionRef.current) missionObserver.unobserve(missionRef.current)
      if (whyChooseRef.current) whyChooseObserver.unobserve(whyChooseRef.current)
    }
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <div ref={heroRef} className="relative bg-teal-800 text-white py-24 md:py-32 lg:py-40 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=800&width=1600&text=Islamic+Education"
            alt="Islamic Education"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900 to-teal-800/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div
              className={cn(
                "md:w-1/2 transition-all duration-1000 transform",
                visibleSections.hero ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6">About Us</h1>
              <p className="text-lg md:text-xl max-w-3xl mb-8">
                Learn more about Kanz-ul-Imaan Institute and our mission to provide quality Quranic education online.
              </p>
              <div className="flex items-center space-x-2 text-teal-300 hover:text-white transition-colors">
                <span className="text-lg font-medium">Discover our journey</span>
                <ChevronRight className="h-5 w-5 animate-bounce-x" />
              </div>
            </div>

            <div
              className={cn(
                "md:w-1/2 mt-10 md:mt-0 transition-all duration-1000 delay-300 transform",
                visibleSections.hero ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
            >
              <div className="relative mx-auto max-w-md">
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-teal-400 rounded-lg"></div>
                <Image
                  src="/placeholder.svg?height=500&width=700&text=Quran+Learning"
                  alt="Quran Learning"
                  width={700}
                  height={500}
                  className="rounded-lg shadow-xl relative z-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Our Story Section */}
      <div ref={storyRef} className="container mx-auto py-16 md:py-24 px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div
            className={cn(
              "transition-all duration-1000 transform",
              visibleSections.story ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800 relative inline-block">
              Our Story
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-1 bg-teal-600 transition-all duration-1000 delay-500",
                  visibleSections.story ? "w-full" : "w-0",
                )}
              ></span>
            </h2>
            <p className="text-gray-600 mb-4">
              Kanz-ul-Imaan Institute was founded with a clear vision: to make authentic Quranic education accessible to
              Muslims worldwide, regardless of their location or schedule constraints.
            </p>
            <p className="text-gray-600 mb-4">
              What began as a small initiative has grown into a trusted online platform serving students across the
              globe. Our journey has been guided by our commitment to excellence in teaching the Holy Quran and Islamic
              studies.
            </p>
            <p className="text-gray-600">
              Today, we continue to expand our offerings while maintaining our core values of personalized attention,
              qualified instruction, and spiritual growth.
            </p>
          </div>
          <div
            className={cn(
              "order-first md:order-last transition-all duration-1000 delay-300 transform",
              visibleSections.story ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-teal-600 rounded-lg"></div>
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Our Story"
                width={600}
                height={400}
                className="rounded-lg shadow-md w-full h-auto relative z-10"
              />
            </div>
          </div>
        </div>

        {/* Our Mission Section */}
        <div ref={missionRef} className="text-center mb-20">
          <h2
            className={cn(
              "text-3xl font-bold mb-8 text-gray-800 relative inline-block transition-all duration-1000",
              visibleSections.mission ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            Our Mission
            <span
              className={cn(
                "absolute bottom-0 left-0 h-1 bg-teal-600 transition-all duration-1000 delay-500",
                visibleSections.mission ? "w-full" : "w-0",
              )}
            ></span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <p
              className={cn(
                "text-gray-600 mb-6 text-lg transition-all duration-1000 delay-300",
                visibleSections.mission ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
            >
              Our mission is to deliver high-quality Quranic education with convenience, promoting spiritual tranquility
              through personalized one-on-one classes that ensure optimal results.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mt-10">
              {[
                {
                  title: "Authentic Learning",
                  description:
                    "Providing education based on authentic sources and traditional methods of Quranic study.",
                },
                {
                  title: "Accessibility",
                  description: "Making quality Islamic education accessible to everyone regardless of location.",
                },
                {
                  title: "Personalization",
                  description: "Tailoring our teaching approach to meet the unique needs of each student.",
                },
              ].map((card, index) => (
                <Card
                  key={index}
                  className={cn(
                    "border-t-4 border-t-teal-600 transition-all duration-700 transform hover:shadow-lg",
                    visibleSections.mission ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                  )}
                  style={{ transitionDelay: `${500 + index * 200}ms` }}
                >
                  <CardContent className="pt-6">
                    <h3 className="font-bold text-xl mb-3">{card.title}</h3>
                    <p className="text-gray-600">{card.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div ref={whyChooseRef} className="mb-20">
          <h2
            className={cn(
              "text-3xl font-bold mb-10 text-gray-800 text-center relative inline-block transition-all duration-1000",
              visibleSections.whyChoose ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            Why Choose Kanz-ul-Imaan?
            <span
              className={cn(
                "absolute bottom-0 left-0 h-1 bg-teal-600 transition-all duration-1000 delay-500",
                visibleSections.whyChoose ? "w-full" : "w-0",
              )}
            ></span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Qualified Teachers",
                description:
                  "Our instructors are certified in Quranic studies with proper Ijazah (certification) and extensive teaching experience.",
              },
              {
                title: "Flexible Scheduling",
                description:
                  "Choose class times that work for you, with options available across different time zones.",
              },
              {
                title: "One-on-One Attention",
                description:
                  "Personalized instruction ensures that each student receives the guidance they need to progress effectively.",
              },
              {
                title: "Interactive Learning",
                description:
                  "Our online platform provides interactive tools to enhance the learning experience and track progress.",
              },
              {
                title: "Comprehensive Curriculum",
                description:
                  "From basic Quran reading to advanced Tajweed and memorization, our courses cover all aspects of Quranic study.",
              },
              {
                title: "Regular Progress Reports",
                description: "Stay informed about your progress with detailed feedback and regular assessment reports.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className={cn(
                  "bg-gray-50 p-6 rounded-lg transition-all duration-700 transform hover:shadow-lg hover:-translate-y-1",
                  visibleSections.whyChoose ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                )}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
              >
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 h-6 w-6 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes bounceX {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(5px);
          }
        }
        
        .animate-bounce-x {
          animation: bounceX 1.5s infinite;
        }
      `}</style>
    </div>
  )
}

