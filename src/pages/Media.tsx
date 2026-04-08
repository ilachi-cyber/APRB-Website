import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import PageBanner from "@/components/PageBanner";
import bannerImg from "@/assets/banner-media.jpg";
import { Newspaper, TrendingUp, Bell, Lightbulb } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const tabs = [
  { icon: Newspaper, label: "Articles" },
  { icon: TrendingUp, label: "Industry Updates" },
  { icon: Bell, label: "Announcements" },
  { icon: Lightbulb, label: "Thought Leadership" },
];

const posts = [
  { category: "Article", title: "The State of Plastic Recycling in India — 2025 Outlook", excerpt: "An overview of India's recycling capacity, challenges, and opportunities as the industry moves towards formalisation.", date: "Coming Soon" },
  { category: "Industry Update", title: "EPR Implementation: What Recyclers Need to Know", excerpt: "Breaking down the latest EPR targets and what they mean for registered and unregistered recyclers across India.", date: "Coming Soon" },
  { category: "Announcement", title: "APRB Founding Conference — Save the Date", excerpt: "The inaugural APRB conference will bring together recyclers, regulators, and industry stakeholders.", date: "Coming Soon" },
  { category: "Thought Leadership", title: "Building a Circular Economy: The Recycler's Perspective", excerpt: "Why recyclers must be at the centre of India's circular economy strategy, not at the margins.", date: "Coming Soon" },
  { category: "Article", title: "Quality Standards for Recyclate — Why They Matter", excerpt: "How consistent quality standards can unlock new markets and improve recycler margins.", date: "Coming Soon" },
  { category: "Industry Update", title: "State-Level Policy Variations — A Comparative Analysis", excerpt: "Understanding how different states implement plastic waste management rules and what it means for recyclers.", date: "Coming Soon" },
];

export default function Media() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        label="Media"
        title="Insights and Updates"
        subtitle="Industry knowledge and announcements"
      />

      <section className="py-4 border-b border-border sticky top-16 bg-background z-40">
        <div className="container flex gap-6 overflow-x-auto">
          {tabs.map((t, i) => (
            <button key={i} className={`flex items-center gap-2 text-sm font-medium whitespace-nowrap py-3 border-b-2 transition-colors ${i === 0 ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((p, i) => (
              <motion.article key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className="group cursor-pointer">
                <div className="aspect-[16/9] bg-accent rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-xs text-accent-foreground/50 uppercase tracking-wider">Image Placeholder</span>
                </div>
                <span className="text-xs font-medium text-secondary uppercase tracking-wider">{p.category}</span>
                <h3 className="mt-1 font-semibold text-foreground group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                <span className="mt-3 block text-xs text-muted-foreground">{p.date}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
