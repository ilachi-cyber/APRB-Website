import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-contact.jpg";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

export default function Contact() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        label="Get in Touch"
        title="Get in Touch"
        subtitle="Join the movement or reach out to APRB"
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
            <motion.form {...fadeUp} className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-xl font-semibold text-foreground font-serif mb-6">Send a Message</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
                <input type="text" placeholder="Organisation" className="h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              <input type="tel" placeholder="Phone Number" className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              <select className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary">
                <option>Subject</option>
                <option>Membership Inquiry</option>
                <option>Policy / EPR Query</option>
                <option>Partnership</option>
                <option>Media / Press</option>
                <option>Other</option>
              </select>
              <textarea placeholder="Your Message" rows={4} className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              <button
                type="submit"
                className="w-full h-11 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </motion.form>

            <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
              <h3 className="text-xl font-semibold text-foreground font-serif mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex gap-3">
                  <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">info@aprb.org.in</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <p className="text-sm text-muted-foreground">To be announced</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground">New Delhi, India<br />Full address to be announced</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 bg-accent rounded-lg text-center">
                <div className="w-32 h-32 bg-background border border-border rounded-lg mx-auto flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">QR Code</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">Scan to visit our website</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary">
        <div className="container text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-serif">
              Join the Movement
            </h2>
            <p className="mt-4 text-primary-foreground/70 max-w-lg mx-auto">
              Be part of building a stronger, more unified recycling industry in India.
            </p>
            <Link
              to="/membership"
              className="mt-8 inline-flex h-12 items-center rounded-md bg-secondary px-8 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 transition-colors"
            >
              Register Interest
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
