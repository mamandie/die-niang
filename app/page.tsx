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
import { staticProjectFallback } from "@/modules/projects"

export default function Page() {
  const projects = staticProjectFallback()

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects projects={projects.map(({ id, title, description, tags, image, demoUrl, repoUrl, featured, format }) => ({
          id,
          title,
          description,
          tags,
          image,
          demoUrl,
          repoUrl,
          featured,
          format: format ?? "web",
        }))} />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
