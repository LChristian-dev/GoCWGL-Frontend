"use client";

import { useId, useState } from "react";
import styles from "./Faq.module.scss";

export type FaqItem = [question: string, answer: string];

// Mirrors the client app's VA agreement (gocwgl-admin
// src/features/portal/components/VaRequestModal.tsx and lib/vaAgreement.ts).
const VA_ITEMS: FaqItem[] = [
  [
    "How do I hire a VA?",
    "Become a client: create your free account at app.gocwgl.com, then request a VA from your client portal with the role, the hours a week and the pay range you have in mind. We match you with a VA for your business.",
  ],
  [
    "How much will I pay my VA?",
    "Each VA sets their own hourly rate. As a guide, at typical rates of $6–$9 an hour, 10 hours a week is about $260–$390 a month, 20 hours about $520–$780, and 40 hours about $1,040–$1,560. These are estimates; your VA's actual pay depends on who you hire and the hours they log.",
  ],
  [
    "How do I pay my VA?",
    "Directly. Your VA sends you their own invoices for their hours, and you pay them to your VA's payment method. You'll see the full terms in your client portal before you request a VA.",
  ],
  [
    "What if I only need one project done?",
    "Request an open project instead of set weekly hours. Tell us what it is, your estimated budget and when it's due; GoCWGL sends you a quote, and assigns your VA as soon as the invoice is paid.",
  ],
  [
    "Can I change the hours later?",
    "Yes. Change the hours on your request in your client portal.",
  ],
  [
    "How do I work with my VA day to day?",
    "From your client portal: assign tasks with a main VA and backups, share logins safely in Assets, add your own SOPs, see clock-ins in Attendance and what they logged in the VA tracker, and rate their work.",
  ],
];

export const CRM_ITEMS: FaqItem[] = [
  [
    "Who is the CRM for?",
    "Coaches, consultants, and coaching and consulting firms. Growth suits independent business, executive and online coaches, business consultants, and small coaching or consulting firms. Premium suits established coaching companies, growing consulting firms, multi-coach organizations, businesses with several teams, and coaches or consultants selling online courses or memberships.",
  ],
  [
    "What's the difference between Growth and Premium?",
    "It's one CRM at two levels: both have the same modern design and menu, unlimited team logins, your branding, team training and 90 days of priority support. Growth ($8,500) is a complete CRM: leads, contacts, companies, sales pipeline and deals; clients, onboarding, programs & services, appointments & sessions and client progress; course sales pages; tasks, calendar, forms, pages and documents; email campaigns and standard automations; invoices, payment tracking and standard reports. Premium (from $15,000) adds custom modules, advanced automations with conditions and branching, a full course platform with student accounts and learning progress, an advanced client portal (Growth includes a simple one), subscriptions and recurring payments, custom dashboards and reports, custom roles and permissions, more integrations, and moving your data over.",
  ],
  [
    "Can I sell online courses?",
    "Yes. Growth includes course sales pages with descriptions, pricing and inquiry or registration forms. Premium adds a full course platform: lessons, student accounts, enrollments, course access and learning progress, with quizzes, assignments, certificates, memberships and subscription courses available as scoped.",
  ],
  [
    "Can I use my own words and hide menus I don't need?",
    "Yes. Your CRM uses your terminology, such as “Coaching Sessions” or “Consultations”, and “Coaching Clients” or “Business Clients”. Menus you don't use stay hidden: a coach who doesn't sell courses won't see Courses & Learning.",
  ],
  [
    "If you build my CRM, do I own it?",
    "Yes. Everything we build and every record in it is yours, and you can export your data at any time. It runs on your own domain, with your branding.",
  ],
  [
    "Is there a monthly fee?",
    "No subscription or per-login fees. You pay for the build once, or spread it over 6 or 12 monthly payments that end when the plan does. Your first year after launch is free: security updates, backups and monitoring, keeping your code up to date, and unlimited revisions. After that, the Care plan is $800 a year.",
  ],
  [
    "What's the difference between a revision and a new feature?",
    "A revision changes something already in your CRM: wording, fields, layout, pipeline stages, an automation's timing. A new feature adds something it doesn't do yet: a new menu, record type, integration or report. Revisions are unlimited with the Care plan; new features are quoted.",
  ],
  [
    "Can you move my data from my current CRM?",
    "Yes. We import your spreadsheets and data from your current CRM, whether that's GoHighLevel, HubSpot, Zoho or something else, so you start with your history in place. Large or complex moves come with Premium, or are quoted separately for Growth.",
  ],
  [
    "Will it work with my existing website?",
    "Yes. Booking calendars and forms come with embed codes that work on any website: inline, as a popup button, or as a link. Every form submission and booking lands in your CRM as a contact.",
  ],
  [
    "How long does a CRM build take?",
    "About 12–15 weeks of design, building and testing. It starts with a discovery call and a blueprint of every screen and automation that you approve, then we build it with weekly updates in Build progress, move your data in, train your team and go live together.",
  ],
  [
    "Can I add features after my CRM is built?",
    "Yes. Once your CRM is launched and you and GoCWGL both mark it complete, each new feature starts at $100, depending on how complex it is. We quote it before any work starts.",
  ],
  [
    "How do I pay?",
    "You choose your package and how to pay when you request. Growth: one payment of $8,500, or a $3,400 down payment then $850 a month for 6 months or $425 a month for 12 months. Premium: one payment of $15,000, or a $6,000 down payment then $1,500 a month for 6 months or $750 a month for 12 months. The plans cost the same in total as paying in full. Book a call first: nothing is billed until you approve the quote. Then we send your invoice; on a monthly plan you get one invoice for the down payment, then one per monthly payment.",
  ],
];

type FaqTopic = "crm" | "va";

// CRM first, matching the order the site presents the two offers in.
const FAQ_GROUPS: Array<{ topic: FaqTopic; title: string; items: FaqItem[] }> = [
  { topic: "crm", title: "Your own CRM", items: CRM_ITEMS },
  { topic: "va", title: "Virtual assistants", items: VA_ITEMS },
];

/** First item open by default; opening one closes the others (across both
 * groups), and clicking the open one closes it. */
export function Faq({ only }: { only?: FaqTopic } = {}) {
  const [openKey, setOpenKey] = useState("0-0");
  const groups = only ? FAQ_GROUPS.filter((g) => g.topic === only) : FAQ_GROUPS;
  const idPrefix = useId();

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.intro} data-reveal="" style={{ animationName: "rise" }}>
          <p className={styles.eyebrow}>Common questions</p>
          <h2 className={styles.heading}>Straight answers.</h2>
        </div>

        {groups.map((group, groupIndex) => (
          <div key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle} data-reveal="" style={{ animationName: "rise" }}>
              {group.title}
            </h3>

            <div className={styles.list}>
              {group.items.map(([question, answer], index) => {
                const key = `${groupIndex}-${index}`;
                const isOpen = openKey === key;
                const panelId = `${idPrefix}-panel-${key}`;
                const triggerId = `${idPrefix}-trigger-${key}`;

                return (
                  <div
                    key={question}
                    className={styles.item}
                    data-reveal=""
                    style={{ animationName: "riseIn" }}
                  >
                    <button
                      type="button"
                      id={triggerId}
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenKey(isOpen ? "" : key)}
                    >
                      <span className={styles.question}>{question}</span>
                      <span
                        aria-hidden="true"
                        className={[styles.icon, isOpen && styles.iconOpen]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        +
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={[styles.answerWrap, isOpen && styles.answerWrapOpen]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <p className={styles.answer}>{answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
