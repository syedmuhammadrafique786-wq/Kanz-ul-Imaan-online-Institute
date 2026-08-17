import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Teachers() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-teal-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Teachers</h1>
          <p className="text-lg max-w-3xl">
            Meet our qualified and experienced Quran teachers dedicated to providing excellent Islamic education.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-4">
        {/* Teacher Qualifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">Teacher Qualifications</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            All our teachers are carefully selected based on their qualifications, experience, and teaching abilities.
            They undergo a rigorous screening process to ensure they meet our high standards.
          </p>

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            <Card className="text-center p-6 hover-scale">
              <CardContent className="pt-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-teal-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Academic Credentials</h3>
                <p className="text-gray-600">
                  Our teachers hold degrees in Islamic Studies, Quranic Sciences, or related fields from reputable
                  institutions.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-teal-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Ijazah Certification</h3>
                <p className="text-gray-600">
                  Many of our teachers possess Ijazah (certification) in Quran recitation and memorization through
                  traditional chains of narration.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-teal-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Teaching Experience</h3>
                <p className="text-gray-600">
                  Our instructors have extensive teaching experience, with many having taught in Islamic schools,
                  mosques, or online platforms.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Meet Our Teachers */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Meet Our Teachers</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {/* Teacher 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover-lift">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadh Ahmad" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadh Ahmad</h3>
                <p className="text-teal-600 mb-3">Quran & Tajweed Specialist</p>
                <p className="text-gray-600 mb-4">
                  Ustadh Ahmad has over 15 years of experience teaching Quran and Tajweed. He holds an Ijazah in Hafs
                  from Asim and has memorized the entire Quran.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Quran Reading</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Tajweed</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Memorization</span>
                </div>
              </div>
            </div>

            {/* Teacher 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadha Fatima" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadha Fatima</h3>
                <p className="text-teal-600 mb-3">Children's Quran Teacher</p>
                <p className="text-gray-600 mb-4">
                  Ustadha Fatima specializes in teaching children with a patient and engaging approach. She has a degree
                  in Islamic Education and 8 years of teaching experience.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Kids Program</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Quran Reading</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Basic Tajweed</span>
                </div>
              </div>
            </div>

            {/* Teacher 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadh Yusuf" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadh Yusuf</h3>
                <p className="text-teal-600 mb-3">Arabic & Tafsir Specialist</p>
                <p className="text-gray-600 mb-4">
                  Ustadh Yusuf holds a Master's degree in Arabic Language and Islamic Studies. He specializes in
                  teaching Quranic Arabic and Tafsir.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Quranic Arabic</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Tafsir</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Advanced Studies</span>
                </div>
              </div>
            </div>

            {/* Teacher 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadh Omar" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadh Omar</h3>
                <p className="text-teal-600 mb-3">Hifz Instructor</p>
                <p className="text-gray-600 mb-4">
                  Ustadh Omar is a Hafiz who has memorized the Quran with multiple chains of narration. He specializes
                  in teaching memorization techniques and revision methods.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Hifz</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Memorization</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Revision</span>
                </div>
              </div>
            </div>

            {/* Teacher 5 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadha Aisha" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadha Aisha</h3>
                <p className="text-teal-600 mb-3">Women's Quran Teacher</p>
                <p className="text-gray-600 mb-4">
                  Ustadha Aisha specializes in teaching women and girls. She has a certification in Tajweed and has been
                  teaching for over 10 years.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Women's Classes</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Tajweed</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Quran Reading</span>
                </div>
              </div>
            </div>

            {/* Teacher 6 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=300&width=400" alt="Ustadh Ibrahim" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">Ustadh Ibrahim</h3>
                <p className="text-teal-600 mb-3">Beginner's Quran Teacher</p>
                <p className="text-gray-600 mb-4">
                  Ustadh Ibrahim specializes in teaching beginners of all ages. He is known for his patience and ability
                  to make learning accessible to everyone.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Beginners</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Noorani Qaida</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded">Basic Quran</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Teacher Matching */}
        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Find the Right Teacher for You</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We carefully match students with teachers based on learning goals, schedule, and teaching style preferences.
            Book a free trial class to meet a teacher and experience our teaching methodology.
          </p>
          <Button className="bg-teal-600 hover:bg-teal-700">Book a Free Trial</Button>
        </div>
      </div>
    </div>
  )
}

