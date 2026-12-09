import { Link } from "react-router";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-dim md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name} · Built with React, Three.js and Tailwind CSS.</p>
        <div className="flex flex-wrap gap-6">
          <a className="link-u hover:text-fog" href={`mailto:${profile.email}`}>Email</a>
          <a className="link-u hover:text-fog" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link-u hover:text-fog" href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          <Link className="link-u hover:text-fog" to="/#top">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
