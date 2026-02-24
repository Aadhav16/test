import { ScrollReveal } from "./ScrollReveal";
import { Link } from "react-router";
import { Users, MessageSquare, Clock, Moon } from "lucide-react";

const highlights = [
  {
    icon: Users,
    title: "Employee-Centric",
    desc: "Designed with employees in mind, making it easy to track their cab.",
  },
  {
    icon: MessageSquare,
    title: "No More Blue Ticks",
    desc: "Replace ineffective Cliq channels with real-time tracking.",
  },
  {
    icon: Clock,
    title: "Smart Decisions",
    desc: "Decide whether to wait or switch transport in seconds.",
  },
  {
    icon: Moon,
    title: "Night Service",
    desc: "Reliable late-night shuttle booking for hassle-free commutes.",
  },
];

export function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />

      {/* Hero */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span
              className="text-[#f59e0c] tracking-widest mb-3 block"
              style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
            >
              Our Story
            </span>
            <h1
              className="text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, lineHeight: 1.2 }}
            >
              About <span className="text-[#8b5cf6]">MotorVaazhi</span>
            </h1>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-6">
                <p
                  className="text-[#c4b5d8] tracking-wide"
                  style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.9 }}
                >
                  MotorVaazhi was designed with employees in mind, making it easy to track their cab 
                  and avoid the confusion and anxiety that often come with urgent situations.
                </p>
                <p
                  className="text-[#9b8bb8] tracking-wide"
                  style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.9 }}
                >
                  When employees have scheduled meetings and travel to the office by cab, they often 
                  struggle to decide whether to wait a few more minutes for their cab or switch to the 
                  next available shared auto, or even book a Rapido.
                </p>
                <p
                  className="text-[#9b8bb8] tracking-wide"
                  style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.9 }}
                >
                  Until this app, employees relied on multiple Cliq channels, constantly asking where 
                  the cab was. Most of these messages were left on blue tick with no response, making 
                  the channels ineffective and defeating their purpose.
                </p>
                <p
                  className="text-[#9b8bb8] tracking-wide"
                  style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.9 }}
                >
                  Additionally, the app includes a night service booking feature, offering employees 
                  a more reliable and hassle-free cab experience while significantly reducing wait times.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#6d29d9]/20 to-[#4c1aa8]/10 rounded-2xl blur-xl" />
                <div className="relative rounded-2xl overflow-hidden border border-[#6d29d9]/20 shadow-[0_0_40px_rgba(109,41,217,0.2)]">
                  <img
                    src="figma:asset/5155999e0c9df69436ff56a20d9417fb7c6df6a0.png"
                    alt="Team Collaboration"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1f] via-transparent to-transparent opacity-50" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2
              className="text-white mb-12 tracking-tight text-center"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600 }}
            >
              What Makes Us <span className="text-[#8b5cf6]">Different</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="group p-6 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/60 hover:bg-[#6d29d9]/10 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_25px_rgba(109,41,217,0.15)] hover:-translate-y-1 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6d29d9]/30 to-[#4c1aa8]/20 flex items-center justify-center mb-4 group-hover:shadow-[0_0_15px_rgba(109,41,217,0.3)] transition-shadow duration-300">
                    <item.icon className="w-5 h-5 text-[#8b5cf6]" />
                  </div>
                  <h3
                    className="text-white mb-2 tracking-wide"
                    style={{ fontSize: "15px", fontWeight: 500 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#7b6b98] tracking-wide"
                    style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.7 }}
                  >
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2
              className="text-white mb-4 tracking-tight text-center"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600 }}
            >
              Connect <span className="text-[#8b5cf6]">With Us</span>
            </h2>
            <p
              className="text-[#9b8bb8] text-center mb-12 tracking-wide max-w-2xl mx-auto"
              style={{ fontSize: "14px", fontWeight: 300, lineHeight: 1.8 }}
            >
              Follow us on social media to stay updated with the latest features, route updates, and commute tips
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <ScrollReveal delay={0.1}>
              <Link
                to="/social/x"
                className="group p-8 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/60 hover:bg-[#6d29d9]/10 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(109,41,217,0.2)] hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#1DA1F2]/20 to-[#1DA1F2]/10 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(29,161,242,0.3)] transition-all duration-300">
                  <svg
                    className="w-8 h-8 text-[#1DA1F2]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <h3
                  className="text-white mb-2 tracking-wide"
                  style={{ fontSize: "18px", fontWeight: 600 }}
                >
                  X (Twitter)
                </h3>
                <p
                  className="text-[#7b6b98] tracking-wide"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.7 }}
                >
                  Follow us for real-time updates and announcements
                </p>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Link
                to="/social/instagram"
                className="group p-8 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/60 hover:bg-[#6d29d9]/10 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(109,41,217,0.2)] hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#E4405F]/20 to-[#833AB4]/20 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(228,64,95,0.3)] transition-all duration-300">
                  <svg
                    className="w-8 h-8 text-[#E4405F]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <h3
                  className="text-white mb-2 tracking-wide"
                  style={{ fontSize: "18px", fontWeight: 600 }}
                >
                  Instagram
                </h3>
                <p
                  className="text-[#7b6b98] tracking-wide"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.7 }}
                >
                  Visual stories from our community
                </p>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Link
                to="/social/linkedin"
                className="group p-8 rounded-xl border border-[#6d29d9]/15 bg-[#120824]/60 hover:bg-[#6d29d9]/10 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(109,41,217,0.2)] hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#0077B5]/20 to-[#0077B5]/10 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,119,181,0.3)] transition-all duration-300">
                  <svg
                    className="w-8 h-8 text-[#0077B5]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <h3
                  className="text-white mb-2 tracking-wide"
                  style={{ fontSize: "18px", fontWeight: 600 }}
                >
                  LinkedIn
                </h3>
                <p
                  className="text-[#7b6b98] tracking-wide"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.7 }}
                >
                  Professional updates and insights
                </p>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
