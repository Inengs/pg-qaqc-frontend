import { Lockup } from '../../components/Logo';
import heroImage from '../../assets/hero.jpg';
import auditIcon from '../../assets/icons/audit.png';
import dashboardsIcon from '../../assets/icons/dashboards.png';
import findingsIcon from '../../assets/icons/findings.png';
import qaqcIcon from '../../assets/icons/qaqc.png';
import teamIcon from '../../assets/icons/team.png';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

const FEATURES: Feature[] = [
  {
    title: 'Internal Audit',
    description: 'Plan, execute, report and track findings & corrective actions.',
    icon: auditIcon,
  },
  {
    title: 'QA/QC',
    description: 'Manage inspections, quality checks and compliance records.',
    icon: qaqcIcon,
  },
  {
    title: 'Findings & NCRs',
    description: 'Capture, classify and monitor resolution progress.',
    icon: findingsIcon,
  },
  {
    title: 'Departmental Dashboards',
    description: 'Real-time insights and performance tracking.',
    icon: dashboardsIcon,
  },
  {
    title: 'Team Collaboration',
    description: 'Work seamlessly across departments and roles.',
    icon: teamIcon,
  },
];

const TAGLINE = ['Automated Operations', 'Higher Standards', 'Easier Tomorrow'];

export function HeroPanel() {
  return (
    <section
      aria-label="About the QA/QC Management System"
      className="relative isolate bg-brand-900 bg-cover bg-position-[right_40%] bg-no-repeat text-white max-[900px]:hidden"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Keeps copy legible over the photo without flattening the sunset. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(60,0,0,0.45)_0%,rgba(60,0,0,0)_60%),linear-gradient(0deg,rgba(70,0,0,0.7)_0%,rgba(70,0,0,0)_32%)]"
      />

      <div className="flex min-h-dvh flex-col justify-between gap-10 px-[clamp(28px,4.2vw,60px)] pt-[clamp(32px,6vh,72px)] pb-[clamp(24px,4vh,44px)]">
        <Lockup />

        <div className="max-w-136">
          <p className="mb-[clamp(16px,3vh,36px)] text-[0.85rem] font-medium tracking-[0.34em] uppercase">
            QA/QC Department
          </p>
          <h1 className="text-[clamp(2rem,3.3vw,3.2rem)] leading-[1.16] font-bold tracking-[-0.01em] [text-shadow:0_2px_12px_rgba(60,0,0,0.55)]">
            Integrated Quality
            <br />
            Assurance &amp; Control
            <br />
            <span className="text-accent">Management System</span>
          </h1>
          <p className="mt-[clamp(20px,4vh,44px)] max-w-120 text-[clamp(0.95rem,1.15vw,1.1rem)] leading-normal [text-shadow:0_1px_8px_rgba(60,0,0,0.6)]">
            An integrated platform for automating QA/QC process, streamlining audits, and
            managing findings and corrective actions and every other Departmental process
          </p>
        </div>

        <div className="grid gap-[clamp(28px,5vh,56px)]">
          <ul className="grid grid-cols-5 gap-4.5 max-[1180px]:grid-cols-3 max-[1180px]:gap-y-7">
            {FEATURES.map(({ title, description, icon }) => (
              <li key={title}>
                {/* Negative margin offsets the image's built-in glow so edges align with the text. */}
                <img className="mb-2 -ml-1.5 block h-auto w-[clamp(48px,4.4vw,62px)]" src={icon} alt="" />
                <h2 className="text-[clamp(0.85rem,1.05vw,1rem)] leading-tight font-bold">{title}</h2>
                <p className="mt-2 text-[clamp(0.7rem,0.82vw,0.8rem)] leading-[1.45] opacity-[0.88]">
                  {description}
                </p>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap justify-center gap-y-2.5 text-xs font-medium tracking-[0.14em] uppercase">
            {TAGLINE.map((text, i) => (
              <li key={text}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-5.5">
                    |
                  </span>
                )}
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}