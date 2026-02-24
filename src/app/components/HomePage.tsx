import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, MapPin, Clock, Shield, Zap } from "lucide-react";
import { NeonButton } from "./NeonButton";
import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImg from "figma:asset/ea86d1a13df4042d74d8f6f068d5cc87190a11e4.png";
import whyChooseUsImg from "figma:asset/2ae14b5bd22cde576a23250c3a07b188b2fd7508.png";

const features = [
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    desc: "Know exactly where your cab is, no more guessing or waiting blindly.",
  },
  {
    icon: Clock,
    title: "Save Time",
    desc: "Instantly decide whether to wait or switch — no more endless Cliq messages.",
  },
  {
    icon: Shield,
    title: "Night Service",
    desc: "Reliable late-night shuttle booking for a hassle-free commute home.",
  },
  {
    icon: Zap,
    title: "Smart Routes",
    desc: "Discover the best cab stops and routes optimized for your commute.",
  },
];

export function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
          style={{
            background: "radial-gradient(circle, #f59e0c 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-[90vh] flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full border border-[#6d29d9]/40 bg-[#6d29d9]/10 text-[#8b5cf6] mb-8 tracking-widest"
              style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}
            >
              Built for Zoho Employees
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <img src={logoImg} alt="MotorVaazhi Logo" className="w-14 h-14 md:w-16 md:h-16 object-contain" />
            <span
              className="text-white tracking-wide"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontWeight: 600 }}
            >
              Motor<span className="bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa] bg-clip-text text-transparent">Vazhi</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-[#ffffff] mb-4 tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 600, lineHeight: 1.1 }}
          >
            Commute Made{" "}
            <span className="bg-gradient-to-r from-[#8b5cf6] to-[#6d29d9] bg-clip-text text-transparent">
              Simple
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#9b8bb8] mb-10 tracking-wider"
            style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", fontWeight: 300 }}
          >
            Right Vaazhi-le Sellalam
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/commute">
              <NeonButton variant="primary">
                <span className="flex items-center gap-2">
                  Explore Commute
                  <ArrowRight className="w-4 h-4" />
                </span>
              </NeonButton>
            </Link>
            <Link to="/commute#track">
              <NeonButton variant="secondary" className="hover:!bg-[#f59e0c]/15 hover:!border-[#f59e0c]/50 hover:!text-[#f59e0c] hover:!shadow-[0_0_20px_rgba(245,158,12,0.3)]">Track Now</NeonButton>
            </Link>
          </motion.div>

          {/* Floating glow orb */}
          <motion.div
            animate={{
              y: [0, -15, 0],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[2px] bg-gradient-to-r from-transparent via-[#6d29d9] to-transparent blur-sm"
          />
        </div>
      </section>

      {/* Why MotorVaazhi Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <span
                  className="text-[#f59e0c] tracking-widest mb-3 block"
                  style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
                >
                  Why Choose Us
                </span>
                <h2
                  className="text-white mb-6 tracking-tight"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 600, lineHeight: 1.2 }}
                >
                  Why Motor<span className="text-[#8b5cf6]">Vaazhi</span>?
                </h2>
                <p
                  className="text-[#9b8bb8] mb-8 tracking-wide max-w-lg"
                  style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.8 }}
                >
                  No more blue-ticked messages on Cliq. No more anxiety before meetings. 
                  MotorVaazhi gives you real-time cab tracking, smart route suggestions, 
                  and night shuttle booking — all in one sleek experience.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((f, i) => (
                    <div
                      key={f.title}
                      className="group p-4 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/60 hover:bg-[#6d29d9]/10 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(109,41,217,0.15)]"
                    >
                      <f.icon className="w-5 h-5 text-[#8b5cf6] mb-2 group-hover:text-[#f59e0c] transition-colors duration-300" />
                      <h4
                        className="text-white mb-1 tracking-wide"
                        style={{ fontSize: "14px", fontWeight: 500 }}
                      >
                        {f.title}
                      </h4>
                      <p
                        className="text-[#7b6b98] tracking-wide"
                        style={{ fontSize: "12px", fontWeight: 300, lineHeight: 1.6 }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#6d29d9]/20 to-[#4c1aa8]/10 rounded-2xl blur-xl" />
                <div className="relative rounded-2xl overflow-hidden border border-[#6d29d9]/20 shadow-[0_0_40px_rgba(109,41,217,0.2)]">
                  <ImageWithFallback
                    src={whyChooseUsImg}
                    alt="MotorVaazhi Shuttle"
                    className="w-full h-auto object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1f] via-transparent to-transparent opacity-60" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "3000+", label: "Daily Riders" },
                { value: "15", label: "Active Routes" },
                { value: "98%", label: "On-Time Rate" },
                { value: "24/7", label: "Night Service" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/40 hover:border-[#6d29d9]/30 transition-all duration-300"
                >
                  <div
                    className="bg-gradient-to-r from-[#8b5cf6] to-[#f59e0c] bg-clip-text text-transparent mb-1"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600 }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-[#7b6b98] tracking-wider"
                    style={{ fontSize: "12px", fontWeight: 300, textTransform: "uppercase" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}