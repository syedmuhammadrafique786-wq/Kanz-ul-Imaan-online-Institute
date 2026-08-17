import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Check } from "lucide-react"

export default function Fees() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-teal-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Fees & Pricing</h1>
          <p className="text-lg max-w-3xl">
            Transparent and affordable pricing options for our Quranic education programs.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-4">
        {/* Pricing Plans */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 text-center">Choose Your Plan</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            We offer flexible pricing options to accommodate different needs and budgets. All plans include personalized
            one-on-one instruction with qualified teachers.
          </p>

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {/* Basic Plan */}
            <Card className="border-t-4 border-t-teal-600 flex flex-col hover-lift">
              <CardHeader className="text-center">
                <h3 className="text-2xl font-bold">Basic Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$60</span>
                  <span className="text-gray-600 ml-2">/ month</span>
                </div>
                <p className="text-gray-600 mt-2">2 classes per week</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>30-minute one-on-one sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Basic Quran reading & recitation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Flexible scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Monthly progress reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Email support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Get Started</Button>
              </CardFooter>
            </Card>

            {/* Standard Plan */}
            <Card className="border-t-4 border-t-teal-600 flex flex-col relative hover-lift">
              <div className="absolute top-0 right-0 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                Most Popular
              </div>
              <CardHeader className="text-center">
                <h3 className="text-2xl font-bold">Standard Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$100</span>
                  <span className="text-gray-600 ml-2">/ month</span>
                </div>
                <p className="text-gray-600 mt-2">3 classes per week</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>45-minute one-on-one sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Quran reading with Tajweed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Basic memorization techniques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Flexible scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Bi-weekly progress reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Email & phone support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Get Started</Button>
              </CardFooter>
            </Card>

            {/* Premium Plan */}
            <Card className="border-t-4 border-t-teal-600 flex flex-col hover-lift">
              <CardHeader className="text-center">
                <h3 className="text-2xl font-bold">Premium Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$150</span>
                  <span className="text-gray-600 ml-2">/ month</span>
                </div>
                <p className="text-gray-600 mt-2">5 classes per week</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>60-minute one-on-one sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Advanced Tajweed & memorization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Tafsir & understanding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Priority scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>Weekly progress reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>24/7 priority support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Get Started</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Family Discounts */}
        <div className="bg-gray-50 p-8 rounded-lg mb-20">
          <h2 className="text-2xl font-bold mb-4">Family Discounts</h2>
          <p className="text-gray-600 mb-6">We offer special discounts for families enrolling multiple members:</p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>10% discount for 2 family members</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>15% discount for 3 family members</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>20% discount for 4 or more family members</span>
            </li>
          </ul>
          <Button className="bg-teal-600 hover:bg-teal-700">Apply Family Discount</Button>
        </div>

        {/* Payment Information */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-3">Payment Methods</h3>
              <p className="text-gray-600 mb-4">We accept the following payment methods:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>Credit/Debit Cards (Visa, MasterCard, American Express)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>PayPal</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>Bank Transfer</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Billing Cycle</h3>
              <p className="text-gray-600 mb-4">All plans are billed monthly. You can choose to pay:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>Monthly (standard rate)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>Quarterly (5% discount)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span>Annually (10% discount)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Financial Aid */}
        <div className="bg-teal-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Financial Aid</h2>
          <p className="text-gray-600 mb-6">
            We believe that financial circumstances should not be a barrier to Quranic education. Limited financial aid
            is available for those in need.
          </p>
          <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50">
            Apply for Financial Aid
          </Button>
        </div>
      </div>
    </div>
  )
}

