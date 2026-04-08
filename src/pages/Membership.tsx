import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-membership.jpg";
import { Users, ShieldCheck, BarChart3, FileText, Building2, ArrowRight } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const benefits = [
  { icon: Users, title: "Policy Representation", text: "Your voice reaches CPCB, MoEFCC, and state pollution control boards through structured advocacy." },
  { icon: BarChart3, title: "Market Development", text: "Advocacy for increased recyclate usage by brands and manufacturers." },
  { icon: FileText, title: "Regulatory Intelligence", text: "Timely updates on EPR guidelines, waste management rules, and compliance requirements." },
  { icon: ShieldCheck, title: "Compliance Support", text: "Guidance on meeting regulatory standards, certifications, and operational requirements." },
  { icon: Building2, title: "Industry Networking", text: "Connect with peers, technology providers, and potential partners across India." },
];

const tiers = [
  { name: "Associate Member", price: "Details to follow", features: ["Industry updates", "Newsletter access", "Event invitations"] },
  { name: "Full Member", price: "Details to follow", features: ["All Associate benefits", "Voting rights", "Committee participation", "Policy submissions"] },
  { name: "Patron Member", price: "Details to follow", features: ["All Full Member benefits", "Board advisory access", "Brand visibility", "Priority representation"] },
];

export default function Membership() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        label="Membership"
        title="Become a Member"
        subtitle="Join India's most unified recycling network"
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader title="Why Join APRB" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className="flex gap-4 p-5 border border-border rounded-lg">
                <b.icon className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted">
        <div className="container">
          <SectionHeader
            label="Who Can Join"
            title="Eligibility"
            description="APRB membership is open to all entities involved in plastic recycling and waste processing in India."
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-10">
            {["Plastic recycling units (all polymer types)", "Waste aggregators and processors", "EPR-registered recyclers", "Technology and equipment providers", "Industry consultants and allied services"].map((item, i) => (
              <motion.div key={i} {...fadeUp} className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader label="Tiers" title="Membership Levels" />
          <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
            {tiers.map((t, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className={`p-8 rounded-lg border ${i === 1 ? "border-primary bg-accent/30" : "border-border"}`}>
                <h3 className="text-lg font-semibold text-foreground">{t.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{t.price}</p>
                <ul className="mt-6 space-y-3">
                  {t.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted">
        <div className="container max-w-xl">
          <SectionHeader
            label="Register"
            title="Express Your Interest"
            description="Fill in the form below and our team will reach out to you with membership details."
          />
          <motion.form {...fadeUp} className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              <input type="text" placeholder="Organisation" className="h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
            <input type="tel" placeholder="Phone Number" className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
            <select className="w-full h-11 rounded-md border border-border bg-background px-4 text-sm text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary">
              <option>Select Polymer Type</option>
              <option>PET</option>
              <option>HDPE</option>
              <option>PP</option>
              <option>LDPE</option>
              <option>PVC</option>
              <option>Multiple / Mixed</option>
            </select>
            <textarea placeholder="Tell us about your operations (optional)" rows={3} className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
            <button
              type="submit"
              className="w-full h-11 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Submit Interest
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}
