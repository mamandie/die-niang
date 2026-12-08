import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Dié Niang — Développeuse Full Stack Web et Mobile à Dakar, Sénégal"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/die.jpeg"))

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "60px 68px", background: "#f8f4ed", color: "#382d29", position: "relative" }}>
      <div style={{ position: "absolute", top: 60, bottom: 60, left: 38, width: 5, background: "#591c30", borderRadius: 5 }} />
      <div style={{ display: "flex", flexDirection: "column", width: 730 }}>
        <div style={{ display: "flex", color: "#591c30", fontSize: 17, letterSpacing: 3, fontWeight: 700, marginBottom: 28 }}>PORTFOLIO · DAKAR, SÉNÉGAL</div>
        <div style={{ display: "flex", fontSize: 86, letterSpacing: -4, fontWeight: 700, lineHeight: 1.1 }}>Dié Niang<span style={{ color: "#591c30" }}>.</span></div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 22 }}>Développeuse Full Stack</div>
        <div style={{ display: "flex", fontSize: 23, color: "#63574d", marginTop: 14 }}>Applications web et mobiles</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 36 }}>
          {["React", "Next.js", "Flutter", "Laravel"].map(technology => <div key={technology} style={{ display: "flex", padding: "9px 16px", border: "1px solid #d9ccbb", borderRadius: 30, fontSize: 18 }}>{technology}</div>)}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} width={224} height={288} alt="" style={{ objectFit: "cover", objectPosition: "50% 35%", borderRadius: 30, border: "5px solid #fff9ef" }} />
        <svg width="72" height="62" viewBox="35 70 430 355" fill="none">
          <g transform="translate(0 -62.5) scale(1 1.25)" stroke="#591c30" strokeWidth="9" strokeLinejoin="miter">
            <path d="M65 110H180L320 250L180 390H65V110Z" />
            <path d="M102 148H164L266 250L164 352H102V148Z" />
            <path d="M245 390V110L435 390V110" />
            <path d="M282 390V230L398 390M282 110L398 270V110" />
          </g>
        </svg>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 13, background: "#382d29" }} />
    </div>,
    size,
  )
}
