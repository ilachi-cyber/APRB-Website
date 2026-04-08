import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-policy.jpg";
import { FileText, BookOpen, Bell, Download } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const updates = [
  { date: "Coming Soon", title: "EPR Guidelines 2025 — Key Changes for Recyclers", type: "EPR", icon: FileText },
  { date: "Coming Soon", title: "CPCB Notification on Plastic Waste Management", type: "Regulatory", icon: Bell },
  { date: "Coming Soon", title: "State-Level Implementation of PWM Rules", type: "Policy", icon: BookOpen },
  { date: "Coming Soon", title: "Recyclate Quality Standards — Draft Framework", type: "Standards", icon: FileText },
  { date: "Coming Soon", title: "EPR Target Revisions — Stakeholder Consultation", type: "EPR", icon: Bell },
  { date: "Coming Soon", title: "Annual Compliance Checklist for Registered Recyclers", type: "Resource", icon: Download },
];

const categories = [
  { icon: FileText, title: "EPR Guidelines", text: "Extended Producer Responsibility frameworks, targets, and compliance requirements." },
  { icon: Bell, title: "Government Notifications", text: "Official notifications from CPCB, MoEFCC, and state pollution control boards." },
  { icon: BookOpen, title: "Knowledge Resources", text: "Research papers, industry reports, and best practice guides for recyclers." },
  { icon: Download, title: "Downloads", text: "Templates, compliance checklists, and reference documents." },
];

export default function PolicyHub() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        label="Resource Centre"
        title="Policy and EPR"
        subtitle="Stay updated with regulations and compliance"
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader title="Resource Categories" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {categories.map((c, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="p-6 rounded-lg border border-border hover:border-primary/30 transition-colors cursor-pointer">
                <c.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted">
        <div className="container">
          <SectionHeader
            label="Latest"
            title="Regulatory Updates"
            description="The latest policy developments and notifications relevant to the recycling industry."
          />
          <div className="mt-12 max-w-3xl mx-auto space-y-4">
            {updates.map((u, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className="flex items-start gap-4 p-5 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors cursor-pointer">
                <u.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-medium text-foreground text-sm">{u.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground">{u.date}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">{u.type}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
