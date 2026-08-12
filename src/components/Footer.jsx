import { site } from '../data'

export default function Footer() {
  return (
    <footer>
      <p>
        <span className="neon">&lt; keep_coding /&gt;</span>
      </p>
      <p className="footer-sub">
        © {new Date().getFullYear()} {site.author} · Built with Vite + React
      </p>
    </footer>
  )
}