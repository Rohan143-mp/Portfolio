"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, Github, Globe, X } from "lucide-react"

interface Project {
  id: number
  title: string
  category: string
  description: string
  technologies: string[]
  github?: string
  link?: string
  featured: boolean
}

const projects: Project[] = [
  {
    id: 1,
    title: "AI-Legal-Verifier",
    category: "AI & Machine Learning",
    description:
      "Advanced AI-powered legal document verification system using machine learning algorithms for automated document analysis and fraud detection.",
    technologies: ["Python", "React", "Node.js", "ML", "NLP"],
    github: "https://github.com/Rohan143-mp/AI-Legal-Verifier",
    featured: true,
  },
  {
    id: 2,
    title: "Indian-Music-Recommendation-System",
    category: "AI & Machine Learning",
    description:
      "ML-based recommendation engine for Indian music with personalized suggestions using collaborative filtering and content-based algorithms.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    featured: true,
  },
  {
    id: 3,
    title: "Signify",
    category: "Web Development",
    description:
      "Dynamic web application with modern UI/UX principles, responsive design, and real-time features for interactive user engagement.",
    technologies: ["React", "Node.js", "MongoDB"],
    featured: true,
  },
  {
    id: 4,
    title: "Echo-Box",
    category: "Software & Desktop",
    description:
      "Interactive desktop application for audio processing, management, and real-time audio visualization with advanced sound controls.",
    technologies: ["Java", "Audio API", "Swing"],
    featured: true,
  },
  {
    id: 5,
    title: "LEEZA (Voice Assistant)",
    category: "AI & Machine Learning",
    description:
      "Advanced voice assistant powered by AI with natural language processing capabilities for voice recognition and command execution.",
    technologies: ["Python", "NLP", "Speech Recognition"],
    featured: true,
  },
  {
    id: 6,
    title: "NetTalk - Java Chat Server",
    category: "Software & Desktop",
    description:
      "Real-time chat application with socket programming and multi-user support for seamless peer-to-peer communication.",
    technologies: ["Java", "Socket Programming", "Threading"],
    featured: true,
  },
  {
    id: 7,
    title: "House-Rental-Management",
    category: "Web Development",
    description:
      "Full-stack rental management system with booking, payment integration, and property management features for landlords and tenants.",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    featured: false,
  },
  {
    id: 8,
    title: "Apolo-Hospital-Management",
    category: "Software & Desktop",
    description:
      "Comprehensive hospital management system with patient records, scheduling, billing, and appointment management capabilities.",
    technologies: ["VB.NET", "SQL Server", "Windows Forms"],
    featured: false,
  },
  {
    id: 9,
    title: "StealthGuard-VPN",
    category: "Software & Desktop",
    description:
      "Secure VPN application with encryption, network privacy features, and anonymous browsing capabilities for secure internet access.",
    technologies: ["Java", "Cryptography", "Networking"],
    featured: false,
  },
  {
    id: 10,
    title: "Snake-Game-Using-C-Graphics",
    category: "Software & Desktop",
    description:
      "Classic snake game implementation in C using graphics library with interactive gameplay and score tracking.",
    technologies: ["C", "Graphics Library"],
    featured: false,
  },
  {
    id: 11,
    title: "Pest-Control-Services-Website",
    category: "Web Development",
    description:
      "Professional website for pest control services with service listings, booking system, and customer testimonials.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    featured: false,
  },
  {
    id: 12,
    title: "Blood-Donation-Booking",
    category: "Web Development",
    description:
      "Blood donation platform connecting donors and recipients with scheduling, donor management, and medical history tracking.",
    technologies: ["React Native", "Node.js", "MongoDB"],
    featured: false,
  },
  {
    id: 13,
    title: "DevOps Practical Repo",
    category: "Other",
    description:
      "Comprehensive DevOps implementation with CI/CD pipelines, containerization, and infrastructure automation practices.",
    technologies: ["Docker", "Kubernetes", "Jenkins"],
    featured: false,
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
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
    <section
      id="projects"
      className="relative w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/30 to-background"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">Featured Projects</h2>
          <p className="text-foreground/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Explore my diverse portfolio of 13+ projects spanning AI/ML, web development, and desktop applications
          </p>
        </div>

        <div className="relative group px-8">
          <div
            ref={scrollContainerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 hide-scrollbar"
          >
            {projects.map((project, index) => {
              const isActive = index === activeIndex

              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`flex-shrink-0 w-[85vw] sm:w-96 md:w-[28rem] cursor-pointer transition-all duration-500 hover:z-10 ${isActive ? "scale-105 z-10" : "hover:scale-105"}`}
                >
                  <div className={`relative rounded-3xl border transition-all duration-500 min-h-[220px] p-6 flex items-center justify-center text-center ${isActive ? "border-accent/50 bg-card shadow-2xl shadow-primary/20" : "border-border bg-card/80 hover:border-accent/50 hover:shadow-2xl hover:shadow-primary/20"}`}>
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">{project.category}</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">{project.title}</h3>
                      <p className="text-sm text-foreground/70">Click to view details</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            onMouseEnter={() => startAutoScroll("left")}
            onMouseLeave={stopAutoScroll}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 p-2 rounded-full bg-primary/80 text-white hover:bg-primary transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onMouseEnter={() => startAutoScroll("right")}
            onMouseLeave={stopAutoScroll}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 p-2 rounded-full bg-primary/80 text-white hover:bg-primary transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl bg-card border border-border rounded-2xl overflow-hidden max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">{selectedProject.category}</p>
                  <h3 className="text-xl font-bold text-foreground mt-1.5">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-border p-2 text-foreground/70 hover:bg-muted"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-sm text-foreground/75 leading-relaxed">{selectedProject.description}</p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-foreground/60 mb-2">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-muted text-foreground/80 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                )}
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-border text-foreground text-sm hover:bg-muted"
                  >
                    <Globe size={14} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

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
