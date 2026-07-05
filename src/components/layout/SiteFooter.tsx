import { Mail, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { companyProfile } from "@/data/companyProfile";
import { footerContent } from "@/data/contactContent";
import { routes } from "@/routes/paths";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="site-footer-inner">
        <div className="footer-brand">
          <Link aria-label="Allianze Media home" className="footer-logo" to={routes.home}>
            <span>AM</span>
            <strong>{companyProfile.name}</strong>
          </Link>
          <p>{footerContent.description}</p>
          <div className="footer-contact">
            <a href={`tel:${companyProfile.contact.phone}`}>
              <Phone aria-hidden className="size-4" />
              +971 56 408 1489
            </a>
            <a href={`mailto:${companyProfile.contact.email}`}>
              <Mail aria-hidden className="size-4" />
              {companyProfile.contact.email}
            </a>
          </div>
          <div className="footer-note">
            <Sparkles aria-hidden className="size-4" />
            <span>{footerContent.socialNote}</span>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="footer-columns">
          {footerContent.columns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((item) => (
                  <li key={`${column.title}-${item.label}`}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <Container className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {companyProfile.name}. All rights reserved.</p>
        <div>
          <Link to={routes.privacy}>Privacy Policy</Link>
          <Link to={routes.terms}>Terms</Link>
          <ThemeToggle />
        </div>
      </Container>
    </footer>
  );
}
