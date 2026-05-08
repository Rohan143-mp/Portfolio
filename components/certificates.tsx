"use client"

import { useState, useRef, useEffect } from "react"
import { Award, ChevronLeft, ChevronRight } from "lucide-react"

interface Certificate {
  id: number
  title: string
  organizer: string
  year: string
  type: "hackathon" | "training" | "competition" | "certification"
  image: string
  description: string
  pdf?: string
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Finalist – Pixel Palettes Hackathon",
    organizer: "Manipal University, Jaipur",
    year: "2025",
    type: "hackathon",
    image: "./pixel-palettes-hackathon-certificate.jpg",
    pdf: "/certificates/pixel-palettes.pdf",
    description:
      "Finalist in prestigious Pixel Palettes Hackathon showcasing innovative solutions and technical excellence in competitive programming.",
  },
  {
    id: 2,
    title: "Finalist – CodeByte Hackathon",
    organizer: "Lokmanya Tilak College of Engineering",
    year: "2025",
    type: "hackathon",
    image: "./codebyte-hackathon-certificate.jpg",
    description:
      "Finalist award for outstanding performance in CodeByte Hackathon competition with innovative problem-solving approach.",
  },
  {
    id: 3,
    title: "Finalist – Code Storm Hackathon",
    organizer: "DIT University, Dehradun",
    year: "2025",
    type: "hackathon",
    image: "./code-storm-hackathon-certificate.jpg",
    description:
      "Finalist achievement in Code Storm Hackathon demonstrating advanced problem-solving abilities and technical skills.",
  },
  {
    id: 4,
    title: "Finalist – TSEC CodeStorm",
    organizer: "Thadomal Shahani Engineering College, Mumbai",
    year: "2025",
    type: "hackathon",
    image: "./tsec-codestorm-hackathon-certificate.jpg",
    pdf: "/certificates/tsec.pdf",
    description:
      "Finalist recognition at TSEC CodeStorm showcasing excellence in coding and innovative solution development.",
  },
  {
    id: 5,
    title: "State Level Technical Quiz",
    organizer: "Pillai HOC College of Engineering, Rasayani",
    year: "2023",
    type: "competition",
    image: "./state-level-technical-quiz-certificate.jpg",
    description:
      "Participated in state-level technical quiz competition showcasing comprehensive technical knowledge and quick thinking.",
  },
  {
    id: 6,
    title: "6 Weeks Industrial IT Internship",
    organizer: "RCF Ltd. (Govt. of India, Thal, Raigad)",
    year: "2023",
    type: "training",
    image: "./industrial-training-certificate-it.jpg",
    description:
      "Completed 6-week IT trainee program at RCF (Rashtriya Chemicals & Fertilizers Ltd.) with hands-on technical experience.",
  },
  {
    id: 7,
    title: "MS-CIT Certification",
    organizer: "Government Authorized",
    year: "2022",
    type: "certification",
    image: "./ms-cit-certificate-information-technology.jpg",
    description:
      "Maharashtra State Certificate in Information Technology demonstrating comprehensive IT proficiency and knowledge.",
  },
]

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const startAutoScroll = (direction: "left" | "right") => {
    stopAutoScroll()
    const scrollStep = direction === "left" ? -5 : 5
    scrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft += scrollStep
      }
    }, 10)
  }

  const stopAutoScroll = () => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current)
      scrollIntervalRef.current = null
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const updateActiveIndex = () => {
      const children = Array.from(container.children) as HTMLElement[]
      const containerRect = container.getBoundingClientRect()
      const containerCenter = containerRect.left + containerRect.width / 2

      let closestIndex = 0
      let closestDistance = Infinity

      children.forEach((child, index) => {
        const childRect = child.getBoundingClientRect()
        const childCenter = childRect.left + childRect.width / 2
        const distance = Math.abs(containerCenter - childCenter)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })

      setActiveIndex(closestIndex)
    }

    updateActiveIndex()
    container.addEventListener("scroll", updateActiveIndex)
    return () => container.removeEventListener("scroll", updateActiveIndex)
  }, [])

  return (
    <section id="certificates" className="relative w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="text-accent w-7 h-7 sm:w-8 sm:h-8 md:w-[32px] md:h-[32px]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">Achievements & Certificates</h2>
          <p className="text-foreground/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Recognition of my technical excellence and participation in competitive events
          </p>
        </div>

        <div className="relative group px-8">
          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 hide-scrollbar"
          >
            {certificates.map((cert, index) => {
              const isActive = index === activeIndex
              const Wrapper: any = cert.pdf ? "a" : "div"
              const wrapperProps = cert.pdf
                ? {
                    href: cert.pdf,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {
                    onClick: () => setSelectedCert(cert),
                  }

              return (
                <Wrapper
                  key={cert.id}
                  {...wrapperProps}
                  className={`flex-shrink-0 w-[85vw] sm:w-96 md:w-[28rem] cursor-pointer transition-all duration-500 hover:z-10 ${isActive ? "scale-105 z-10" : "hover:scale-105"}`}
                >
                  <div className={`relative rounded-3xl overflow-hidden bg-card border transition-all duration-500 h-80 ${isActive ? "border-accent/50 shadow-2xl shadow-accent/20" : "border-border hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20"}`}>
                    {/* Full Image Container */}
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={cert.image || "/placeholder.svg"}
                        alt={cert.title}
                        className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? "scale-110" : ""}`}
                      />
                    </div>

                    {/* Default: Certificate Name overlay at bottom */}
                    <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-5 transition-opacity duration-500 ${isActive ? "opacity-0" : ""}`}>
                      <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-lg">{cert.title}</h3>
                    </div>

                    {/* Hover / Active: Full details overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-accent via-purple-600/80 to-accent/60 transition-all duration-500 flex flex-col items-center justify-center p-5 sm:p-6 text-center ${isActive ? "opacity-100" : "opacity-0 hover:opacity-100"}`}>
                      {/* Radiant glow background effect */}
                      <div className="absolute inset-0 bg-gradient-radial from-purple-500/60 via-accent/40 to-transparent blur-xl" />

                      {/* Content */}
                      <div className={`relative z-10 text-white space-y-3 transition-transform duration-500 ${isActive ? "translate-y-0" : "translate-y-4"}`}>
                        <Award className="mx-auto mb-3" size={40} />
                        <h3 className="text-lg sm:text-xl font-bold mb-2">{cert.title}</h3>
                        <p className="text-xs sm:text-sm text-white/90 mb-2">{cert.organizer}</p>
                        <p className="text-lg font-bold text-white/95">{cert.year}</p>
                        <p className="text-xs text-white/70 mt-3">
                          {cert.pdf ? "Click to open certificate (PDF)" : "Click to view details"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Wrapper>
              )
            })}
          </div>

          <button
            onMouseEnter={() => startAutoScroll("left")}
            onMouseLeave={stopAutoScroll}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 p-2 rounded-full bg-accent/80 text-white hover:bg-accent transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onMouseEnter={() => startAutoScroll("right")}
            onMouseLeave={stopAutoScroll}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 p-2 rounded-full bg-accent/80 text-white hover:bg-accent transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Modal for Certificate Details */}
        {selectedCert && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="w-full max-w-2xl bg-card border border-border rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Certificate Image */}
              <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden flex items-center justify-center p-8">
                <img
                  src={selectedCert.image || "/placeholder.svg"}
                  alt={selectedCert.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Info */}
              <div className="p-8 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mt-2">{selectedCert.title}</h3>
                    <p className="text-accent text-sm font-semibold mt-2">{selectedCert.organizer}</p>
                  </div>
                  <p className="text-2xl font-bold gradient-text">{selectedCert.year}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-foreground/70">{selectedCert.description}</p>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-full px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  )
}
