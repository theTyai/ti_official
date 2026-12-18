// src/features/team/CoreTeam.jsx – the current session's core team: a portrait card per person
// with their position. Instagram and LinkedIn links slide up over the photo on hover or focus
// (always shown on touch screens). Data: CORE_TEAM in ./team.js.
import { InstagramIcon, LinkedInIcon, Stagger, StaggerItem, fadeUp, getAssetUrl } from '../../shared';
import { CORE_TEAM, CORE_TEAM_LEADS } from './team';

const initials = (name) => name.replace(/^[A-Z]\.\s*/, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('');

function MemberCard({ member, lead }) {
  const photo = getAssetUrl(member.photo);
  const links = [
    member.instagram && { href: `https://www.instagram.com/${member.instagram}/`, label: `${member.name} on Instagram`, Icon: InstagramIcon },
    member.linkedin && { href: member.linkedin, label: `${member.name} on LinkedIn`, Icon: LinkedInIcon },
  ].filter(Boolean);

  return (
    <StaggerItem as="article" variants={fadeUp} className={`ct-card${lead ? ' ct-card--lead' : ''}`}>
      <div className="ct-photo">
        {photo ? (
          <img src={photo} alt={`Portrait of ${member.name}`} loading="lazy" decoding="async" />
        ) : (
          <span className="ct-initials" aria-hidden="true">{initials(member.name)}</span>
        )}
        {links.length > 0 && (
          <div className="ct-links">
            {links.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="ct-link">
                <Icon size={17} />
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="ct-body">
        <h4 className="ct-name">{member.name}</h4>
        <p className="ct-role">{member.role}</p>
      </div>
    </StaggerItem>
  );
}

export default function CoreTeam() {
  const leads = CORE_TEAM.slice(0, CORE_TEAM_LEADS);
  const rest = CORE_TEAM.slice(CORE_TEAM_LEADS);
  return (
    <div className="ct">
      <Stagger className="ct-grid ct-grid--leads" stagger={0.08}>
        {leads.map((m) => <MemberCard key={m.name} member={m} lead />)}
      </Stagger>
      <Stagger className="ct-grid" stagger={0.03}>
        {rest.map((m) => <MemberCard key={m.name} member={m} />)}
      </Stagger>
    </div>
  );
}
