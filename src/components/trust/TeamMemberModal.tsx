import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCallback, useRef } from "react";

import { Button } from "@/components/ui/Button";
import { IconWrapper } from "@/components/ui/IconWrapper";
import type { TrustTeamMember } from "@/data/trustContent";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type TeamMemberModalProps = {
  member: TrustTeamMember | null;
  onClose: () => void;
};

export function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const handleClose = useCallback(() => onClose(), [onClose]);

  useBodyScrollLock(Boolean(member));
  useFocusTrap(modalRef, Boolean(member), handleClose);

  return (
    <AnimatePresence>
      {member ? (
        <motion.div
          className="team-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            aria-labelledby="team-modal-title"
            aria-modal="true"
            className="team-modal"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            ref={modalRef}
            role="dialog"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="team-modal-header">
              <div className="team-modal-avatar" aria-hidden>
                <member.icon className="size-8" />
              </div>
              <Button aria-label="Close team profile" onClick={onClose} size="icon" type="button" variant="ghost">
                <X aria-hidden className="size-5" />
              </Button>
            </div>
            <p className="text-label text-accent">{member.department}</p>
            <h2 id="team-modal-title">{member.name}</h2>
            <p className="team-modal-role">{member.role}</p>
            <div className="team-modal-grid">
              <ProfileBlock title="Experience" items={[member.experience]} />
              <ProfileBlock title="Projects" items={[member.projects]} />
              <ProfileBlock title="Skills" items={member.skills} />
              <ProfileBlock
                title="Social links"
                items={
                  member.socialLinks.length > 0
                    ? member.socialLinks.map((link) => link.label)
                    : ["Social links can be added after client verification."]
                }
              />
            </div>
            <IconWrapper>
              <member.icon aria-hidden className="size-5" />
            </IconWrapper>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ProfileBlock({ items, title }: { title: string; items: string[] }) {
  return (
    <section className="team-profile-block">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
