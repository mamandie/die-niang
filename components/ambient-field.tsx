"use client"

import { useEffect, useRef } from "react"
import type { Body as PhysicsBody, Engine as PhysicsEngine } from "matter-js"

export function AmbientField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    const hero = canvas?.closest("section")
    if (!canvas || !context || !hero) return
    const surface = canvas
    const ctx = context
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const compact = window.matchMedia("(max-width: 650px)")
    const attractionStrength = 0.000002
    let disposed = false
    let generation = 0
    let frame = 0
    let previousTime = 0
    let accumulator = 0
    let width = 0
    let height = 0
    let inView = true
    let pointerActive = false
    let pointer = { x: 0, y: 0 }
    let attraction = { x: 0, y: 0 }
    let engine: PhysicsEngine | null = null
    let bodies: PhysicsBody[] = []
    let center: PhysicsBody | null = null
    let physics: typeof import("matter-js") | null = null
    let palette: string[] = []

    function updatePalette() {
      const style = getComputedStyle(surface)
      palette = ["polygon", "line", "small", "orb", "warm", "large"].map(name => style.getPropertyValue(`--ambient-${name}`).trim())
      bodies.forEach((body, index) => {
        const group = Math.floor(index / 4)
        const kind = index % 4
        body.render.fillStyle = kind === 0 ? palette[0] : kind === 1 ? palette[2] : kind === 2 ? (group % 4 === 0 ? palette[4] : palette[3]) : palette[5]
        body.render.strokeStyle = palette[1]
      })
      paint()
    }

    function clearWorld() {
      if (engine && physics) {
        physics.Composite.clear(engine.world, false)
        physics.Engine.clear(engine)
      }
      engine = null
      center = null
      bodies = []
    }

    function paint() {
      ctx.clearRect(0, 0, width, height)
      for (const body of bodies) {
        ctx.beginPath()
        if (body.circleRadius) ctx.arc(body.position.x, body.position.y, body.circleRadius, 0, Math.PI * 2)
        else {
          body.vertices.forEach((vertex, index) => {
            if (index === 0) ctx.moveTo(vertex.x, vertex.y)
            else ctx.lineTo(vertex.x, vertex.y)
          })
          ctx.closePath()
        }
        ctx.fillStyle = body.render.fillStyle || palette[0]
        ctx.strokeStyle = body.render.strokeStyle || palette[1]
        ctx.lineWidth = body.render.lineWidth || 1
        ctx.fill()
        ctx.stroke()
      }
      if (center?.circleRadius) {
        ctx.beginPath()
        ctx.arc(center.position.x, center.position.y, center.circleRadius, 0, Math.PI * 2)
        ctx.fillStyle = palette[1]
        ctx.fill()
      }
    }

    function step(time: number) {
      if (disposed || !engine || !physics || !center || !inView || document.hidden || reducedMotion.matches || compact.matches) return
      if (previousTime) accumulator += Math.min(time - previousTime, 60)
      previousTime = time
      while (accumulator >= 1000 / 60) {
        const target = pointerActive ? pointer : { x: width / 2, y: height / 2 }
        attraction.x += (target.x - attraction.x) * 0.2
        attraction.y += (target.y - attraction.y) * 0.2
        physics.Body.setPosition(center, attraction)
        for (const body of bodies) {
          physics.Body.applyForce(body, body.position, {
            x: (attraction.x - body.position.x) * attractionStrength,
            y: (attraction.y - body.position.y) * attractionStrength,
          })
        }
        physics.Engine.update(engine, 1000 / 60)
        accumulator -= 1000 / 60
      }
      paint()
      frame = requestAnimationFrame(step)
    }

    function resume() {
      cancelAnimationFrame(frame)
      previousTime = 0
      accumulator = 0
      if (engine && !reducedMotion.matches && !compact.matches && inView && !document.hidden) frame = requestAnimationFrame(step)
    }

    async function configure() {
      const currentGeneration = ++generation
      cancelAnimationFrame(frame)
      clearWorld()
      const bounds = surface.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const density = Math.min(window.devicePixelRatio || 1, 2)
      surface.width = Math.round(width * density)
      surface.height = Math.round(height * density)
      ctx.setTransform(density, 0, 0, density, 0, 0)
      if (compact.matches || width < 1 || height < 1) {
        surface.dataset.mode = "disabled"
        return
      }
      const module = await import("matter-js")
      if (disposed || currentGeneration !== generation) return
      physics = module.default || module
      engine = physics.Engine.create({ gravity: { x: 0, y: 0, scale: 0 } })
      attraction = { x: width / 2, y: height / 2 }
      pointerActive = false
      center = physics.Bodies.circle(attraction.x, attraction.y, Math.max(width, height) / 50, { isStatic: true })
      physics.Composite.add(engine.world, center)
      let seed = 1729
      function random() {
        seed = (seed * 16807) % 2147483647
        return (seed - 1) / 2147483646
      }
      const groups = width > 1000 ? 54 : 36
      for (let index = 0; index < groups; index++) {
        const x = random() * width
        const y = random() * height
        const radius = 12 + random() * Math.min(65, width / 19)
        const polygon = physics.Bodies.polygon(x, y, 3 + Math.floor(random() * 4), radius, {
          angle: random() * Math.PI * 2,
          frictionAir: 0.025,
          friction: 0.05,
          restitution: 0.35,
          render: { lineWidth: 1.1 },
        })
        physics.Body.setMass(polygon, radius / 22)
        bodies.push(polygon)
        for (let size = 0; size < 3; size++) {
          const circle = physics.Bodies.circle(random() * width, random() * height, size === 0 ? 2 + random() * 6 : 5 + random() * 20, {
            frictionAir: size === 2 ? 0.15 : 0.018,
            restitution: 0.4,
            render: {
              lineWidth: 1,
            },
          })
          physics.Body.setMass(circle, size === 1 ? 4 : 0.25)
          bodies.push(circle)
        }
      }
      physics.Composite.add(engine.world, bodies)
      surface.dataset.mode = reducedMotion.matches ? "static" : "physics"
      updatePalette()
      resume()
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return
      const bounds = surface.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      pointerActive = true
    }
    function leave() { pointerActive = false }
    const resizeObserver = new ResizeObserver(() => { void configure() })
    const visibilityObserver = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; resume() })
    const themeObserver = new MutationObserver(updatePalette)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    resizeObserver.observe(surface)
    visibilityObserver.observe(surface)
    hero.addEventListener("pointermove", move, { passive: true })
    hero.addEventListener("pointerleave", leave)
    document.addEventListener("visibilitychange", resume)
    reducedMotion.addEventListener("change", configure)
    compact.addEventListener("change", configure)
    return () => {
      disposed = true
      generation++
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      themeObserver.disconnect()
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", leave)
      document.removeEventListener("visibilitychange", resume)
      reducedMotion.removeEventListener("change", configure)
      compact.removeEventListener("change", configure)
      clearWorld()
    }
  }, [])

  return <canvas ref={ref} className="ambient-field" aria-hidden="true" />
}
