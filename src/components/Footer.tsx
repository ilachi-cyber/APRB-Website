import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-3">APRB</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Association of Plastic Recyclers of Bharat. A unified voice for India's recycling industry.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-60">Navigate</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/" className="hover:opacity-100 transition-opacity">Home</Link></li>
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About</Link></li>
              <li><Link to="/membership" className="hover:opacity-100 transition-opacity">Membership</Link></li>
              <li><Link to="/policy-hub" className="hover:opacity-100 transition-opacity">Policy & EPR</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-60">Resources</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/media" className="hover:opacity-100 transition-opacity">Media & Insights</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-60">Newsletter</h4>
            <p className="text-sm opacity-70 mb-3">Stay updated on policy and industry developments.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 h-9 rounded-md border border-border/20 bg-primary-foreground/10 px-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="h-9 rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 text-center text-xs opacity-50">
          © {new Date().getFullYear()} Association of Plastic Recyclers of Bharat. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
