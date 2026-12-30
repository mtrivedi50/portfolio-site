import { GITHUB_PROFILE_URL } from "@/components/Header";

export function Hero() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-kicker">
        <span className="kicker-line" /> Machine Learning Engineer · Meta
      </div>
      <h1 id="intro-title">
        Hi, I'm <span>Mihir Trivedi.</span>
      </h1>
      <p className="intro-lead">
        I build machine learning systems and developer tools, with a focus on
        solving complex problems across the stack.
      </p>
      <p className="intro-detail">
        I'm currently at Meta, where I develop ML algorithms to model ad supply
        for emerging surfaces. Outside of work, I enjoy running, lifting,
        tinkering with open-source dev tools, and playing pickleball.
      </p>
      <div className="intro-actions">
        <a className="primary-link" href="#ai-ml">
          Explore my projects
        </a>
        <a
          className="secondary-link"
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub profile
        </a>
      </div>
    </section>
  );
}
