import { motion } from "framer-motion";

interface PageBannerProps {
  image: string;
  title: string;
  subtitle: string;
  label?: string;
  children?: React.ReactNode;
}

export default function PageBanner({ image, title, subtitle, label, children }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden min-h-[340px] md:min-h-[420px] flex items-center">
      <img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={768}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/40" />
      <div className="relative container py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          {label && (
            <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-widest text-secondary">
              {label}
            </span>
          )}
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight font-serif">
            {title}
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-lg">
            {subtitle}
          </p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
