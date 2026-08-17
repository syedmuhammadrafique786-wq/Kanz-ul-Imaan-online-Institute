"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, Clock, Send, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formSuccess, setFormSuccess] = useState(false)
  const [isVisible, setIsVisible] = useState({
    header: false,
    cards: false,
    form: false,
    faq: false,
  })

  // Refs for intersection observer
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const faqRef = useRef<HTMLDivElement>(null)

  // Set up intersection observers for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const createObserver = (ref: React.RefObject<HTMLDivElement>, key: keyof typeof isVisible) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [key]: true }))
          }
        })
      }, observerOptions)

      if (ref.current) {
        observer.observe(ref.current)
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      }
    }

    const headerObserver = createObserver(headerRef, "header")
    const cardsObserver = createObserver(cardsRef, "cards")
    const formObserver = createObserver(formRef, "form")
    const faqObserver = createObserver(faqRef, "faq")

    return () => {
      headerObserver()
      cardsObserver()
      formObserver()
      faqObserver()
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, subject: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real application, you would handle form submission here
      console.log("Form submitted:", formData)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setFormSuccess(true)

      // Reset form after success message
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        })
        setFormSuccess(false)
      }, 3000)
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Page Header */}
      <div
        ref={headerRef}
        className="bg-gradient-to-r from-[#003344] to-[#0d9488] text-white py-16 md:py-24 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-teal-500/10"></div>
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-teal-500/10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div
            className={cn(
              "transition-all duration-1000 transform",
              isVisible.header ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-1 bg-teal-300 mr-4"></div>
              <h2 className="text-teal-300 font-medium">Get In Touch</h2>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg max-w-3xl">
              Have questions or ready to start your Quranic journey? Get in touch with us today.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-4">
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Contact Card 1 */}
          <Card
            className={cn(
              "transition-all duration-700 transform hover:shadow-lg hover:-translate-y-2 border-t-4 border-t-teal-600",
              isVisible.cards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center mb-4 shadow-md transform transition-transform duration-300 hover:scale-110">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-[#003344]">Phone</h3>
              <p className="text-gray-600 mb-4">Call us directly to speak with our team</p>
              <a href="tel:+923344333319" className="text-teal-600 font-medium relative group">
                +92 334-433-3319
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-teal-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </CardContent>
          </Card>

          {/* Contact Card 2 */}
          <Card
            className={cn(
              "transition-all duration-700 transform hover:shadow-lg hover:-translate-y-2 border-t-4 border-t-teal-600",
              isVisible.cards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
            style={{ transitionDelay: "150ms" }}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center mb-4 shadow-md transform transition-transform duration-300 hover:scale-110">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-[#003344]">Email</h3>
              <p className="text-gray-600 mb-4">Send us an email and we'll respond promptly</p>
              <a href="mailto:hmabuhurera@gmail.com" className="text-teal-600 font-medium relative group">
                hmabuhurera@gmail.com
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-teal-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </CardContent>
          </Card>

          {/* Contact Card 3 */}
          <Card
            className={cn(
              "transition-all duration-700 transform hover:shadow-lg hover:-translate-y-2 border-t-4 border-t-teal-600",
              isVisible.cards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
            )}
            style={{ transitionDelay: "300ms" }}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center mb-4 shadow-md transform transition-transform duration-300 hover:scale-110">
                <Clock className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-[#003344]">Office Hours</h3>
              <p className="text-gray-600 mb-4">Our team is available during these hours</p>
              <div className="space-y-1">
                <p className="text-gray-700">Monday - Friday: 9am - 8pm EST</p>
                <p className="text-gray-700">Saturday: 10am - 5pm EST</p>
                <p className="text-gray-700">Sunday: Closed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div
            ref={formRef}
            className={cn(
              "transition-all duration-1000 transform",
              isVisible.form ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-1 bg-teal-600 mr-4"></div>
              <h2 className="text-teal-600 font-medium">Get In Touch</h2>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-[#003344] relative inline-block">
              Send Us a Message
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-1 bg-teal-600 transition-all duration-1000 delay-500",
                  isVisible.form ? "w-full" : "w-0",
                )}
              ></span>
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below and we'll get back to you as soon as possible. Whether you have questions about
              our courses, pricing, or want to schedule a free trial class, we're here to help.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4">
                <div
                  className={cn(
                    "grid gap-2 transition-all duration-500",
                    isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  )}
                >
                  <Label htmlFor="name" className="text-[#003344] font-medium">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500 transition-all duration-300"
                  />
                </div>

                <div
                  className={cn(
                    "grid gap-2 transition-all duration-500",
                    isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  )}
                  style={{ transitionDelay: "100ms" }}
                >
                  <Label htmlFor="email" className="text-[#003344] font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500 transition-all duration-300"
                  />
                </div>

                <div
                  className={cn(
                    "grid gap-2 transition-all duration-500",
                    isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  )}
                  style={{ transitionDelay: "200ms" }}
                >
                  <Label htmlFor="phone" className="text-[#003344] font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500 transition-all duration-300"
                  />
                </div>

                <div
                  className={cn(
                    "grid gap-2 transition-all duration-500",
                    isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  )}
                  style={{ transitionDelay: "300ms" }}
                >
                  <Label htmlFor="subject" className="text-[#003344] font-medium">
                    Subject
                  </Label>
                  <Select onValueChange={handleSelectChange} value={formData.subject}>
                    <SelectTrigger className="border-gray-300 focus:border-teal-500 focus:ring-teal-500 transition-all duration-300">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="courses">Course Information</SelectItem>
                      <SelectItem value="trial">Free Trial Class</SelectItem>
                      <SelectItem value="technical">Technical Support</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div
                  className={cn(
                    "grid gap-2 transition-all duration-500",
                    isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                  )}
                  style={{ transitionDelay: "400ms" }}
                >
                  <Label htmlFor="message" className="text-[#003344] font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="border-gray-300 focus:border-teal-500 focus:ring-teal-500 transition-all duration-300"
                  />
                </div>
              </div>

              <div
                className={cn(
                  "transition-all duration-500",
                  isVisible.form ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                )}
                style={{ transitionDelay: "500ms" }}
              >
                <Button
                  type="submit"
                  className={cn(
                    "w-full bg-gradient-to-r from-[#003344] to-[#0d9488] hover:from-[#0d9488] hover:to-[#003344] text-white transition-all duration-500 transform hover:scale-[1.02] flex items-center justify-center",
                    isSubmitting ? "opacity-70 cursor-not-allowed" : "",
                  )}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      <span>Sending...</span>
                    </div>
                  ) : formSuccess ? (
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      <span>Message Sent!</span>
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <span>Send Message</span>
                      <Send className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </div>

          <div
            ref={faqRef}
            className={cn(
              "transition-all duration-1000 transform",
              isVisible.faq ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-1 bg-teal-600 mr-4"></div>
              <h2 className="text-teal-600 font-medium">Common Questions</h2>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-[#003344] relative inline-block">
              Frequently Asked Questions
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-1 bg-teal-600 transition-all duration-1000 delay-500",
                  isVisible.faq ? "w-full" : "w-0",
                )}
              ></span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: "How do online classes work?",
                  answer:
                    "Our online classes are conducted through video conferencing platforms. You'll need a computer or tablet with a reliable internet connection, a microphone, and preferably a webcam. We'll provide all the necessary instructions to get started.",
                },
                {
                  question: "What is the age requirement for students?",
                  answer:
                    "We accept students of all ages. For children under 7, we recommend our specialized Kids Quran Program which is designed with shorter, more engaging lessons suitable for younger learners.",
                },
                {
                  question: "How long does it take to learn to read the Quran?",
                  answer:
                    "The time varies depending on individual learning pace, prior knowledge, and class frequency. On average, beginners can learn to read basic Arabic letters and words within 2-3 months of consistent study.",
                },
                {
                  question: "Can I change my class schedule?",
                  answer:
                    "Yes, we offer flexible scheduling. You can request changes to your regular schedule with at least 24 hours notice. We'll do our best to accommodate your needs.",
                },
                {
                  question: "Do you offer a free trial?",
                  answer:
                    "Yes, we offer a free trial class to all new students. This allows you to meet your teacher, experience our teaching methodology, and determine if our program is the right fit for you.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className={cn(
                    "bg-white p-6 rounded-lg shadow-sm border-l-4 border-l-teal-600 hover:shadow-md transition-all duration-300 transform",
                    isVisible.faq ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                  )}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-lg font-bold mb-2 text-[#003344]">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div
              className={cn(
                "mt-8 transition-all duration-1000 delay-700",
                isVisible.faq ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
              )}
            >
              <Button className="bg-gradient-to-r from-[#003344] to-[#0d9488] hover:from-[#0d9488] hover:to-[#003344] text-white transition-all duration-500 transform hover:scale-[1.05]">
                Book Free Trial
              </Button>
            </div>
          </div>
        </div>
      </div>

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
        
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(13, 148, 136, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(13, 148, 136, 0);
          }
        }
        
        .hover-scale {
          transition: transform 0.3s ease;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
        }
        
        .stagger-children > * {
          opacity: 0;
          animation: slideUp 0.5s ease-out forwards;
        }
        
        .stagger-children > *:nth-child(1) { animation-delay: 0.1s; }
        .stagger-children > *:nth-child(2) { animation-delay: 0.2s; }
        .stagger-children > *:nth-child(3) { animation-delay: 0.3s; }
        .stagger-children > *:nth-child(4) { animation-delay: 0.4s; }
        .stagger-children > *:nth-child(5) { animation-delay: 0.5s; }
      `}</style>
    </div>
  )
}

