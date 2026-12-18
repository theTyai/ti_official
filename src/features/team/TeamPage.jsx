// src/features/team/TeamPage.jsx – #/team. Think India MANIT Bhopal – Our Leadership & Team.
// Presents verified MANIT institutional leadership (Director & 6 Deans), the Faculty
// Coordinator spotlight, and the Think India core team (./CoreTeam) using frosted
// glassmorphism cards styled in saffron, white, green, and Ashoka navy.
import { motion } from 'framer-motion';
import {
  ArrowRight, Award, Building2, Compass, ExternalLink, GraduationCap,
  Landmark, Mail, ShieldCheck, Sparkles, Users,
} from 'lucide-react';
import { PageHero, Mandala, Toran, Reveal, SectionHeader, Stagger, StaggerItem, EASE_OUT, fadeUp, getAssetUrl, useApp } from '../../shared';
import {
  FACULTY_COORDINATOR,
  INSTITUTE_DEANS,
  INSTITUTE_DIRECTOR,
  STUDENT_TEAM,
  CORE_TEAM_SESSION,
} from './team';
import CoreTeam from './CoreTeam';

function ExtBadge({ href, label }) {
  if (!href) return null;
  return (
    <a className="tp-ext" href={href} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

export default function TeamPage() {
  const { navigate } = useApp();
  const directorImg = getAssetUrl(INSTITUTE_DIRECTOR.imagePath);
  const coordImg = getAssetUrl(FACULTY_COORDINATOR.imagePath);

  return (
    <div className="page-wrap tp">
      <div className="section-inner">
        <PageHero
          index="०७"
          eyebrow="MANIT Bhopal · Leadership & Team"
          crumb="Leadership & Team"
          title={<>Our Leadership <em>&amp; Team</em></>}
          shloka={<>॥ नेतृत्वं राष्ट्रसेवायै ॥ <small>Leadership dedicated to the service of the nation</small></>}
          shlokaLabel="Sanskrit: Netritvam Rashtrasevayai"
          desc="Guided by the institutional leadership of Maulana Azad National Institute of Technology, Bhopal, our faculty mentorship, and a dedicated student collective."
          aside={(
            <div className="tp-hero-ledger" aria-label="Institutional overview">
              <span className="tp-tri" aria-hidden="true" />
              <span className="tp-ledger-kicker">Verified Roster · MANIT</span>
              <dl>
                <div><dt>Institute Leadership</dt><dd>1 Director · 6 Deans</dd></div>
                <div><dt>Faculty Mentorship</dt><dd>Dept. of ECE</dd></div>
                <div><dt>Student Collective</dt><dd>Pan-Campus Chapter</dd></div>
              </dl>
            </div>
          )}
        />

        {/* ── 1. Institute Leadership ── */}
        <section className="tp-sec" id="institute-leadership" aria-labelledby="tp-lead-h">
          <SectionHeader
            index="क"
            eyebrow="01 · Institute Leadership"
            title={<span id="tp-lead-h">Guiding Pillars of <em>MANIT Bhopal</em></span>}
            shloka={<>॥ आचार्यात् पादमादत्ते ॥ <small>Wisdom flows from visionary mentorship</small></>}
            shlokaLabel="Sanskrit: Acharyat Padamadatte"
            desc="Administrative leadership of Maulana Azad National Institute of Technology (MANIT), Bhopal — nurturing academic excellence, research, and student welfare."
          />

          {/* Director Featured Glass Card */}
          <motion.article
            className="tp-glass tp-glass--navy tp-director"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <span className="tp-tri" aria-hidden="true" />
            <Mandala className="tp-card-mandala" />

            <div className="tp-director-media">
              <div className="tp-director-frame">
                {directorImg && (
                  <img
                    src={directorImg}
                    alt={`${INSTITUTE_DIRECTOR.name}, ${INSTITUTE_DIRECTOR.designation}`}
                    width="440"
                    height="504"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
            </div>

            <div className="tp-director-body">
              <span className="tp-pill tp-pill--saffron">
                <Landmark size={13} aria-hidden="true" />
                {INSTITUTE_DIRECTOR.badge}
              </span>
              <h3 className="tp-director-name">{INSTITUTE_DIRECTOR.name}</h3>
              <p className="tp-director-role">{INSTITUTE_DIRECTOR.designation}</p>
              <p className="tp-director-qual">{INSTITUTE_DIRECTOR.qualifications}</p>
              <p className="tp-director-bio">{INSTITUTE_DIRECTOR.summary}</p>
              <div className="tp-card-foot">
                <ExtBadge href={INSTITUTE_DIRECTOR.profileUrl} label="Official MANIT Profile" />
              </div>
            </div>
          </motion.article>

          {/* Deans Glassmorphism Grid */}
          <div className="tp-subhead">
            <Building2 size={16} aria-hidden="true" />
            <h3>Deans of the Institute</h3>
          </div>

          <Stagger className="tp-deans" stagger={0.07}>
            {INSTITUTE_DEANS.map((dean) => {
              const photo = getAssetUrl(dean.imagePath);
              return (
                <StaggerItem key={dean.id} as="article" className="tp-glass tp-dean">
                  <span className="tp-tri" aria-hidden="true" />
                  <div className="tp-dean-head">
                    <div className="tp-dean-portrait">
                      {photo && (
                        <img
                          src={photo}
                          alt={`${dean.name}, ${dean.designation}`}
                          width="140"
                          height="164"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </div>
                    <span className="tp-code-badge">{dean.shortCode}</span>
                  </div>

                  <div className="tp-dean-body">
                    <span className="tp-dean-rank">{dean.rank}</span>
                    <h4>{dean.name}</h4>
                    <p className="tp-dean-role">{dean.designation}</p>
                  </div>

                  <div className="tp-dean-foot">
                    {dean.email && (
                      <a className="tp-mail" href={`mailto:${dean.email}`}>
                        <Mail size={13} aria-hidden="true" />
                        <span>{dean.email}</span>
                      </a>
                    )}
                    <ExtBadge href={dean.profileUrl} label="Profile" />
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        <div className="tp-divider"><Toran className="divider-toran" count={25} width={1200} /></div>

        {/* ── 2. Faculty Coordinator ── */}
        <section className="tp-sec" id="faculty-coordinator" aria-labelledby="tp-fac-h">
          <SectionHeader
            index="ख"
            eyebrow="02 · Faculty Coordinator"
            title={<span id="tp-fac-h">Chapter Mentorship &amp; <em>Guidance</em></span>}
            shloka={<>॥ गुरुर्ब्रह्मा गुरुर्विष्णुः ॥ <small>Steadfast mentorship shaping student character</small></>}
            shlokaLabel="Sanskrit: Gurur Brahma Gurur Vishnu"
          />

          <motion.article
            className="tp-glass tp-faculty"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <span className="tp-tri" aria-hidden="true" />
            <Mandala className="tp-faculty-mandala" />

            <div className="tp-faculty-media">
              <div className="tp-faculty-ring">
                <div className="tp-faculty-photo">
                  {coordImg && (
                    <img
                      src={coordImg}
                      alt={`${FACULTY_COORDINATOR.name}, ${FACULTY_COORDINATOR.designation}`}
                      width="320"
                      height="325"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              </div>
              <span className="tp-verified-tag">
                <ShieldCheck size={14} aria-hidden="true" />
                Verified on manit.ac.in
              </span>
            </div>

            <div className="tp-faculty-body">
              <div className="tp-pill-row">
                <span className="tp-pill tp-pill--navy">
                  <Award size={13} aria-hidden="true" />
                  {FACULTY_COORDINATOR.designation}
                </span>
                <span className="tp-pill tp-pill--green">
                  <GraduationCap size={13} aria-hidden="true" />
                  Department of ECE
                </span>
              </div>

              <h3>{FACULTY_COORDINATOR.name}</h3>
              <p className="tp-faculty-sub">{FACULTY_COORDINATOR.academicRole}</p>
              <p className="tp-faculty-inst">{FACULTY_COORDINATOR.institution}</p>
              <p className="tp-faculty-desc">{FACULTY_COORDINATOR.summary}</p>

              <ul className="tp-faculty-highlights">
                {FACULTY_COORDINATOR.highlights.map((item) => (
                  <li key={item}>
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="tp-cocoord">
                <strong>Chapter Co-coordinator:</strong> {FACULTY_COORDINATOR.coCoordinator}
              </p>

              <div className="tp-faculty-actions">
                <a className="tp-btn tp-btn--navy" href={`mailto:${FACULTY_COORDINATOR.email}`}>
                  <Mail size={16} aria-hidden="true" />
                  <span>{FACULTY_COORDINATOR.email}</span>
                </a>
                <ExtBadge href={FACULTY_COORDINATOR.profileUrl} label="ECE Faculty Profile" />
                <ExtBadge href={FACULTY_COORDINATOR.clubUrl} label="MANIT Think India Page" />
              </div>
            </div>
          </motion.article>
        </section>

        <div className="tp-divider"><Toran className="divider-toran" count={25} width={1200} /></div>

        {/* ── 3. Think India Student Team ── */}
        <section className="tp-sec" id="student-team" aria-labelledby="tp-team-h">
          <SectionHeader
            index="ग"
            eyebrow="03 · Think India Student Team"
            title={<span id="tp-team-h">The Student <em>Collective</em></span>}
            shloka={<>॥ संघे शक्तिः कलौ युगे ॥ <small>Strength lies in unity and collective purpose</small></>}
            shlokaLabel="Sanskrit: Sanghe Shaktih Kalau Yuge"
            desc="Students across departments at MANIT Bhopal working together to turn ideas into national action."
          />

          {/* Core team for the current session */}
          <div className="tp-subhead">
            <Users size={16} aria-hidden="true" />
            <h3>Core Team · Session {CORE_TEAM_SESSION}</h3>
          </div>
          <CoreTeam />

          {/* Student Members Introduction + Wings */}
          <div className="tp-student-grid">
            <Reveal className="tp-glass tp-student-copy">
              <span className="tp-pill tp-pill--navy">
                <Users size={13} aria-hidden="true" />
                Student Members
              </span>
              <h3>{STUDENT_TEAM.lead}</h3>
              {STUDENT_TEAM.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}

              <div className="tp-student-cta">
                <button type="button" className="btn btn-primary" onClick={() => navigate('sampark')}>
                  Join the Student Team <ArrowRight size={17} aria-hidden="true" />
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate('events')}>
                  See Chapter Initiatives
                </button>
              </div>
            </Reveal>

            <Stagger className="tp-wings" stagger={0.08}>
              {STUDENT_TEAM.wings.map((wing, idx) => (
                <StaggerItem key={wing.name} variants={fadeUp} className="tp-glass tp-wing">
                  <span className="tp-wing-idx" aria-hidden="true">0{idx + 1}</span>
                  <div className="tp-wing-icon" aria-hidden="true">
                    <Compass size={18} />
                  </div>
                  <h4>{wing.name}</h4>
                  <p>{wing.desc}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      </div>
    </div>
  );
}
