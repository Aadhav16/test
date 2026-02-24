import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  name: string;
  icon: string;
  items: FAQItem[];
}

const faqData: FAQCategory[] = [
  {
    name: "General",
    icon: "🌐",
    items: [
      {
        question: "What is MotorVaazhi?",
        answer:
          "MotorVaazhi is a commute management application built for Zoho employees. It provides real-time cab tracking, route discovery, and night shuttle booking — all in one sleek platform.",
      },
      {
        question: "Who can use MotorVaazhi?",
        answer:
          "MotorVaazhi is exclusively available for Zoho employees who use the company cab service for their daily commute.",
      },
      {
        question: "Is MotorVaazhi free to use?",
        answer:
          "Yes, MotorVaazhi is completely free for all Zoho employees. It's a company-provided tool to improve the commute experience.",
      },
      {
        question: "What platforms is MotorVaazhi available on?",
        answer:
          "MotorVaazhi is available as a web application accessible from any browser. A mobile app is planned for future release.",
      },
    ],
  },
  {
    name: "Booking and Usage",
    icon: "📱",
    items: [
      {
        question: "How do I book a night shuttle?",
        answer:
          "Navigate to the Commute page, scroll to the Book section, click 'Book Night Shuttle,' fill in your Employee ID, drop location, and preferred time, then submit.",
      },
      {
        question: "Can I cancel a booking?",
        answer:
          "Yes, you can cancel a night shuttle booking up to 30 minutes before the scheduled pickup time through the app.",
      },
      {
        question: "What are the night shuttle timings?",
        answer:
          "Night shuttle service operates from 8:00 PM to 2:00 AM. Bookings can be made up to 2 hours in advance.",
      },
      {
        question: "How do I find the nearest cab stop?",
        answer:
          "Use the Discover feature on the Commute page. Enter your destination and the app will show you the closest Zoho cab stop along with estimated arrival times.",
      },
    ],
  },
  {
    name: "Cab and Tracking",
    icon: "🚗",
    items: [
      {
        question: "How accurate is the real-time tracking?",
        answer:
          "Our tracking system updates every 30 seconds with GPS data, providing accuracy within 50 meters of the cab's actual location.",
      },
      {
        question: "What routes are currently available?",
        answer:
          "We currently support 15 routes: Urappakkam Main, Airport, West Tambaram, East Tambaram, Shriram Shankari, Mannivakkam & Mudichur, Krisp IT Park, Potheri, and Gudduvanchery.",
      },
      {
        question: "What does the green status indicator mean?",
        answer:
          "A pulsing green dot indicates that the cab on that route is currently active and en route. You can track its live location by clicking the Track button.",
      },
      {
        question: "What should I do if my cab is delayed?",
        answer:
          "If the tracking shows a significant delay, you can use the app to see the estimated arrival time and decide whether to wait or switch to an alternative transport option.",
      },
    ],
  },
  {
    name: "Safety and Data",
    icon: "🔒",
    items: [
      {
        question: "Is my location data stored?",
        answer:
          "We only use your location data during active tracking sessions. No personal location history is stored permanently on our servers.",
      },
      {
        question: "How is my Employee ID protected?",
        answer:
          "Employee IDs are encrypted and only used for authentication and booking purposes. We follow Zoho's internal data protection standards.",
      },
      {
        question: "Can others see my booking details?",
        answer:
          "No, your booking details are private and only visible to you and the transport management team.",
      },
      {
        question: "Who do I contact for support?",
        answer:
          "For any issues or feedback, reach out to the MotorVaazhi support team through the internal Zoho Cliq channel or email the transport desk.",
      },
    ],
  },
];

function FAQAccordionItem({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-lg transition-all duration-300 ${
        open
          ? "border-[#6d29d9]/40 bg-[#6d29d9]/5 shadow-[0_0_15px_rgba(109,41,217,0.1)]"
          : "border-[#6d29d9]/10 bg-transparent hover:border-[#6d29d9]/20"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
      >
        <span
          className={`tracking-wide transition-colors duration-300 ${open ? "text-[#8b5cf6]" : "text-[#c4b5d8]"}`}
          style={{ fontSize: "14px", fontWeight: 400 }}
        >
          {item.question}
        </span>
        <ChevronDown
          className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180 text-[#8b5cf6]" : "text-[#5a4a75]"
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4">
              <p
                className="text-[#9b8bb8] tracking-wide"
                style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
              >
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQCategorySection({ category }: { category: FAQCategory }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
        open
          ? "border-[#6d29d9]/30 bg-[#120824]/80 shadow-[0_0_25px_rgba(109,41,217,0.1)]"
          : "border-[#6d29d9]/15 bg-[#120824]/40 hover:border-[#6d29d9]/25"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: "20px" }}>{category.icon}</span>
          <span
            className={`tracking-wide transition-colors duration-300 ${
              open ? "text-white" : "text-[#c4b5d8]"
            }`}
            style={{ fontSize: "16px", fontWeight: 500 }}
          >
            {category.name}
          </span>
          <span
            className="text-[#5a4a75] tracking-wide"
            style={{ fontSize: "12px", fontWeight: 300 }}
          >
            ({category.items.length} questions)
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-300 ${
            open ? "rotate-180 text-[#8b5cf6]" : "text-[#5a4a75]"
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 space-y-3">
              {category.items.map((item) => (
                <FAQAccordionItem key={item.question} item={item} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full opacity-12 blur-[100px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />

      <section className="relative z-10 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6d29d9]/30 bg-[#6d29d9]/10 mb-6">
                <HelpCircle className="w-4 h-4 text-[#8b5cf6]" />
                <span className="text-[#8b5cf6] tracking-widest" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                  Help Center
                </span>
              </div>
              <h1
                className="text-white mb-3 tracking-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, lineHeight: 1.2 }}
              >
                Frequently Asked <span className="text-[#8b5cf6]">Questions</span>
              </h1>
              <p
                className="text-[#9b8bb8] tracking-wide max-w-md mx-auto"
                style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.7 }}
              >
                Find answers to common questions about MotorVaazhi and how it can help your commute.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {faqData.map((category, i) => (
              <ScrollReveal key={category.name} delay={i * 0.1}>
                <FAQCategorySection category={category} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
