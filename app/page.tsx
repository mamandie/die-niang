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

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <div id="portfolio-content">
          <Projects projects={projects} />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Services />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
