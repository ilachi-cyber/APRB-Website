import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Megaphone, BarChart3, FileText, ArrowRight, Recycle, Scale, Globe } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-home.jpg";
import mapImg from "@/assets/india-network-map.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

export default function Home() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        title="One Industry. One Voice."
        subtitle="For plastic recyclers across India — building collective strength for policy, recognition, and growth."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/membership"
            className="inline-flex h-12 items-center rounded-md bg-secondary px-6 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 transition-colors"
          >
            Join the Movement
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link
            to="/about"
            className="inline-flex h-12 items-center rounded-md border border-white/30 px-6 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            Learn More
          </Link>
        </div>
      </PageBanner>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            { value: "3.5M+", label: "Tonnes recycled annually" },
            { value: "30,000+", label: "Recycling units in India" },
            { value: "4M+", label: "Livelihoods supported" },
            { value: "₹50,000 Cr", label: "Industry value" },
          ].map((s, i) => (
            <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="py-8 px-6 text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary font-serif">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Come Together */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader
            label="The Challenge"
            title="Why Come Together"
            description="India's plastic recyclers are the backbone of the circular economy — yet most voices remain unheard. Individually, influence is limited. Together, policy influence becomes possible."
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Recycle, title: "Backbone of Circular Economy", text: "Recyclers process millions of tonnes annually, yet lack formal recognition in policy frameworks." },
              { icon: Megaphone, title: "Unheard Voices", text: "Without collective representation, individual recyclers struggle to influence regulations that directly affect them." },
              { icon: Users, title: "Strength in Unity", text: "A unified industry body can engage with government, shape EPR policy, and drive systemic change." },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="p-6 rounded-lg bg-accent/50 border border-border">
                <item.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What APRB Does */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container">
          <SectionHeader
            label="Our Role"
            title="What APRB Does"
            description="We bridge the gap between India's recycling industry and its regulators."
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: ShieldCheck, title: "Government Representation", text: "Represents recyclers in policy discussions with CPCB, MoEFCC, and state bodies." },
              { icon: Scale, title: "Policy Alignment", text: "Aligns regulatory frameworks with ground realities of recycling operations." },
              { icon: Globe, title: "National Platform", text: "Builds a unified platform connecting recyclers across all states and polymer types." },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="bg-background p-8 rounded-lg border border-border">
                <item.icon className="h-8 w-8 text-secondary mb-4" />
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Benefits */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader label="For Members" title="Member Benefits" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Users, title: "Collective Representation", text: "Your concerns reach policymakers through a credible industry body." },
              { icon: BarChart3, title: "Recyclate Promotion", text: "Driving demand for recycled content through industry advocacy." },
              { icon: FileText, title: "Regulatory Updates", text: "Timely information on EPR, compliance requirements, and notifications." },
              { icon: ShieldCheck, title: "Compliance Support", text: "Guidance on navigating regulatory requirements and certifications." },
              { icon: Globe, title: "Industry Network", text: "Connect with recyclers, waste processors, and brand partners nationwide." },
              { icon: Megaphone, title: "Industry Events", text: "Access to conferences, workshops, and stakeholder meetings." },
            ].map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className="flex gap-4 p-5 rounded-lg border border-border hover:border-primary/30 transition-colors">
                <item.icon className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Network Map */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                align="left"
                label="Our Reach"
                title="A Pan-India Network"
                description="APRB connects plastic recyclers from every corner of India — from large-scale processors to small recycling units — into one unified network."
              />
              <div className="space-y-4 mt-6">
                {["PET, HDPE, PP, LDPE, PVC recyclers", "Waste processors and aggregators", "EPR-registered entities", "Brand partners and PROs"].map((item, i) => (
                  <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div {...fadeUp}>
              <img src={mapImg} alt="APRB recycler network across India" loading="lazy" className="rounded-lg" width={800} height={900} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 md:py-28">
        <div className="container text-center max-w-3xl mx-auto">
          <SectionHeader
            label="Our Vision"
            title="Strengthening India's Recycling Ecosystem"
            description="We envision a future where India's plastic recycling industry is structured, recognised, and central to the nation's circular economy. APRB is the foundation for that transformation."
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-serif">
              Join APRB Today
            </h2>
            <p className="mt-4 text-primary-foreground/70 max-w-lg mx-auto">
              Be part of the movement that gives India's recyclers a seat at the table. Register your interest now.
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link
                to="/membership"
                className="inline-flex h-12 items-center rounded-md bg-secondary px-8 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 transition-colors"
              >
                Register Interest
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center rounded-md border border-primary-foreground/30 px-8 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
