export const GITHUB_PROFILE_URL = "https://github.com/mtrivedi50";

export function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#" aria-label="Mihir Trivedi, home">
          <span className="monogram" aria-hidden="true">
            mt<span>.</span>
          </span>
          <span className="brand-name">Mihir Trivedi</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#ai-ml">AI / ML</a>
          <a href="#open-source">Open source</a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
