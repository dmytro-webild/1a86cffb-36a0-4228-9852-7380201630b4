import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Generali Wealth Solutions"
          navItems={[
            {
              name: "Investment Management",
              href: "#services"
            },
            {
              name: "Cost & Risk Controls",
              href: "#metrics"
            },
            {
              name: "Wealth Guides",
              href: "#integrations"
            },
            {
              name: "Mandates & Models",
              href: "#pricing"
            },
            {
              name: "Risk FAQs",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Ask About a Guide",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Partner Enquiry",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Generali Wealth Solutions"
          description="Expert wealth management solutions in Paris. Professional guidance on allocation models, individual mandates, and structured investments."
          subscribe={{
            placeholder: "Enter your professional email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About GWS",
                  href: "#hero"
                },
                {
                  text: "Investment Services",
                  href: "#services"
                },
                {
                  text: "Client Guides",
                  href: "#integrations"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Solutions",
              links: [
                {
                  text: "Allocation Models",
                  href: "#services"
                },
                {
                  text: "Individual Mandates",
                  href: "#services"
                },
                {
                  text: "Structured Products",
                  href: "#metrics"
                },
                {
                  text: "Dedicated Funds",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Wealth Objectives",
                  href: "#integrations"
                },
                {
                  text: "Risk & Liquidity Controls",
                  href: "#faq"
                },
                {
                  text: "Portfolio Integration",
                  href: "#metrics"
                },
                {
                  text: "Wealth Transfer",
                  href: "#integrations"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "AMF Regulatory Record",
                  href: "https://geco.amf-france.org/societe-de-gestion-agree-francaise/28736"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Investment Disclaimer",
                  href: "#"
                },
                {
                  text: "Legal Information",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "AMF Register",
              href: "https://geco.amf-france.org/societe-de-gestion-agree-francaise/28736"
            },
            {
              text: "Generali Patrimoine",
              href: "https://generali-patrimoine.fr/generali-wealth-solutions/"
            },
            {
              text: "LinkedIn",
              href: "#"
            }
          ]}
          copyright="© 2026 Generali Wealth Solutions. 89 Rue Taitbout, 75009 Paris. All rights reserved."
          phone="+33 1 58 38 63 70"
          email="support@generali-wealth-solution.com"
          successText="Thank you for subscribing to GWS updates."
          sendingText="Sending enquiry..."
          errorText="Unable to send. Please email support@generali-wealth-solution.com."
        />
      </footer>
    </div>
  );
}
