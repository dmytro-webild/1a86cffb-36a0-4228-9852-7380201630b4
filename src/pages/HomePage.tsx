import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import MetricsSparkTiles from "@/components/sections/metrics/MetricsSparkTiles";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Wealth Management"
          title="Decisive Solutions for Your Wealth"
          mutedTitle="with Expert Guidance"
          description="Navigate complex allocation models and mandates with expert guidance tailored to your objectives."
          primaryButton={{
            text: "Explore Guides",
            href: "#services"
          }}
          secondaryButton={{
            text: "Contact Support",
            href: "#contact"
          }}
          variant="chart"
          dashboard={{
            appName: "GWS Portal",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Allocations",
                icon: "chart"
              },
              {
                label: "Mandates",
                icon: "file"
              },
              {
                label: "Fund Range",
                icon: "folder"
              },
              {
                label: "Risk Monitor",
                icon: "overview"
              }
            ],
            activeIndex: 0,
            generalLabel: "Support",
            generalItems: [
              {
                label: "Guides",
                icon: "help"
              },
              {
                label: "Settings",
                icon: "settings"
              }
            ],
            pageTitle: "Overview",
            greeting: "Who decides allocation?",
            subline: "Compare GWS models, mandates, and funds.",
            stats: [
              {
                label: "Reporting Accuracy",
                value: "100%",
                delta: "AMF",
                points: [
                  90,
                  94,
                  96,
                  98,
                  100
                ]
              },
              {
                label: "Allocation Models",
                value: "GWS Guided",
                delta: "Paris",
                points: [
                  1,
                  2,
                  3,
                  4,
                  5
                ]
              }
            ],
            chart: {
              title: "Model Allocation",
              legend: [
                "Mandates",
                "Target"
              ],
              bars: [
                {
                  label: "Sec",
                  value: 45,
                  target: 50
                },
                {
                  label: "Fnd",
                  value: 30,
                  target: 35
                },
                {
                  label: "Str",
                  value: 25,
                  target: 25
                }
              ]
            },
            table: {
              title: "GWS Asset Guides",
              columns: [
                "Guide",
                "Decision Role"
              ],
              rows: [
                {
                  title: "Wealth Objectives",
                  meta: "Client Objectives",
                  value: "Ask Guide"
                },
                {
                  title: "Profile Allocation",
                  meta: "Risk Profile",
                  value: "Ask Guide"
                },
                {
                  title: "Individual Mandate",
                  meta: "Discretion Limit",
                  value: "Ask Guide"
                }
              ]
            },
            promo: {
              title: "Ask About a Guide",
              text: "Compare GWS allocation models and mandates.",
              progress: 1,
              button: {
                text: "Enquire Now",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Our Expertise"
          variant="metrics"
          title="Disciplined investment management for your wealth."
          mutedTitle="for your wealth."
          description="Explore structured wealth management solutions covering profile-based allocation, discretionary mandates, portfolio integration, and fund comparisons."
          items={[
            {
              title: "Wealth Objectives",
              heading: "Identify assets and horizon needs.",
              description: "Structure your assets according to cash flow requirements and long-term investment horizons with clarity.",
              points: [
                "Identify available liquid assets",
                "Define investment horizons",
                "Assess immediate cash needs"
              ],
              panel: {
                variant: "status",
                icon: "folder",
                title: "Asset Objectives",
                meta: "Q1 Review",
                rows: [
                  {
                    name: "Liquid Reserves",
                    status: "Allocated",
                    tone: "done"
                  },
                  {
                    name: "Growth Capital",
                    status: "In Progress",
                    tone: "pending"
                  },
                  {
                    name: "Tax Horizon",
                    status: "Scheduled",
                    tone: "pending"
                  }
                ],
                note: "Asset allocation strategy aligned with cash needs.",
                action: "Review horizons"
              }
            },
            {
              title: "Individual Mandates",
              heading: "Define clear discretion and limits.",
              description: "Establish formal management mandates with explicit risk limits, investment guidelines, and transparent reporting.",
              points: [
                "Clear discretionary boundaries",
                "Tailored risk parameters",
                "Detailed quarterly reporting"
              ],
              panel: {
                variant: "metrics",
                icon: "briefcase",
                title: "Mandate Limits",
                meta: "Active Policy",
                stats: [
                  {
                    label: "Max Drawdown",
                    value: "12%",
                    delta: "Enforced"
                  },
                  {
                    label: "Equity Cap",
                    value: "65%",
                    delta: "Compliant"
                  }
                ],
                chart: [
                  45,
                  50,
                  52,
                  58,
                  60,
                  62,
                  61
                ],
                chartType: "line",
                action: "View mandate"
              }
            },
            {
              title: "Portfolio Integration",
              heading: "Trace limits through rebalancing.",
              description: "Monitor portfolio rebalancing continuously to ensure adherence to single-issuer exposure and concentration rules.",
              points: [
                "Single-issuer risk checks",
                "Automated drift alerts",
                "Seamless execution"
              ],
              panel: {
                variant: "timeline",
                icon: "chart",
                title: "Rebalancing Trail",
                meta: "Cycle Step 3",
                steps: [
                  {
                    name: "Drift detection",
                    time: "09:00 AM",
                    done: true
                  },
                  {
                    name: "Limit compliance check",
                    time: "11:30 AM",
                    done: true
                  },
                  {
                    name: "Order execution",
                    time: "02:15 PM"
                  },
                  {
                    name: "Reporting update",
                    time: "05:00 PM"
                  }
                ],
                action: "Trace limits"
              }
            },
            {
              title: "Structured Products",
              heading: "Compare securities and funds.",
              description: "Evaluate barrier risks, issuer ratings, and payoff profiles across dedicated funds and structured investment vehicles.",
              points: [
                "Barrier risk analysis",
                "Issuer credit evaluation",
                "Capital protection levels"
              ],
              panel: {
                variant: "metrics",
                icon: "grid",
                title: "Product Analytics",
                meta: "Live Models",
                stats: [
                  {
                    label: "Protection",
                    value: "90%",
                    delta: "Capital"
                  },
                  {
                    label: "Yield Target",
                    value: "6.5%",
                    delta: "Annualized"
                  }
                ],
                chart: [
                  2,
                  4,
                  5,
                  7,
                  6,
                  8,
                  9
                ],
                chartType: "bars",
                action: "Compare funds"
              }
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsSparkTiles" data-webild-section-id="MetricsSparkTiles-1" data-section="metrics">
        <MetricsSparkTiles
          tag="Transparency"
          title="Cost and Liquidity Control"
          mutedTitle="Cost Control"
          description="Clear reporting for every investment decision."
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Reporting accuracy"
            },
            {
              value: 5,
              label: "Key client decision guides"
            },
            {
              value: 100,
              suffix: "%",
              label: "Mandate transparency"
            },
            {
              value: 24,
              suffix: "/7",
              label: "Portfolio valuation access"
            }
          ]}
          feature={{
            variant: "bars",
            label: "Reporting accuracy rate",
            value: 100,
            suffix: "%",
            delta: "+100%",
            points: [
              96,
              97,
              98,
              99,
              100
            ],
            imageSrc: "https://img.b2bpic.net/free-photo/team-investors-analyzing-profit-amount-making-decisions_482257-88610.jpg",
            imageAlt: "Team of investors analyzing profit amount and making decisions"
          }}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="Service Range"
          title="Client-Centric Wealth Guides"
          mutedTitle="for investors"
          description="Access our specialized wealth management documentation detailing allocation models, risk profiles, regulatory scope, and tailored investment mandates."
          button={{
            text: "Ask About a Guide",
            href: "#contact"
          }}
          items={[
            {
              name: "Allocation Model",
              category: "Mandate Models",
              icon: "book"
            },
            {
              name: "Risk Profiles",
              category: "Asset Allocation",
              icon: "chart"
            },
            {
              name: "Wealth Transfer",
              category: "Succession Plan",
              icon: "users"
            },
            {
              name: "Restricted Funds",
              category: "Fund Access",
              icon: "bank"
            },
            {
              name: "AMF Licensing",
              category: "Licensing Info",
              icon: "file"
            },
            {
              name: "Discretion Limits",
              category: "Mandates",
              icon: "database"
            },
            {
              name: "Structured Assets",
              category: "Investments",
              icon: "grid"
            },
            {
              name: "Cost Structure",
              category: "Reporting",
              icon: "receipt"
            },
            {
              name: "Liquidity Controls",
              category: "Risk Metrics",
              icon: "table"
            },
            {
              name: "Issuer Risk",
              category: "Risk Metrics",
              icon: "zap"
            },
            {
              name: "Privacy Policy",
              category: "Compliance",
              icon: "cloud"
            },
            {
              name: "Distribution Limit",
              category: "Regulations",
              icon: "card"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Service Models"
          title="Clear Structures for Institutional and Private Wealth"
          mutedTitle="and Private Wealth"
          description="Review decision-making authorities, reporting standards, and underlying costs across GWS allocation models, discretionary mandates, and dedicated investment vehicles."
          items={[
            {
              name: "Advisory Model",
              price: "Custom",
              period: "/ model",
              description: "Client retains final trade authority while accessing expert asset allocations.",
              features: [
                "Client retains final trade decision",
                "Quarterly portfolio rebalancing recommendations",
                "Comprehensive risk profile assessment",
                "100% reporting accuracy standard"
              ],
              button: {
                text: "Inquire via Contact",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-riding-fron-tablet-mock-up_23-2148317285.jpg",
              imageAlt: "Business woman riding fron tablet mock up"
            },
            {
              name: "Discretionary",
              price: "Custom",
              period: "/ mandate",
              description: "Delegated management following defined investment limits and institutional mandates.",
              features: [
                "Portfolio manager executes allocations",
                "Tailored concentration and barrier limits",
                "Regular loss and liquidity monitoring",
                "Full regulatory AMF compliance scope"
              ],
              button: {
                text: "Inquire via Contact",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/young-entrepreneurs-mature-investor-watching-presentation-discussing-project_74855-10462.jpg",
              imageAlt: "Young entrepreneurs and mature investor watching presentation and discussing project"
            },
            {
              name: "Dedicated Funds",
              price: "Custom",
              period: "/ fund",
              description: "Custom fund structures with restricted access share classes and tailored governance.",
              features: [
                "Dedicated fund creation and oversight",
                "Restricted access share class options",
                "Clear fee source transparency",
                "Consolidated reporting and auditing"
              ],
              button: {
                text: "Inquire via Contact",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/general-manager-ceo-sharing-insight-about-new-development-strategy_482257-88122.jpg",
              imageAlt: "General manager and CEO sharing insight about a new development strategy"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Common Questions"
          title="Clarifying Your Investment Risks"
          mutedTitle="Your Investment Risks"
          description="Understand loss, liquidity, concentration, barrier, issuer, and maturity risks across GWS allocation models."
          items={[
            {
              question: "Who decides the allocation?",
              answer: "The decision is handled through defined mandates and risk profiles."
            },
            {
              question: "Where are costs disclosed?",
              answer: "Costs are detailed in your periodic reports and contractual documentation."
            },
            {
              question: "How are liquidity and maturity risks managed?",
              answer: "Liquidity constraints and maturity horizons are defined within each mandate to match your cash needs and investment profile."
            },
            {
              question: "What is the concentration and issuer risk policy?",
              answer: "Portfolio guidelines set explicit limits on issuer exposure and concentration to safeguard assets against market shocks."
            },
            {
              question: "How are barrier and capital loss risks handled?",
              answer: "Structured products and funds feature predefined barrier thresholds and clear risk indicators detailed in client documentation."
            }
          ]}
          contactCard={{
            title: "Ask about a guide",
            description: "Speak with our Paris advisors to clarify allocation mandates and costs.",
            button: {
              text: "Ask our team",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/insurance-agents-using-digital-tablet-while-having-meeting-with-senior-clients-office_637285-1186.jpg",
            imageAlt: "Insurance agents using digital tablet while having a meeting with senior clients in the office"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Reach Out"
          title="Talk to our wealth team."
          mutedTitle="our wealth team."
          nameLabel="Full name"
          emailLabel="Email address"
          companyLabel="Institution"
          messageLabel="Enquiry message"
          submitText="Send enquiry"
          variant="status"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-focused-colleagues-watching-discussing-content-computer-monitor-holding-pen-mouse-talking-while-sitting-meeting-room-with-panoramic-window-business-communication-concept_74855-12034.jpg",
              imageAlt: "Two focused colleagues watching and discussing content on computer monitor, holding pen and mouse and talking while sitting in meeting room with panoramic window. Business communication concept",
              initials: "JR"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/diverse-businesspeople-analysing-financial-project-corporate-meeting-multiethnic-employees-group-listening-colleague-sharing-ideas-discussing-new-marketing-plan-comparing-data-from-tablet_482257-13516.jpg",
              imageAlt: "Diverse businesspeople analysing financial project during corporate meeting. Multiethnic employees group listening colleague sharing ideas discussing new marketing plan comparing data from tablet.",
              initials: "HT"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/marketing-team-gathering-information-sharing-meeting-study-updates_482257-91030.jpg",
              imageAlt: "Marketing team gathering in a information sharing meeting to study updates",
              initials: "AB"
            }
          ]}
          note="Replies within 24 hours"
          successText="Message sent, thank you"
          sendingText="Sending enquiry..."
          errorText="Not sent, please try again"
          placeholders={{
            name: "Your full name",
            company: "Your company or firm",
            message: "Subject: GWS partner enquiry. Ask about allocation guides or mandates."
          }}
        />
      </div>
    </>
  );
}
