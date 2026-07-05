import { useState } from "react";

import { TeamMemberModal } from "@/components/trust/TeamMemberModal";
import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { TrustTeamMember } from "@/data/trustContent";
import { trustTeam } from "@/data/trustContent";

export function MeetTheTeam() {
  const [selectedMember, setSelectedMember] = useState<TrustTeamMember | null>(null);

  return (
    <section className="trust-page-section meet-team-section" aria-labelledby="meet-team-title">
      <div className="trust-page-container">
        <SectionHeader
          eyebrow="Meet the team"
          title="Nine creators across"
          highlight="growth disciplines."
          description="Every name and role comes from the company profile. Profile modals include architecture for details that can be added later without changing the layout."
          titleId="meet-team-title"
        />
        <div className="team-grid">
          {trustTeam.map((member, index) => (
            <Reveal delay={index * 0.025} direction="scale" key={member.id}>
              <HoverCard className="team-card">
                <button type="button" onClick={() => setSelectedMember(member)}>
                  <span className="team-avatar">
                    <member.icon aria-hidden className="size-8" />
                  </span>
                  <span className="team-name">{member.name}</span>
                  <span className="team-role">{member.role}</span>
                  <span className="team-department">{member.department}</span>
                </button>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
      <TeamMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </section>
  );
}
