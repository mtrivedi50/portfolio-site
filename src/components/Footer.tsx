import { GITHUB_PROFILE_URL } from "@/components/Header";

export function Footer() {
  return (
    <footer>
      <div>
        <span className="footer-name">Mihir Trivedi</span>
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  );
}
