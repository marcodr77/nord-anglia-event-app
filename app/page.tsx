"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  MapPin,
  Users,
  Bell,
  Menu,
  X,
  Clock,
  Plane,
  Building,
  Utensils,
  Activity,
  Camera,
  Globe,
  Target,
  Lightbulb,
  Heart,
  ChevronRight,
  Star,
  Zap,
} from "lucide-react"
import Image from "next/image"
import { Montserrat } from "next/font/google"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
})

export default function EventApp() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [activeDay, setActiveDay] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const eventStats = [
    { label: "Participants", value: "40+", icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "Days", value: "4", icon: Calendar, color: "from-green-500 to-green-600" },
    { label: "Countries", value: "25+", icon: Globe, color: "from-purple-500 to-purple-600" },
    { label: "Activities", value: "15+", icon: Activity, color: "from-orange-500 to-orange-600" },
  ]

  const keyThemes = [
    {
      title: "Reinforcing Global Strategy",
      description: "Align local and global recruitment efforts through shared goals and collaboration",
      icon: Target,
      color: "bg-blue-50 border-blue-200 text-blue-800",
    },
    {
      title: "Exploring Educational Innovation",
      description:
        "Discover how H-FARM redefines schooling by integrating technology, entrepreneurship, and well-being",
      icon: Lightbulb,
      color: "bg-green-50 border-green-200 text-green-800",
    },
    {
      title: "Living the Brand",
      description: "Experience the Nord Anglia mission in action—'Be Ambitious'—through every touchpoint",
      icon: Star,
      color: "bg-purple-50 border-purple-200 text-purple-800",
    },
    {
      title: "Building Relationships",
      description: "Strengthen connections through shared experiences, from sports to cultural moments",
      icon: Heart,
      color: "bg-red-50 border-red-200 text-red-800",
    },
  ]

  const dailyPrograms = [
    {
      day: "Day 1",
      date: "September 9",
      title: "Arrival & Welcome",
      description: "Smooth Landing & Warm Welcome",
      color: "from-blue-500 to-indigo-600",
      events: [
        {
          time: "All Day",
          title: "Arrivals",
          description:
            "Dedicated transfer service from Venice/Treviso airports or Mestre railway station to Jesolo accommodation",
          icon: Plane,
          location: "Venice/Treviso/Mestre → Jesolo",
        },
        {
          time: "Evening",
          title: "Welcome Dinner",
          description: "Relaxed and friendly moment to reconnect with colleagues at Falkensteiner Hotel",
          icon: Utensils,
          location: "Falkensteiner Hotel",
        },
      ],
    },
    {
      day: "Day 2",
      date: "September 10",
      title: "Campus Life & Team Bonding",
      description: "Discovering H-FARM",
      color: "from-green-500 to-emerald-600",
      events: [
        {
          time: "Morning",
          title: "Campus Discovery",
          description:
            "Private campus tour with Riccardo Donadon (Founder) and Antonello Barbaro. Explore the living ecosystem for innovation",
          icon: Building,
          location: "H-FARM Campus",
        },
        {
          time: "Mid-Morning",
          title: "Education Spotlight",
          description: "H-FARM International School presentation with student project showcases",
          icon: Lightbulb,
          location: "Campus Main Hall",
        },
        {
          time: "Afternoon",
          title: "Strategy Sessions",
          description: "Internal meetings and workshops on regional challenges and recruitment priorities",
          icon: Target,
          location: "Campus Meeting Rooms",
        },
        {
          time: "Lunch",
          title: "La Serra Experience",
          description: "Special buffet lunch featuring local produce and seasonal flavours",
          icon: Utensils,
          location: "La Serra Food Hub",
        },
        {
          time: "Late Afternoon",
          title: "Active Break",
          description: "Team sports: volleyball, padel, basketball, soccer, or campus trail running",
          icon: Activity,
          location: "Sports Facilities",
        },
        {
          time: "Evening",
          title: "Informal Connections",
          description: "Relaxed dinner at LOVE pizzeria and cocktail venue under the stars",
          icon: Heart,
          location: "LOVE Restaurant",
        },
      ],
    },
    {
      day: "Day 3",
      date: "September 11",
      title: "Creativity & Culture",
      description: "Innovation & Venice Experience",
      color: "from-purple-500 to-violet-600",
      events: [
        {
          time: "Morning",
          title: "Collaborative Work",
          description: "Final round of internal working groups and cross-regional brainstorming",
          icon: Users,
          location: "Campus Collaborative Spaces",
        },
        {
          time: "Lunch",
          title: "Culinary Philosophy",
          description: "Chef-led lunch introducing sustainable food philosophy and nutrition insights",
          icon: Utensils,
          location: "H-FARM Dining Hall",
        },
        {
          time: "Afternoon",
          title: "Innovation Lab",
          description: "Design Thinking workshop with H-FARM facilitators - prototype new recruitment ideas",
          icon: Zap,
          location: "Innovation Lab",
        },
        {
          time: "Evening",
          title: "Venice Cultural Experience",
          description:
            "Private boat tour through Venetian Lagoon, Palazzo Ducale visit, and dinner in Piazza San Marco",
          icon: Camera,
          location: "Venice Historic Centre",
        },
      ],
    },
    {
      day: "Day 4",
      date: "September 12",
      title: "Farewell & Departures",
      description: "Continuing the Journey",
      color: "from-orange-500 to-red-600",
      events: [
        {
          time: "Morning",
          title: "Farewell Breakfast",
          description: "Final goodbyes and reflection on the shared experience",
          icon: Utensils,
          location: "Hotel",
        },
        {
          time: "Individual",
          title: "Departures",
          description: "Individual transfers organized based on departure schedules",
          icon: Plane,
          location: "Various",
        },
      ],
    },
  ]

  return (
    <div className={`min-h-screen bg-gray-50 ${montserrat.variable} font-sans`}>
      {/* Modern Header */}
      <header className="bg-white/95 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <Image
                  src="/images/nord-anglia-logo-large.jpeg"
                  alt="Nord Anglia Education"
                  width={160}
                  height={55}
                  className="h-12 w-auto"
                />
                <div className="h-8 w-px bg-gray-300"></div>
                <Image
                  src="/images/h-farm-logo.png"
                  alt="H-FARM International School"
                  width={120}
                  height={40}
                  className="h-8 w-auto"
                />
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-8">
              <a
                href="#overview"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("overview")
                  if (element) {
                    const headerOffset = 80 // Altezza dell'header fisso
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                  }
                }}
              >
                Overview
              </a>
              <a
                href="#program"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("program")
                  if (element) {
                    const headerOffset = 80 // Altezza dell'header fisso
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                  }
                }}
              >
                Programme
              </a>
              <a
                href="#themes"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("themes")
                  if (element) {
                    const headerOffset = 80 // Altezza dell'header fisso
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                  }
                }}
              >
                Key Themes
              </a>
              <a
                href="#practical"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("practical")
                  if (element) {
                    const headerOffset = 80 // Altezza dell'header fisso
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                  }
                }}
              >
                Practical Info
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{currentTime.toLocaleTimeString("en-GB", { timeZone: "Europe/Rome" })}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a
                href="#overview"
                className="block py-2 text-gray-700 font-medium"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("overview")
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                    setMobileMenuOpen(false) // Chiudi il menu mobile dopo il click
                  }
                }}
              >
                Overview
              </a>
              <a
                href="#program"
                className="block py-2 text-gray-700 font-medium"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("program")
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                    setMobileMenuOpen(false)
                  }
                }}
              >
                Programme
              </a>
              <a
                href="#themes"
                className="block py-2 text-gray-700 font-medium"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("themes")
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                    setMobileMenuOpen(false)
                  }
                }}
              >
                Key Themes
              </a>
              <a
                href="#practical"
                className="block py-2 text-gray-700 font-medium"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("practical")
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    window.scrollTo({
                      top: elementPosition - headerOffset,
                      behavior: "smooth",
                    })
                    setMobileMenuOpen(false)
                  }
                }}
              >
                Practical Info
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/images/venice-hero.png')" }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center text-white">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium">
                🌍 Global Annual Meeting 2025
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-montserrat">
              Nord Anglia Global
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Recruitment Team
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Three days of connection, inspiration, and discovery in one of Europe's most innovative educational
              ecosystems
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-lg">
              <div className="flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-blue-300" />
                <span>September 9–12, 2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-6 w-6 text-blue-300" />
                <span>H-FARM Campus, Venice</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-300" />
                <span>40 Team Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-16 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {eventStats.map((stat, index) => (
              <Card key={index} className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}
                  >
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Event Overview */}
        <section id="overview" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-montserrat">
              A Unique Setting for Global Community
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-montserrat">
              Located between the Venetian Lagoon and the Adriatic Sea, H-FARM Campus offers a truly unique environment
              where education, technology, and nature come together. This meeting is more than an annual gathering—it's
              a chance to reconnect with our shared purpose and experience the vibrant energy of H-FARM.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Card className="border-0 shadow-2xl overflow-hidden">
                <div className="relative">
                  <Image
                    src="/images/h-farm-campus-aerial.jpeg"
                    alt="H-FARM Campus Aerial View"
                    width={600}
                    height={400}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Button
                      className="w-full bg-white/90 text-gray-900 hover:bg-white font-montserrat"
                      onClick={() =>
                        window.open("https://3dvista3.s3.eu-west-1.amazonaws.com/web+16.05_V3/index.htm", "_blank")
                      }
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Take Virtual Campus Tour
                    </Button>
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 font-montserrat">H-FARM Campus Experience</h3>
                  <p className="text-gray-600 mb-6 font-montserrat">
                    Immerse yourself in the future of learning, surrounded by cutting-edge design, sustainability, and
                    entrepreneurial spirit in this living ecosystem for innovation.
                  </p>
                  <div className="flex items-center text-red-600 font-medium font-montserrat">
                    <span>Explore the campus</span>
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 border-l-4 border-blue-500 bg-blue-50/50">
                <h4 className="text-xl font-semibold mb-3 text-blue-900 font-montserrat">Innovation & Technology</h4>
                <p className="text-gray-700 font-montserrat">
                  Experience how H-FARM integrates technology, entrepreneurship, and well-being into every aspect of the
                  educational journey.
                </p>
              </Card>

              <Card className="p-8 border-l-4 border-green-500 bg-green-50/50">
                <h4 className="text-xl font-semibold mb-3 text-green-900 font-montserrat">Sustainable Learning</h4>
                <p className="text-gray-700 font-montserrat">
                  Discover sustainable practices in education, from farm-to-table dining to environmentally conscious
                  campus design.
                </p>
              </Card>

              <Card className="p-8 border-l-4 border-purple-500 bg-purple-50/50">
                <h4 className="text-xl font-semibold mb-3 text-purple-900 font-montserrat">Cultural Immersion</h4>
                <p className="text-gray-700 font-montserrat">
                  Experience the rich cultural heritage of Venice with exclusive access to historic sites and authentic
                  Italian hospitality.
                </p>
              </Card>
            </div>
          </div>

          {/* H-FARM History Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-8">
                <h3 className="text-3xl font-bold mb-4 font-montserrat">The H-FARM Story</h3>
                <p className="text-green-100 text-lg">From agricultural land to innovation ecosystem</p>
              </div>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">A Vision Realized</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Founded in 2009 by Riccardo Donadon, H-FARM began as a bold vision to create Europe's largest
                      innovation platform. Built on 51 hectares of reclaimed agricultural land in the Veneto
                      countryside, H-FARM represents a unique blend of education, innovation, and sustainability.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      The campus serves as a living laboratory where students, startups, and established companies
                      collaborate to shape the future of education and technology.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">Innovation Ecosystem</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Education from K-12 to University</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Startup Incubation & Acceleration</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Corporate Innovation Programs</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Sustainable Architecture & Design</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Palazzo Ducale Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-violet-700 text-white p-8">
                <h3 className="text-3xl font-bold mb-4 font-montserrat">Exclusive Palazzo Ducale Experience</h3>
                <p className="text-purple-100 text-lg">A private journey through Venice's most prestigious palace</p>
              </div>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <h4 className="text-2xl font-semibold mb-4 font-montserrat text-gray-900">
                      The Heart of Venetian Power
                    </h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Our exclusive after-hours access to Palazzo Ducale offers an unprecedented opportunity to explore
                      the former residence of the Doge of Venice in complete privacy. This Gothic masterpiece, built in
                      the 14th and 15th centuries, served as the residence of the Doge, the supreme authority of the
                      former Venetian Republic.
                    </p>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Walk through the same halls where crucial decisions shaped Mediterranean trade and European
                      politics. The palace houses masterpieces by Tintoretto, Veronese, and other Renaissance masters,
                      including the world's largest oil painting in the Sala del Maggior Consiglio.
                    </p>
                    <div className="bg-purple-50 p-6 rounded-lg">
                      <h5 className="font-semibold text-purple-900 mb-3 font-montserrat">Exclusive Highlights</h5>
                      <ul className="space-y-2 text-purple-800">
                        <li>• Private access to the Doge's Apartments</li>
                        <li>• The legendary Bridge of Sighs</li>
                        <li>• Tintoretto's Paradise - the world's largest canvas</li>
                        <li>• The Golden Staircase and institutional chambers</li>
                        <li>• Expert guide sharing untold stories of Venetian power</li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <div className="bg-gray-100 h-64 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      <Image
                        src="/images/palazzo-ducale-night.avif"
                        alt="Palazzo Ducale and Bridge of Sighs at night"
                        width={400}
                        height={256}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h5 className="font-semibold mb-3 font-montserrat">Historical Significance</h5>
                    <p className="text-sm text-gray-600 mb-4">
                      For over 1,000 years, this palace was the epicenter of Venetian political power, witnessing the
                      rise and fall of one of history's most influential maritime republics.
                    </p>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => window.open("https://palazzoducale.visitmuve.it/", "_blank")}
                    >
                      Learn More About the Palace
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Venice & Caffè Quadri Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white p-8">
                <h3 className="text-3xl font-bold mb-4 font-montserrat">Venetian Culinary Excellence</h3>
                <p className="text-amber-100 text-lg">Dining at the legendary Caffè Quadri in Piazza San Marco</p>
              </div>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">
                      Caffè Quadri: A Venetian Institution
                    </h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Since 1775, Caffè Quadri has been an integral part of Venetian social life, located in the heart
                      of Piazza San Marco. This historic establishment has welcomed illustrious guests including
                      Stendhal, Byron, Proust, and Wagner, making it one of Europe's most prestigious coffee houses.
                    </p>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Today, under the expert guidance of the Alajmo family - holders of multiple Michelin stars - Caffè
                      Quadri continues to represent the pinnacle of Venetian hospitality and culinary excellence.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">The Alajmo Legacy</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Alajmo brothers, Massimiliano and Raffaele, have revolutionized Italian cuisine while
                      respecting tradition. Their restaurant Le Calandre was the first in the Veneto region to earn
                      three Michelin stars, and their management of Caffè Quadri brings this same level of excellence to
                      our Venice experience.
                    </p>
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <h5 className="font-semibold text-amber-900 mb-2 font-montserrat">Our Venice Evening</h5>
                      <p className="text-amber-800 text-sm">
                        Enjoy an exclusive aperitivo and dinner experience in one of the world's most beautiful squares,
                        with cuisine that perfectly marries Venetian tradition with contemporary innovation.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Jesolo Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-700 text-white p-8">
                <h3 className="text-3xl font-bold mb-4 font-montserrat">
                  Jesolo: Where Architecture Meets the Adriatic
                </h3>
                <p className="text-blue-100 text-lg">Your base in Italy's most innovative seaside destination</p>
              </div>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">
                      Architectural Renaissance
                    </h4>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                      Jesolo has undergone a remarkable transformation, becoming a showcase for contemporary
                      architecture. The city features stunning buildings designed by world-renowned architects including
                      Richard Meier, whose white geometric structures create a striking contrast with the Adriatic
                      coastline.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">Historical Heritage</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                      With roots dating back to Roman times, Jesolo has evolved from the ancient city of Equilus to
                      become one of Italy's premier beach destinations. The area's rich history includes medieval
                      settlements and centuries of Venetian influence, creating a unique cultural landscape.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">Modern Innovation</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                      Today's Jesolo seamlessly blends historical charm with cutting-edge design. The city's commitment
                      to architectural excellence and sustainable tourism makes it the perfect complement to our H-FARM
                      experience, representing innovation in both education and urban development.
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-900">15km</div>
                    <div className="text-sm text-blue-700">Golden Beach</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-900">2000+</div>
                    <div className="text-sm text-blue-700">Years of History</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-900">5★</div>
                    <div className="text-sm text-blue-700">Luxury Hotels</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-900">30min</div>
                    <div className="text-sm text-blue-700">To Venice</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Daily Programme */}
        <section id="program" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-montserrat">Daily Programme</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-montserrat">
              A carefully crafted four-day journey designed to strengthen bonds, share knowledge, and create lasting
              memories
            </p>
          </div>

          <div className="space-y-8">
            {dailyPrograms.map((day, index) => (
              <Card key={index} className="overflow-hidden border-0 shadow-xl">
                <div className={`h-2 bg-gradient-to-r ${day.color}`}></div>
                <CardHeader className="bg-gray-50/50 pb-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <Badge className={`bg-gradient-to-r ${day.color} text-white border-0`}>{day.day}</Badge>
                        <span className="text-sm text-gray-500">{day.date}</span>
                      </div>
                      <CardTitle className="text-2xl font-bold text-gray-900 font-montserrat">{day.title}</CardTitle>
                      <p className="text-gray-600 mt-2">{day.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-100">
                    {day.events.map((event, eventIndex) => (
                      <div key={eventIndex} className="p-6 hover:bg-gray-50/50 transition-colors">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-xl bg-gradient-to-r ${day.color} flex-shrink-0`}>
                            <event.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                              <h4 className="text-lg font-semibold text-gray-900 font-montserrat">{event.title}</h4>
                              <Badge variant="outline" className="text-xs self-start md:self-center">
                                {event.time}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2 leading-relaxed">{event.description}</p>
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Key Themes */}
        <section id="themes" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-montserrat">
              Key Themes & Takeaways
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-montserrat">
              Strategic objectives that will guide our sessions and shape our collaborative future
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {keyThemes.map((theme, index) => (
              <Card key={index} className={`border-2 ${theme.color} transition-all hover:shadow-lg`}>
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`p-3 rounded-xl ${theme.color.replace("border-", "bg-").replace("text-", "text-white bg-")} flex-shrink-0`}
                    >
                      <theme.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 font-montserrat">{theme.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{theme.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Practical Information */}
        <section id="practical" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-montserrat">Practical Information</h2>
            <p className="text-xl text-gray-600 font-montserrat">Essential details for your H-FARM experience</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-xl font-montserrat">
                  <Activity className="h-5 w-5 mr-3 text-blue-600" />
                  Dress Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2 font-montserrat">Business Casual</h4>
                    <p className="text-sm text-blue-800">Daytime sessions and presentations</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2 font-montserrat">Sportwear</h4>
                    <p className="text-sm text-green-800">Afternoon activities and team sports</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2 font-montserrat">Smart Casual</h4>
                    <p className="text-sm text-purple-800">Venice evening dinner experience</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-xl font-montserrat">
                  <MapPin className="h-5 w-5 mr-3 text-green-600" />
                  Transportation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h5 className="font-medium mb-2 font-montserrat">Daily Schedule</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Daily transfers to H-FARM Campus</li>
                      <li>• Departure: 08:30 AM</li>
                      <li>• Return: Varying by day's programme</li>
                      <li>• Venice boat trip included</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-xl font-montserrat">
                  <Bell className="h-5 w-5 mr-3 text-orange-600" />
                  Event Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-1 font-montserrat">Event Coordination</h4>
                    <p className="text-sm text-gray-600">Marco De Rossi</p>
                    <p className="text-sm text-gray-600">Camilla Checchin</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 font-montserrat">Campus Liaison</h4>
                    <p className="text-sm text-gray-600">Gilda Cadorin</p>
                    <p className="text-sm text-gray-600">Serena Leonardi</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h5 className="font-medium text-red-900 mb-1 font-montserrat">Emergency Support</h5>
                    <p className="text-xs text-red-800">24/7 assistance available</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Falkensteiner Hotel Section */}
          <Card className="border-0 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-teal-600 to-blue-700 text-white p-8">
              <h3 className="text-3xl font-bold mb-4 font-montserrat">Falkensteiner Hotel & Spa Jesolo</h3>
              <p className="text-teal-100 text-lg">Your luxury beachfront sanctuary</p>
            </div>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-2xl font-semibold mb-4 font-montserrat text-gray-900">Adriatic Luxury</h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    The Falkensteiner Hotel & Spa Jesolo represents the pinnacle of beachfront luxury on the Adriatic
                    coast. This 5-star property combines contemporary Austrian hospitality with Italian elegance,
                    offering unparalleled comfort just steps from Jesolo's pristine 15-kilometer beach.
                  </p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    With its distinctive architecture and premium amenities, the hotel provides the perfect retreat
                    after intensive days at H-FARM Campus, allowing you to unwind in sophisticated surroundings.
                  </p>
                  <Button
                    className="bg-teal-600 hover:bg-teal-700 text-white"
                    onClick={() => window.open("https://www.falkensteiner.com/it/hotel-spa-jesolo", "_blank")}
                  >
                    Explore Hotel Details
                  </Button>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4 font-montserrat text-gray-900">Premium Amenities</h4>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-teal-50 p-4 rounded-lg">
                      <h5 className="font-semibold text-teal-900 mb-2">Spa & Wellness</h5>
                      <p className="text-sm text-teal-800">2,000m² spa with pools, saunas, and treatments</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h5 className="font-semibold text-blue-900 mb-2">Dining Excellence</h5>
                      <p className="text-sm text-blue-800">Multiple restaurants with local and international cuisine</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h5 className="font-semibold text-green-900 mb-2">Beach Access</h5>
                      <p className="text-sm text-green-800">Private beach area with premium services</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h5 className="font-semibold text-purple-900 mb-2">Business Facilities</h5>
                      <p className="text-sm text-purple-800">Modern meeting rooms and business center</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-semibold mb-2 font-montserrat">Location Benefits</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Direct beachfront location</li>
                      <li>• 30 minutes to Venice</li>
                      <li>• 45 minutes to H-FARM Campus</li>
                      <li>• Walking distance to Jesolo's attractions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <Image
                src="/images/nord-anglia-logo-footer.png"
                alt="Nord Anglia Education"
                width={200}
                height={70}
                className="h-14 w-auto mb-6"
              />
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Inspiring ambitious learning worldwide through our global family of schools. Join us for an
                unforgettable experience at H-FARM Campus.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-blue-400">
                  <Globe className="h-5 w-5" />
                  <span>Be Ambitious</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-6 text-lg font-montserrat">Event Details</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <span>September 9–12, 2025</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>H-FARM Campus, Venice</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span>40 Global Team Members</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-6 text-lg font-montserrat">Quick Links</h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="#overview" className="hover:text-white transition-colors">
                    Event Overview
                  </a>
                </li>
                <li>
                  <a href="#program" className="hover:text-white transition-colors">
                    Daily Programme
                  </a>
                </li>
                <li>
                  <a href="#themes" className="hover:text-white transition-colors">
                    Key Themes
                  </a>
                </li>
                <li>
                  <a href="#practical" className="hover:text-white transition-colors">
                    Practical Information
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 Nord Anglia Education. All rights reserved.
              <span className="mx-2">•</span>
              Designed with ❤️ for our global recruitment community
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
