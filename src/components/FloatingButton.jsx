import { Link } from 'react-router-dom';
import '../styles/floatingButton.css';

export default function FloatingButton() {
  return (
    <Link to="/contact" className="floating-contact-btn">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 8v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8"></path>
        <polyline points="2 8 12 15 22 8"></polyline>
      </svg>
      <span>Contact</span>
    </Link>
  );
}
