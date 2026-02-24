import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, Upload, Image as ImageIcon, Trash2 } from "lucide-react";
import { NeonButton } from "./NeonButton";
import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Blog {
  id: string;
  title: string;
  preview: string;
  image: string;
  content?: string;
}

const defaultBlogs: Blog[] = [
  {
    id: "1",
    title: "How MotorVaazhi Saves 30 Minutes Daily",
    preview: "Discover how real-time cab tracking eliminates the guesswork from your morning commute and helps you make smarter decisions.",
    image: "https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYmxvZyUyMGNvZGluZyUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNTIxMDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "Every morning, thousands of Zoho employees start their day with the same question: \"Where's my cab?\" Before MotorVaazhi, answering that question meant scrolling through Cliq channels, sending messages that went unanswered, and standing at stops hoping for the best.\n\nWith MotorVaazhi's real-time tracking, you can see exactly where your cab is — no guessing, no waiting blindly. The average employee saves approximately 30 minutes daily by making informed decisions about their commute.\n\nHere's how it works: Open the app, select your route, and instantly see the cab's current location and estimated arrival time. If the cab is 15 minutes away but you have a meeting in 10, you know to grab a Rapido instead. If it's just 3 minutes out, you can relax and wait.\n\nThe data speaks for itself — since launching MotorVaazhi, we've seen a 40% reduction in late arrivals and a significant improvement in employee satisfaction scores related to commuting.\n\nBut saving time is just the beginning. MotorVaazhi also reduces stress, eliminates the anxiety of not knowing, and gives employees back their peace of mind. Because when you know exactly when your ride is coming, everything else falls into place.",
  },
  {
    id: "2",
    title: "Night Shuttle: A Game Changer",
    preview: "Late nights at work? The night shuttle service ensures you always have a safe, reliable ride home.",
    image: "https://images.unsplash.com/photo-1644873471672-b4838231358f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbmlnaHQlMjB0cmFuc3BvcnRhdGlvbiUyMG5lb258ZW58MXx8fHwxNzcxNTIxMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "Working late at Zoho is sometimes unavoidable — product launches, critical bug fixes, important deadlines. But getting home safely after dark shouldn't be a challenge.\n\nThat's why we built the Night Shuttle feature. Available from 8 PM to 2 AM, the night shuttle service ensures every employee has a safe, reliable ride home, no matter how late they work.\n\nBooking is simple: open MotorVaazhi, tap 'Book Night Shuttle,' enter your employee ID, drop location, and preferred time. Within seconds, your ride is confirmed.\n\nThe night shuttle covers multiple drop points across the city, with routes optimized for efficiency and safety. Drivers are vetted, vehicles are tracked in real-time, and the transport management team monitors every trip.\n\nSince launching the night shuttle feature, we've seen a 60% increase in employees willing to work late when needed, knowing they have a guaranteed safe ride home. It's not just about transportation — it's about peace of mind.",
  },
  {
    id: "3",
    title: "From Cliq Chaos to One-Tap Tracking",
    preview: "Remember the days of messaging cab groups on Cliq? Here's how we replaced blue-ticked messages with live tracking.",
    image: "https://images.unsplash.com/photo-1739382121077-7a20fed13566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjBkaWdpdGFsJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0fGVufDF8fHx8MTc3MTUyMTA3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "If you've been at Zoho for more than a few months, you know the drill. You're running late, your cab isn't at the stop, and your only option is to message the cab group on Cliq.\n\n\"Where is the Urappakkam cab?\"\n\"Has Route 3 left yet?\"\n\"Anyone know if the West Tambaram cab is coming?\"\n\nMost of these messages? Blue-ticked. No response. The channels became so cluttered with unanswered queries that they lost their purpose entirely.\n\nMotorVaazhi was born from this frustration. We realized that what employees needed wasn't a better messaging system — they needed real information, delivered instantly, without depending on anyone else to respond.\n\nNow, instead of typing a message and hoping for the best, you open MotorVaazhi and see your cab's live location on a map. One tap. No waiting for replies. No blue ticks.\n\nThe transformation has been remarkable. Cliq cab channels that used to have hundreds of messages per day now see near-zero traffic — because employees simply don't need them anymore. The information they need is at their fingertips.",
  },
  {
    id: "4",
    title: "Smart Routes: Finding Your Nearest Stop",
    preview: "Learn how the Discover feature helps you find the closest Zoho cab stop and plan your commute efficiently.",
    image: "https://images.unsplash.com/photo-1621421770492-272ae6d7882a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHUFMlMjBtYXAlMjBuYXZpZ2F0aW9uJTIwcm91dGUlMjBkYXJrfGVufDF8fHx8MTc3MTUyMTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "New to Zoho? Just moved to a new area? The Discover feature in MotorVaazhi is your best friend for figuring out the optimal commute route.\n\nSimply enter your location or destination, and MotorVaazhi will show you the closest cab stop, estimated arrival times, and the best route options. It's like having a personal commute advisor in your pocket.\n\nBut Discover goes beyond just finding stops. It also helps you explore nearby amenities — restaurants, entertainment venues, shopping centers, and railway stations close to your route. Planning to grab dinner after work? Discover shows you food options near your cab stops.\n\nThe feature uses intelligent route matching to suggest the most efficient path based on real-time traffic data and historical patterns. So you're not just finding the nearest stop — you're finding the smartest route.\n\nWe're constantly updating the Discover database with new stops, routes, and recommendations to make your commute experience even better.",
  },
  {
    id: "5",
    title: "Employee Safety During Night Commutes",
    preview: "Safety first. How the night shuttle booking feature makes late-night commuting stress-free for all employees.",
    image: "https://images.unsplash.com/photo-1559636934-0a2119a6af60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHV0dGxlJTIwYnVzJTIwbmlnaHQlMjBjaXR5JTIwdHJhbnNwb3J0fGVufDF8fHx8MTc3MTUyMTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "Employee safety isn't just a priority at Zoho — it's a core value. And when it comes to late-night commutes, we take it especially seriously.\n\nThe night shuttle booking feature in MotorVaazhi was designed with safety as the number one consideration. Every shuttle is equipped with GPS tracking, drivers undergo thorough background checks, and the transport management team monitors every trip in real-time.\n\nBut safety goes beyond just the ride itself. MotorVaazhi ensures that employees don't have to stand alone at bus stops late at night or rely on unfamiliar ride-sharing services. The shuttle picks up from designated points within the campus, and drops off at well-lit, secure locations.\n\nWe've also implemented a check-in system — when you board the shuttle, the app confirms your presence, and when you're dropped off, it logs your safe arrival. If something seems off, the system automatically alerts the transport team.\n\nSince implementing these safety features, we've achieved a perfect safety record for night commutes, and employee confidence in late-night transportation has increased by over 80%.",
  },
  {
    id: "6",
    title: "The Future of Corporate Commuting",
    preview: "A look at how technology is reshaping the way employees commute and what's next for MotorVaazhi.",
    image: "https://images.unsplash.com/photo-1623679799651-ad774745c6fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3dvcmtpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcxNTIxMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "The way we commute to work is changing rapidly. What was once a simple matter of catching a bus or driving a car has evolved into a complex ecosystem of options, technologies, and preferences.\n\nAt MotorVaazhi, we're at the forefront of this transformation. Our platform represents what corporate commuting should look like — intelligent, responsive, and employee-centric.\n\nSo what's next? We're working on several exciting features:\n\n• AI-powered route optimization that learns from traffic patterns and adjusts routes in real-time\n• Carpooling integration for employees who live along the same routes\n• Carbon footprint tracking to help employees and the company measure environmental impact\n• Mobile app for iOS and Android with push notifications and offline access\n• Integration with Zoho's existing calendar system for automatic commute planning\n\nBut perhaps the most exciting development is our predictive commute feature. Using machine learning, MotorVaazhi will soon be able to predict your commute needs based on your schedule, weather conditions, and historical patterns — and proactively suggest the best transportation option before you even ask.\n\nThe future of corporate commuting isn't just about getting from point A to point B. It's about making the journey as smooth, efficient, and stress-free as the work itself.",
  },
];

export function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>(defaultBlogs);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [newBlog, setNewBlog] = useState({ title: "", content: "", preview: "" });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImagePreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = () => {
    if (!newBlog.title.trim()) return;
    const blog: Blog = {
      id: Date.now().toString(),
      title: newBlog.title,
      preview: newBlog.preview || newBlog.content.substring(0, 120) + "...",
      image: imagePreview || defaultBlogs[0].image,
      content: newBlog.content,
    };
    setBlogs([blog, ...blogs]);
    setNewBlog({ title: "", content: "", preview: "" });
    setImagePreview(null);
    setModalOpen(false);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-20 left-1/3 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />

      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
              <div>
                <span
                  className="text-[#f59e0c] tracking-widest mb-3 block"
                  style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
                >
                  Latest Updates
                </span>
                <h1
                  className="text-white tracking-tight"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, lineHeight: 1.2 }}
                >
                  Our <span className="text-[#8b5cf6]">Blog</span>
                </h1>
              </div>
            </div>
          </ScrollReveal>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, i) => (
              <ScrollReveal key={blog.id} delay={i * 0.08}>
                <div
                  onClick={() => setSelectedBlog(blog)}
                  className="group rounded-xl overflow-hidden border border-[#6d29d9]/15 bg-[#120824]/60 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(109,41,217,0.15)] hover:-translate-y-1 cursor-pointer h-full flex flex-col relative"
                >
                  {/* Delete button */}
                  <button
                    onClick={(e) => handleDelete(blog.id, e)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-[#0f0a1f]/80 border border-[#6d29d9]/20 flex items-center justify-center text-[#7b6b98] hover:text-[#ef4444] hover:border-[#ef4444]/40 hover:bg-[#ef4444]/10 transition-all duration-300 opacity-0 group-hover:opacity-100 cursor-pointer backdrop-blur-sm"
                    title="Delete blog"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120824] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3
                      className="text-white mb-2 tracking-wide group-hover:text-[#8b5cf6] transition-colors duration-300"
                      style={{ fontSize: "16px", fontWeight: 500, lineHeight: 1.4 }}
                    >
                      {blog.title}
                    </h3>
                    <p
                      className="text-[#7b6b98] tracking-wide flex-1"
                      style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.7 }}
                    >
                      {blog.preview}
                    </p>
                    <span
                      className="text-[#8b5cf6] mt-3 inline-block tracking-wider group-hover:text-[#f59e0c] transition-colors duration-300"
                      style={{ fontSize: "12px", fontWeight: 500 }}
                    >
                      Read More →
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Add Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setModalOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#f59e0c] to-[#d97706] flex items-center justify-center shadow-[0_0_30px_rgba(245,158,12,0.5)] hover:shadow-[0_0_45px_rgba(245,158,12,0.7)] transition-shadow duration-300 cursor-pointer"
      >
        <Plus className="w-6 h-6 text-[#0f0a1f]" />
      </motion.button>

      {/* Blog View Popup */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedBlog(null)}
          >
            {/* Close button floating outside top right */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.15 }}
              onClick={() => setSelectedBlog(null)}
              className="fixed top-4 right-4 md:top-6 md:right-6 z-[60] w-10 h-10 rounded-full bg-[#1e1235]/90 border border-[#6d29d9]/30 flex items-center justify-center text-[#9b8bb8] hover:text-white hover:border-[#8b5cf6]/50 hover:shadow-[0_0_20px_rgba(109,41,217,0.3)] transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Scrollable blog content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 md:inset-4 lg:inset-8 xl:inset-x-[10%] xl:inset-y-6 overflow-y-auto rounded-none md:rounded-2xl border-0 md:border border-[#6d29d9]/25 bg-[#0f0a1f] shadow-[0_0_80px_rgba(109,41,217,0.2)]"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#6d29d9 #120824" }}
            >
              {/* Hero image */}
              <div className="relative w-full h-[40vh] md:h-[50vh]">
                <ImageWithFallback
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1f] via-[#0f0a1f]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
                  <span
                    className="text-[#f59e0c] tracking-widest mb-3 block"
                    style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
                  >
                    Blog Post
                  </span>
                  <h1
                    className="text-white tracking-tight max-w-3xl"
                    style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontWeight: 600, lineHeight: 1.2 }}
                  >
                    {selectedBlog.title}
                  </h1>
                </div>
              </div>

              {/* Blog content */}
              <div className="px-6 md:px-10 lg:px-16 py-8 md:py-12 max-w-4xl">
                <p
                  className="text-[#c4b5d8] mb-8 tracking-wide"
                  style={{ fontSize: "16px", fontWeight: 400, lineHeight: 1.8, fontStyle: "italic" }}
                >
                  {selectedBlog.preview}
                </p>
                <div className="w-16 h-[2px] bg-gradient-to-r from-[#6d29d9] to-[#f59e0c] mb-8" />
                {(selectedBlog.content || selectedBlog.preview).split("\n\n").map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[#9b8bb8] mb-6 tracking-wide"
                    style={{ fontSize: "15px", fontWeight: 300, lineHeight: 2 }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Blog Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#6d29d9]/30 bg-[#120824]/95 backdrop-blur-xl shadow-[0_0_60px_rgba(109,41,217,0.3)] p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white tracking-wide" style={{ fontSize: "20px", fontWeight: 600 }}>
                  Add New <span className="text-[#8b5cf6]">Blog</span>
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-[#7b6b98] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                    Blog Title
                  </label>
                  <input
                    type="text"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    placeholder="Enter blog title..."
                    className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide"
                    style={{ fontSize: "14px" }}
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                    Cover Image
                  </label>
                  <label className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-[#5a4a75] hover:border-[#6d29d9]/40 transition-all duration-300 cursor-pointer">
                    {imagePreview ? (
                      <div className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-[#8b5cf6]" />
                        <span className="text-[#8b5cf6]" style={{ fontSize: "14px" }}>Image selected</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        <span style={{ fontSize: "14px" }}>Upload cover image...</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>

                {/* Preview Text */}
                <div>
                  <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                    Preview Text
                  </label>
                  <input
                    type="text"
                    value={newBlog.preview}
                    onChange={(e) => setNewBlog({ ...newBlog, preview: e.target.value })}
                    placeholder="Short preview text..."
                    className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide"
                    style={{ fontSize: "14px" }}
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                    Content
                  </label>
                  <textarea
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    placeholder="Write your blog content..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 resize-none tracking-wide"
                    style={{ fontSize: "14px", fontFamily: "'Space Grotesk', sans-serif" }}
                  />
                </div>

                <NeonButton variant="accent" onClick={handlePublish} className="w-full">
                  Publish Blog
                </NeonButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
