import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button/Button";
import styles from "./Packages.module.scss";

// The landing page's pitch for the CRM. Prices live on /pricing/crm; this
// section's job is to hook the visitor and send them there. (The Virtual
// Assistant card is hidden for now; /pricing/va still exists.)

const CRM_POINTS = [
  "Two packages: Growth and Premium",
  "Contacts, pipeline and booking in one place",
  "Clients, sessions, invoices and email automations",
  "On your own domain, with your branding",
  "Live in about 12–15 weeks, with 90 days of priority support",
  "The code and the data are yours",
];

const ctaVars = {
  "--btn-shadow": "0 16px 38px -14px rgba(247,168,27,.9)",
  "--btn-shadow-hover": "0 24px 48px -14px rgba(247,168,27,1)",
  "--btn-hover-lift": "translateY(-2px)",
} as CSSProperties;

export function Packages() {
  return (
    <section id="pricing" className={styles.section}>
      <div aria-hidden="true" data-motion="" className={styles.glowCyan} />
      <div aria-hidden="true" data-motion="" className={styles.glowAmber} />

      <div className={styles.container}>
        <div className={styles.intro} data-reveal="" style={{ animationName: "rise" }}>
          <p className={styles.eyebrow}>Pricing</p>
          <h2 className={styles.heading}>
            Own your CRM. <span className={styles.headingSoft}>Pay once, keep it for good.</span>
          </h2>
          <p className={styles.lead}>
            A CRM built around how your business works, on your own domain and with your branding.
            No monthly bill for software you&apos;ll never own.
          </p>
        </div>

        <div className={styles.grid}>
          <article id="crm" className={styles.cardCrm} data-reveal="" style={{ animationName: "riseIn" }}>
            <div aria-hidden="true" data-motion="" className={styles.cardShine} />
            <div className={styles.cardTop}>
              <span className={styles.tagCrm}>CRM</span>
              <span className={styles.newBadge}>
                <span aria-hidden="true" data-motion="" className={styles.newDot} />
                New
              </span>
            </div>
            <h3 className={styles.cardTitle}>Your own CRM</h3>
            <p className={styles.cardHook}>
              Stop paying every month for software you&apos;ll never own. We build yours once, and
              it&apos;s yours for good.
            </p>

            <div className={styles.rentOwn} aria-label="Renting versus owning">
              <span className={styles.rent}>Renting: a bill every month</span>
              <span aria-hidden="true" className={styles.arrow}>
                →
              </span>
              <span className={styles.own}>Owning: pay once</span>
            </div>

            <ul className={styles.points}>
              {CRM_POINTS.map((point) => (
                <li key={point} className={styles.point}>
                  <span aria-hidden="true" className={styles.checkCrm}>
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Button href="/pricing/crm" variant="amber" className={styles.cta} sheen sheenDuration="4.6s" style={ctaVars}>
                See CRM pricing →
              </Button>
              <span className={styles.demoHint}>Or try the live demo at the top of the page.</span>
            </div>
          </article>

        </div>

        <p className={styles.unsure} data-reveal="" style={{ animationName: "rise" }}>
          Not sure it&apos;s the right fit?{" "}
          <a href="/book" className={styles.unsureLink}>
            Book a free discovery call
          </a>{" "}
          and we&apos;ll tell you honestly.
        </p>
      </div>
    </section>
  );
}
