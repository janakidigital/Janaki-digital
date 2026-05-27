import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col reveal">
          <h4>Janaki Digital Solutions</h4>
          <p>Developed By: Ram Kishor Yadav</p>
          <p>
            <strong>Phone:</strong> +977 9700227418
          </p>
          <p>
            <strong>Email:</strong> janakidigitalsolutions@gmail.com
          </p>
        </div>

        <div className="footer-col reveal">
          <h4>Architecture</h4>
          <Link to="/">Home</Link>
          <Link to="/about">Company Profile</Link>
          <Link to="/services">Practice Areas</Link>
          <Link to="/contact">Contact Hub</Link>
        </div>

        <div className="footer-col reveal">
          <h4>Compliance</h4>
          <a href="#terms">Terms & Conditions</a>
          <a href="#privacy">Privacy Policy</a>
        </div>
      </div>

      <div className="footer-bottom reveal">
        <p>
          &copy; {currentYear} Janaki Digital Solutions Pvt. Ltd. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
