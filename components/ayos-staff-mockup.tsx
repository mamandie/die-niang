import Image from "next/image"
import { ArrowRight, Bell, CalendarDays, Check, ChevronRight, Eye, FileText, House, LockKeyhole, Mail, MapPin, Signal, UserRound, Wifi } from "lucide-react"
import type { Lang } from "@/lib/content"

function PhoneStatus() {
  return <div className="ayos-status"><span>9:41</span><span className="ayos-status-icons"><Signal /><Wifi /><i /></span></div>
}

/** An illustrative presentation of the employee app, with no real account data. */
export function AyosStaffMockup({ lang }: { lang: Lang }) {
  const fr = lang === "fr"

  return (
    <figure className="ayos-mockup" aria-label={fr ? "Mockup de l’application mobile AYOS Staff : connexion et espace salarié" : "AYOS Staff mobile app mockup: sign-in and employee workspace"}>
      <div className="ayos-stage" aria-hidden="true">
        <div className="ayos-halo" />
        <span className="ayos-orbit ayos-orbit-one" /><span className="ayos-orbit ayos-orbit-two" />

        <div className="ayos-phone ayos-phone-back">
          <div className="ayos-phone-screen ayos-workspace">
            <PhoneStatus />
            <div className="ayos-workspace-header"><span className="ayos-mini-brand">AY<span>OS</span></span><Bell /><span className="ayos-avatar">AY</span></div>
            <div className="ayos-dashboard">
              <span className="ayos-eyebrow">{fr ? "MON ESPACE SALARIÉ" : "MY EMPLOYEE SPACE"}</span>
              <h4>{fr ? "Une belle journée" : "A great day"}<br />{fr ? "vous attend." : "awaits you."}<span>✦</span></h4>
              <div className="ayos-week">
                {(fr ? ["L", "M", "M", "J", "V"] : ["M", "T", "W", "T", "F"]).map((day, i) => <span key={i} className={i === 2 ? "ayos-day-active" : undefined}>{day}<b>{12 + i}</b><i /></span>)}
              </div>
              <div className="ayos-section-label"><strong>{fr ? "Votre prochaine mission" : "Your next assignment"}</strong><ChevronRight /></div>
              <div className="ayos-mission">
                <span className="ayos-confirmed"><i />{fr ? "Mission confirmée" : "Confirmed assignment"}</span>
                <span className="ayos-hotel-icon">H<span>✦</span></span>
                <h5>{fr ? "Réceptionniste" : "Receptionist"}</h5>
                <p>{fr ? "Hôtellerie · Paris" : "Hospitality · Paris"}</p>
                <div className="ayos-mission-time"><CalendarDays /><span>{fr ? "Mercredi 14" : "Wednesday 14"}<b>07:00 — 15:00</b></span><ArrowRight /></div>
                <span className="ayos-location"><MapPin />{fr ? "Voir les détails de la mission" : "View assignment details"}</span>
              </div>
            </div>
            <div className="ayos-tabbar"><span className="ayos-tab-active"><House />{fr ? "Accueil" : "Home"}</span><span><CalendarDays />{fr ? "Planning" : "Schedule"}</span><span><FileText />{fr ? "Missions" : "Assignments"}</span><span><UserRound />{fr ? "Profil" : "Profile"}</span></div>
            <span className="ayos-home-indicator" />
          </div>
        </div>

        <div className="ayos-phone ayos-phone-front">
          <div className="ayos-phone-screen ayos-login">
            <PhoneStatus />
            <div className="ayos-login-photo"><Image src="/projects/ayostaff/hotel-reception.webp" alt="" fill sizes="280px" /><Image className="ayos-login-logo" src="/projects/ayostaff/logo-white.png" alt="" width={148} height={29} /></div>
            <div className="ayos-login-sheet">
              <span className="ayos-welcome-label">{fr ? "VOTRE ESPACE, SIMPLEMENT." : "YOUR SPACE, SIMPLIFIED."}</span>
              <h4>{fr ? "Heureuse de" : "Welcome"}<br />{fr ? "vous revoir" : "back"}<span /></h4>
              <p>{fr ? "Vos missions et votre planning vous attendent." : "Your assignments and schedule are waiting."}</p>
              <div className="ayos-login-fields"><span>{fr ? "Adresse e-mail" : "Email address"}</span><div><Mail /><span>{fr ? "prenom@exemple.fr" : "name@example.com"}</span><Check /></div><span>{fr ? "Mot de passe" : "Password"}</span><div><LockKeyhole /><span className="ayos-password">••••••••••</span><Eye /></div></div>
              <span className="ayos-remember"><i><Check /></i>{fr ? "Rester connectée" : "Keep me signed in"}</span>
              <div className="ayos-login-cta">{fr ? "Ouvrir mon espace" : "Open my workspace"}<ArrowRight /></div>
              <span className="ayos-forgot">{fr ? "Mot de passe oublié ?" : "Forgot password?"}</span>
              <span className="ayos-secure"><LockKeyhole />{fr ? "Votre espace personnel sécurisé" : "Your secure personal workspace"}</span>
            </div>
            <span className="ayos-home-indicator" />
          </div>
        </div>
      </div>
      <figcaption><span />{fr ? "AYOS Staff · Espace salarié" : "AYOS Staff · Employee workspace"}<span className="ayos-mockup-label">{fr ? "Mockup mobile" : "Mobile mockup"}</span></figcaption>
    </figure>
  )
}
