import { FiArrowUpRight } from "react-icons/fi";
import profile from "../data/profile.json";

const { email, linkedin, github, leetcode } = profile.links;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="footer-mail" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="footer-row">
          <ul>
            {[["LinkedIn", linkedin], ["GitHub", github], ["LeetCode", leetcode]].map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer">
                  {name} <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
