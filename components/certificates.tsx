"use client"

import { useState, useRef, useEffect } from "react"
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react"

interface Certificate {
  id: number
  title: string
  organizer: string
  year: string
  type: "hackathon" | "training" | "competition" | "certification"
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
    description:
      "Finalist award for outstanding performance in CodeByte Hackathon competition with innovative problem-solving approach.",
  },
  {
    id: 3,
    title: "Finalist – Code Storm Hackathon",
    organizer: "DIT University, Dehradun",
    year: "2025",
    type: "hackathon",
    description:
      "Finalist achievement in Code Storm Hackathon demonstrating advanced problem-solving abilities and technical skills.",
  },
  {
    id: 4,
    title: "Finalist – TSEC CodeStorm",
    organizer: "Thadomal Shahani Engineering College, Mumbai",
    year: "2025",
    type: "hackathon",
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
    description:
      "Participated in state-level technical quiz competition showcasing comprehensive technical knowledge and quick thinking.",
  },
  {
    id: 6,
    title: "6 Weeks Industrial IT Internship",
    organizer: "RCF Ltd. (Govt. of India, Thal, Raigad)",
    year: "2023",
    type: "training",
    description:
      "Completed 6-week IT trainee program at RCF (Rashtriya Chemicals & Fertilizers Ltd.) with hands-on technical experience.",
  },
  {
    id: 7,
    title: "MS-CIT Certification",
    organizer: "Government Authorized",
    year: "2022",
    type: "certification",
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
          <div
            ref={scrollContainerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 hide-scrollbar"
          >
            {certificates.map((cert, index) => {
              const isActive = index === activeIndex

              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`flex-shrink-0 w-[85vw] sm:w-96 md:w-[28rem] cursor-pointer transition-all duration-500 hover:z-10 ${isActive ? "scale-105 z-10" : "hover:scale-105"}`}
                >
                  <div className={`relative rounded-3xl border transition-all duration-500 min-h-[220px] p-6 flex items-center justify-center text-center ${isActive ? "border-accent/50 bg-card shadow-2xl shadow-accent/20" : "border-border bg-card/80 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20"}`}>
                    <div className="space-y-3">
                      <Award className="mx-auto text-accent" size={28} />
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">{cert.type}</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">{cert.title}</h3>
                      <p className="text-sm text-foreground/70">Click for details</p>
                    </div>
                  </div>
                </div>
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

        {selectedCert && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="w-full max-w-xl bg-card border border-border rounded-2xl overflow-hidden max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">{selectedCert.type}</p>
                    <h3 className="text-xl font-bold text-foreground mt-1.5">{selectedCert.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="rounded-full border border-border p-2 text-foreground/70 hover:bg-muted"
                    aria-label="Close certificate details"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="border-t border-border pt-3 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-foreground/80">{selectedCert.organizer}</p>
                    <p className="text-lg font-bold gradient-text">{selectedCert.year}</p>
                  </div>
                  <p className="text-sm text-foreground/75 leading-relaxed">{selectedCert.description}</p>
                </div>

                {selectedCert.pdf && (
                  <a
                    href={selectedCert.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 font-medium"
                  >
                    View Certificate
                  </a>
                )}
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
      `}</style>
    </section>
  )
}
