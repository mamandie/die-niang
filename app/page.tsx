import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Education } from "@/components/sections/education"
import { Services } from "@/components/sections/services"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { projects } from "@/lib/content"
import { getStructuredData } from "@/lib/seo"

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main-content">
        <Hero />
        <div id="portfolio-content">
          <div className="portfolio-section"><Projects projects={projects} /></div>
          <About />
          <div className="portfolio-section"><Skills /></div>
          <div className="portfolio-section"><Experience /></div>
          <Education />
          <Services />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
