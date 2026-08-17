import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Clock, Award, Users } from "lucide-react"

export default function Courses() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-teal-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Courses</h1>
          <p className="text-lg max-w-3xl">
            Explore our comprehensive range of Quranic courses designed to meet your learning needs.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-4">
        {/* Course Categories */}
        <Tabs defaultValue="all" className="mb-16">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <TabsTrigger value="all">All Courses</TabsTrigger>
              <TabsTrigger value="quran-reading">Quran Reading</TabsTrigger>
              <TabsTrigger value="tajweed">Tajweed</TabsTrigger>
              <TabsTrigger value="memorization">Memorization</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Course Card 1 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Basic Quran Reading"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Basic Quran Reading</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Learn to read the Quran with proper pronunciation. This course is perfect for beginners who want to
                  start their Quranic journey.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>2-3 months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>All ages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>Beginner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>

            {/* Course Card 2 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=400" alt="Tajweed Rules" fill className="object-cover" />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Tajweed Rules</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Master the rules of Tajweed to recite the Quran beautifully and correctly according to the proper
                  pronunciation.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>4-6 months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>10+ years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>Intermediate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>

            {/* Course Card 3 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Quran Memorization"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Quran Memorization (Hifz)</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Memorize the Holy Quran with proper techniques and regular revision under the guidance of experienced
                  Huffaz.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>Ongoing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>All ages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>All levels</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>

            {/* Course Card 4 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=400" alt="Quranic Arabic" fill className="object-cover" />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Quranic Arabic</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Learn the Arabic language with a focus on understanding the Quran. Develop vocabulary and grammar
                  skills for Quranic comprehension.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>6-12 months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>12+ years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>Beginner to Advanced</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>

            {/* Course Card 5 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=400" alt="Tafsir" fill className="object-cover" />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Tafsir (Quranic Interpretation)</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Understand the deeper meanings of the Quran through the study of classical and contemporary
                  interpretations.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>Varies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>16+ years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>Intermediate to Advanced</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>

            {/* Course Card 6 */}
            <Card className="overflow-hidden hover-lift">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=400" alt="Kids Quran" fill className="object-cover" />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold">Kids Quran Program</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  A fun and engaging program designed specifically for children to develop a love for the Quran from an
                  early age.
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-teal-600" />
                    <span>Ongoing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    <span>4-12 years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    <span>Beginner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-teal-600" />
                    <span>Certificates & Rewards</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="quran-reading">
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">Quran Reading Courses</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our Quran reading courses are currently being displayed in the All Courses tab. Please check there for
                our Basic Quran Reading and other related courses.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="tajweed">
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">Tajweed Courses</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our Tajweed courses are currently being displayed in the All Courses tab. Please check there for our
                Tajweed Rules and other related courses.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="memorization">
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">Memorization Courses</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our Quran memorization courses are currently being displayed in the All Courses tab. Please check there
                for our Quran Memorization (Hifz) and other related courses.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* How Our Courses Work */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">How Our Courses Work</h2>
          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            <div className="text-center">
              <div className="bg-teal-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
                <span className="text-teal-800 text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Book a Free Trial</h3>
              <p className="text-gray-600">
                Start with a free trial class to meet your teacher and experience our teaching methodology.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-teal-800 text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Personalized Plan</h3>
              <p className="text-gray-600">
                We'll create a customized learning plan based on your goals, schedule, and current level.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-teal-800 text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Regular Classes</h3>
              <p className="text-gray-600">
                Attend scheduled one-on-one classes with your dedicated teacher via our online platform.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2">How long does it take to complete a course?</h3>
              <p className="text-gray-600">
                Course duration varies depending on the subject, your prior knowledge, and how frequently you attend
                classes. Basic courses may take 2-3 months, while more advanced studies can take longer.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2">What equipment do I need for online classes?</h3>
              <p className="text-gray-600">
                You'll need a computer or tablet with a reliable internet connection, a microphone, and preferably a
                webcam. We use simple, user-friendly platforms for our classes.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2">Can I change my teacher if needed?</h3>
              <p className="text-gray-600">
                Yes, we understand the importance of a good student-teacher relationship. If you feel you'd benefit from
                a different teaching style, we're happy to arrange an alternative.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2">Are there any group classes available?</h3>
              <p className="text-gray-600">
                While we primarily focus on one-on-one instruction for optimal results, we do offer some group classes
                for specific topics. Contact us for more information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

