import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-about.jpg";
import { Target, Eye, Users } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const leaders = [
  { name: "To Be Announced", role: "President", initials: "TB" },
  { name: "To Be Announced", role: "Vice President", initials: "TB" },
  { name: "To Be Announced", role: "Secretary General", initials: "TB" },
  { name: "To Be Announced", role: "Treasurer", initials: "TB" },
];

export default function About() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        label="About Us"
        title="About APRB"
        subtitle="Building a unified voice for India's recycling ecosystem"
      />

      <section className="py-20 md:py-28">
        <div className="container max-w-3xl">
          <motion.div {...fadeUp} className="prose prose-neutral max-w-none">
            <h2 className="text-2xl font-bold text-foreground font-serif">Why APRB Was Formed</h2>
            <p className="text-muted-foreground leading-relaxed mt-4">
              India's plastic recycling industry has grown rapidly, yet it remains largely unorganised in terms of policy representation. While recyclers contribute significantly to the circular economy — processing over 3.5 million tonnes of plastic waste annually — their collective voice has been absent from the regulatory table.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              APRB was formed to address this gap. It provides a structured platform where recyclers of all scales and polymer types can come together, share challenges, and engage with government bodies as one industry.
            </p>

            <h2 className="text-2xl font-bold text-foreground font-serif mt-12">The Industry Gap</h2>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Unlike other sectors, plastic recycling in India lacks a central body that speaks for its interests. Policies around EPR, waste management rules, and recycling standards are often framed without adequate industry input. Individual recyclers have limited bandwidth and access to influence these processes. APRB exists to bridge this gap.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted">
        <div className="container">
          <SectionHeader title="Vision & Mission" />
          <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            <motion.div {...fadeUp} className="bg-background p-8 rounded-lg border border-border">
              <Eye className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground">Vision</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                To make India's plastic recycling industry a recognised, structured, and influential pillar of the circular economy.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="bg-background p-8 rounded-lg border border-border">
              <Target className="h-8 w-8 text-secondary mb-4" />
              <h3 className="text-lg font-semibold text-foreground">Mission</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                To unify India's recyclers under one national body that advocates for fair policy, promotes recyclate usage, and drives structured industry growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader
            label="Governance"
            title="Leadership"
            description="APRB is guided by experienced industry professionals committed to advancing the recycling sector."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
            {leaders.map((l, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-accent-foreground" />
                </div>
                <div className="font-medium text-foreground text-sm">{l.name}</div>
                <div className="text-xs text-muted-foreground">{l.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
