import { Reveal } from "@/components/reveal"

export function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return (
    <Reveal>
      <div className="section-heading">
        <div className="section-heading-title"><span className="section-number">{index} /</span><h2>{title}<span className="heading-dot">.</span></h2></div>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </Reveal>
  )
}
