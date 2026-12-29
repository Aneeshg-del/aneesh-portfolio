import { SectionHeading } from './fx';

type ProjectLink = { label: string; href: string };
type OpenSourceProject = {
  name: string;
  status: string;
  description: string;
  evidence: string;
  links: ProjectLink[];
};

const github = 'https://github.com/Aneeshg-del';

const projects: OpenSourceProject[] = [
  {
    name: 'JoinMask',
    status: 'Released · v0.1.0',
    description: 'Mask related CSV files inside the browser while preserving confirmed join relationships. No file uploads required.',
    evidence: 'Separate integrity and masking-review checks; 34 automated tests at release. Pseudonymization is not anonymity.',
    links: [
      { label: 'Source', href: github + '/joinmask' },
      { label: 'Live demo', href: 'https://joinmask.pages.dev/' },
      { label: 'Case study', href: '/joinmask-case-study.html' },
    ],
  },
  {
    name: 'Agent Handoff Kit',
    status: 'Released · v0.1.0',
    description: 'A dependency-free Python CLI for bounded Git snapshots, non-destructive handoff templates, and structural validation.',
    evidence: 'Designed for reproducible agent-to-agent handoffs, without including diff bodies or untracked file contents.',
    links: [{ label: 'Source', href: github + '/agent-handoff-kit' }],
  },
  {
    name: 'macOS Toolkit',
    status: 'Released · v0.2.0',
    description: 'Read-only macOS diagnostics, privacy-filtered reports, and cleanup previews for informed maintenance decisions.',
    evidence: 'Fixture-based tests cover privacy, cleanup boundaries, and network behavior. No automatic deletion.',
    links: [{ label: 'Source', href: github + '/macos-toolkit' }],
  },
  {
    name: 'Local AI Manager',
    status: 'Released · v0.1.1',
    description: 'Inspect local Ollama availability, model inventory, running models, and hardware readiness from a Python CLI.',
    evidence: 'Loopback-only requests, bounded responses, and shareable reports. Runner information is reported, not inferred.',
    links: [
      { label: 'Source', href: github + '/local-ai-manager' },
      { label: 'Release', href: github + '/local-ai-manager/releases/tag/v0.1.1' },
    ],
  },
  {
    name: 'FRIDAY macOS',
    status: 'Source beta · v0.5.0-beta',
    description: 'A native macOS voice assistant exploring local-first workflows, accessible controls, and optional AI providers.',
    evidence: 'Source-only prerelease; native build and XCTest coverage, with manual VoiceOver walkthroughs. No signed or notarized binary.',
    links: [
      { label: 'Source', href: github + '/friday-macos' },
      { label: 'Release', href: github + '/friday-macos/releases/tag/v0.5.0-beta' },
    ],
  },
];

const contributions = [
  { name: 'Ollama', description: 'Document the runner field in the running-models API response.', href: 'https://github.com/ollama/ollama/pull/21022', pr: '#21022' },
  { name: 'Ollama JavaScript SDK', description: 'Add the optional runner field to ModelResponse, with regression coverage.', href: 'https://github.com/ollama/ollama-js/pull/370', pr: '#370' },
];

const linkStyle = 'rounded-md text-sm font-semibold text-crimson-2 underline decoration-white/20 underline-offset-4 transition hover:decoration-crimson-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson-2';

export default function OpenSource() {
  return (
    <div>
      <SectionHeading
        kicker="Independent projects"
        title="OPEN SOURCE"
        aside={<a href={github} target="_blank" rel="noreferrer" className={linkStyle}>View GitHub profile ↗</a>}
      />
      <div className="gutter">
        <p className="mb-8 max-w-3xl text-[15px] leading-relaxed text-mist">
          Outside my professional work, I build privacy-conscious tools and explore AI-assisted software delivery.
          These projects bring together product definition, scope management, implementation with AI coding tools,
          testing, and deliberate release decisions. They are independent personal projects, not employer products.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
              <p className="mb-3 text-xs font-semibold text-mist">{project.status}</p>
              <h3 className="font-display text-3xl tracking-wide text-bone">{project.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone">{project.description}</p>
              <p className="mb-5 mt-3 text-sm leading-relaxed text-mist">{project.evidence}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-4">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={project.name + ' — ' + link.label} className={linkStyle}>{link.label} ↗</a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <h3 className="font-display text-3xl tracking-wide text-bone">Upstream contributions</h3>
          <p className="mb-4 mt-2 text-sm leading-relaxed text-mist">Submitted for maintainer review. Follow the linked pull requests for their current status.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {contributions.map((item) => (
              <article key={item.href} className="rounded-xl border border-white/10 p-5">
                <h4 className="font-semibold text-bone">{item.name}</h4>
                <p className="mb-3 mt-2 text-sm leading-relaxed text-mist">{item.description}</p>
                <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.name + ' pull request ' + item.pr} className={linkStyle}>Pull request {item.pr} ↗</a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
