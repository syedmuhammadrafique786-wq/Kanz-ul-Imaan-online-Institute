// "use client"

// import { useEffect, useState, useRef } from "react"
// import { Card, CardContent } from "@/components/ui/card"
// import { useInView } from "react-intersection-observer"
// import { motion } from "framer-motion"

// interface StatItemProps {
//   endValue: number
//   label: string
//   variant?: "default" | "teal"
//   animationDelay?: number
// }

// const StatItem = ({ endValue, label, variant = "default", animationDelay = 0 }: StatItemProps) => {
//   const [count, setCount] = useState(0)
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.1,
//   })
//   const intervalRef = useRef<NodeJS.Timeout | null>(null)
//   const hasAnimated = useRef(false)

//   useEffect(() => {
//     if (inView && !hasAnimated.current) {
//       hasAnimated.current = true

//       // Delay the start of animation based on the prop
//       const delayTimeout = setTimeout(() => {
//         // Random starting point between 0 and 30% of the end value
//         const startValue = Math.floor(Math.random() * (endValue * 0.3))
//         setCount(startValue)

//         // Random increment between 1 and 5
//         const increment = Math.floor(Math.random() * 5) + 1

//         // Random interval between 30ms and 50ms
//         const interval = Math.floor(Math.random() * 20) + 30

//         intervalRef.current = setInterval(() => {
//           setCount((prevCount) => {
//             const newCount = prevCount + increment
//             if (newCount >= endValue) {
//               if (intervalRef.current) clearInterval(intervalRef.current)
//               return endValue
//             }
//             return newCount
//           })
//         }, interval)
//       }, animationDelay)

//       return () => {
//         clearTimeout(delayTimeout)
//         if (intervalRef.current) clearInterval(intervalRef.current)
//       }
//     }

//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current)
//     }
//   }, [inView, endValue, animationDelay])

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 20 }}
//       animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//       transition={{ duration: 0.5, delay: animationDelay / 1000 }}
//       className="w-full"
//     >
//       <Card
//         className={`border-2 h-full ${variant === "teal" ? "bg-teal-600 border-teal-700 text-white" : "bg-white border-teal-600"}`}
//       >
//         <CardContent className="flex flex-col items-center justify-center p-6 md:p-8 h-full">
//           <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2">{count}+</div>
//           <div className={`text-center text-lg md:text-xl ${variant === "teal" ? "text-teal-50" : "text-teal-700"}`}>
//             {label}
//           </div>
//         </CardContent>
//       </Card>
//     </motion.div>
//   )
// }

// export default function StatsCounter() {
//   // Periodically update the end values to create a "random loop" effect
//   const [cycle, setCycle] = useState(0)

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCycle((prev) => (prev + 1) % 5)
//     }, 10000) // Change values every 10 seconds

//     return () => clearInterval(timer)
//   }, [])

//   // Generate slightly different values for each cycle
//   const getRandomizedValue = (baseValue: number) => {
//     const variance = Math.floor(Math.random() * 30) - 15 // -15 to +15
//     return baseValue + variance
//   }

//   // Calculate values based on the current cycle
//   const studentValue = 500 + cycle * 12 + Math.floor(Math.random() * 20)
//   const scholarshipValue = 430 + cycle * 8 + Math.floor(Math.random() * 15)
//   const teacherValue = 500 + cycle * 5 + Math.floor(Math.random() * 10)

//   return (
//     <section className="w-full py-12 md:py-24 bg-gray-50">
//       <div className="container px-4 md:px-6">
//         <div className="text-center mb-10">
//           <h2 className="text-3xl font-bold tracking-tight text-teal-700">Our Impact</h2>
//           <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
//             Join our growing community of students and certified teachers
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           <StatItem endValue={studentValue} label="Active Students" animationDelay={0} />
//           <StatItem endValue={scholarshipValue} label="Scholarship Applications" variant="teal" animationDelay={200} />
//           <StatItem endValue={teacherValue} label="Certified Teachers" animationDelay={400} />
//         </div>
//       </div>
//     </section>
//   )
// }

