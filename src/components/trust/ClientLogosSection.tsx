import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { trustClients } from "@/data/trustContent";

export function ClientLogosSection() {
  const marqueeItems = [...trustClients, ...trustClients];

  return (
    <section className="trust-page-section client-logos-section" aria-labelledby="client-logos-title">
      <div className="trust-page-container">
        <SectionHeader
          eyebrow="Clients"
          title="Client names and categories,"
          highlight="not invented logos."
          description="The source profile provides client names and categories, so this section uses elegant badges until approved logo assets are supplied."
          titleId="client-logos-title"
        />
      </div>
      <Reveal>
        <div className="trust-client-marquee" aria-label="Client badge marquee">
          <div className="trust-client-track">
            {marqueeItems.map((client, index) => (
              <div className="trust-client-badge" key={`${client.id}-${index}`}>
                <strong>{client.name}</strong>
                <span>{client.category}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
