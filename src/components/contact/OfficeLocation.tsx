import { Image, MapPin, Navigation } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { officeLocation } from "@/data/contactContent";

export function OfficeLocation() {
  return (
    <section className="contact-section office-section" aria-labelledby="office-title">
      <Reveal className="office-layout">
        <div className="office-copy">
          <Badge>Location</Badge>
          <h2 id="office-title">{officeLocation.title}</h2>
          <p>{officeLocation.description}</p>
          <ul>
            {officeLocation.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Button className="directions-note" disabled type="button" variant="secondary">
            <Navigation aria-hidden className="size-4" />
            Directions require a verified address
          </Button>
        </div>

        <div className="office-visual-stack">
          <div className="office-image-panel">
            <Image aria-hidden className="size-8" />
            <strong>Dubai agency presence</strong>
            <span>
              Verified office photography can be added after the address and brand assets are approved.
            </span>
          </div>
          <div className="map-preview" aria-label="Dubai location preview awaiting verified address">
            <div className="map-grid" aria-hidden />
            <div className="map-pin">
              <MapPin aria-hidden className="size-8" />
              <strong>Dubai, UAE</strong>
              <span>Full address available after client verification</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
