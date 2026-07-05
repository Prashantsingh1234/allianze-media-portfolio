import { Container } from "@/components/layout/Container";
import { companyProfile } from "@/data/companyProfile";

export function ClientMarquee() {
  const marqueeItems = [...companyProfile.clients, ...companyProfile.clients];

  return (
    <section className="client-marquee-section" aria-label="Client and market proof">
      <Container>
        <p className="text-label text-muted">Trusted across growing businesses</p>
      </Container>
      <div className="marquee" data-paused-label="Client marquee pauses on hover">
        <div className="marquee-track">
          {marqueeItems.map((client, index) => (
            <span className="marquee-item" key={`${client}-${index}`}>
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
