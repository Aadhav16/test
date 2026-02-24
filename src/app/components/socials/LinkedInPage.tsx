import { Link } from "react-router";
import { ArrowLeft, ThumbsUp, MessageSquare, Share2, Send } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";

const posts = [
  {
    id: 1,
    content: "We're thrilled to announce that MotorVaazhi has crossed 3000+ daily riders! 🎉\n\nWhat started as a solution to solve cab-tracking confusion has now become an essential tool for Zoho employees. Our platform provides real-time tracking across 15 routes, ensuring employees can make informed decisions about their commute.\n\nKey highlights:\n• 3000+ daily active users\n• 15 active routes\n• 98% on-time rate\n• 24/7 night service\n\nThank you to everyone who believed in our vision of seamless commuting! #TechInnovation #EmployeeExperience #SmartCommute",
    likes: 847,
    comments: 64,
    shares: 23,
    time: "2d ago",
  },
  {
    id: 2,
    content: "The Problem: Endless Cliq messages, blue ticks, and uncertainty about cab arrivals.\n\nThe Solution: MotorVaazhi 🚗\n\nOur real-time tracking platform eliminates the guesswork. Employees can now:\n✅ Track their cab live on a map\n✅ See accurate ETAs\n✅ Book night shuttles seamlessly\n✅ Choose from 15 different routes\n\nNo more anxiety. No more missed meetings. Just smooth, predictable commutes.\n\n#ProductInnovation #TechSolutions #FutureOfWork",
    likes: 623,
    comments: 41,
    shares: 18,
    time: "5d ago",
  },
  {
    id: 3,
    content: "Excited to share our latest feature update! 🌟\n\nMotorVaazhi now includes:\n\n🗺️ Interactive route map with live vehicle positions\n⏱️ Real-time ETA updates every 30 seconds\n🌙 Enhanced night service booking with route selection\n📊 Historical tracking data for route optimization\n\nBuilding tech that solves real problems, one commute at a time.\n\n#SoftwareDevelopment #UserExperience #Innovation",
    likes: 512,
    comments: 35,
    shares: 14,
    time: "1w ago",
  },
];

export function LinkedInPage() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background glow */}
      <div
        className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />

      <section className="relative z-10 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[#8b5cf6] hover:text-[#f59e0c] transition-colors duration-300 mb-8"
              style={{ fontSize: "14px" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to About Us
            </Link>

            <div className="rounded-2xl border border-[#6d29d9]/20 bg-[#120824]/80 backdrop-blur-xl overflow-hidden shadow-[0_0_40px_rgba(109,41,217,0.2)]">
              {/* Profile Header */}
              <div className="relative h-32 bg-gradient-to-r from-[#6d29d9] to-[#4c1aa8]">
                <div className="absolute -bottom-12 left-8">
                  <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_30px_rgba(109,41,217,0.6)] border-4 border-[#0f0a1f]">
                    <span className="text-white" style={{ fontSize: "48px", fontWeight: 700 }}>
                      MV
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-16 px-8 pb-6 border-b border-[#6d29d9]/15">
                <h2 className="text-white mb-1" style={{ fontSize: "24px", fontWeight: 600 }}>
                  MotorVaazhi
                </h2>
                <p className="text-[#9b8bb8] mb-3" style={{ fontSize: "15px" }}>
                  Smart Cab Tracking & Commute Management
                </p>
                <p className="text-[#c4b5d8] mb-4 tracking-wide" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                  Revolutionizing employee commutes with real-time tracking, smart booking, and seamless route management. Serving 3000+ daily riders across 15 routes.
                </p>
                <div className="flex gap-3">
                  <button className="px-6 py-2 rounded-lg bg-[#6d29d9] hover:bg-[#8b5cf6] text-white transition-all duration-300 shadow-[0_0_15px_rgba(109,41,217,0.3)]" style={{ fontSize: "14px", fontWeight: 600 }}>
                    Follow
                  </button>
                  <button className="px-6 py-2 rounded-lg border border-[#6d29d9]/30 text-[#8b5cf6] hover:bg-[#6d29d9]/10 transition-all duration-300" style={{ fontSize: "14px", fontWeight: 600 }}>
                    Message
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="px-8 py-4 border-b border-[#6d29d9]/15 flex gap-8 text-[#c4b5d8]" style={{ fontSize: "14px" }}>
                <span>
                  <span className="text-white" style={{ fontWeight: 600 }}>8,342</span> followers
                </span>
                <span>
                  <span className="text-white" style={{ fontWeight: 600 }}>312</span> connections
                </span>
              </div>

              {/* Posts */}
              <div className="divide-y divide-[#6d29d9]/15">
                {posts.map((post, index) => (
                  <div key={post.id} className="p-8 hover:bg-[#6d29d9]/5 transition-colors duration-200">
                    <ScrollReveal delay={index * 0.1}>
                      <div className="flex gap-4 mb-4">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_15px_rgba(109,41,217,0.3)] flex-shrink-0">
                          <span className="text-white" style={{ fontSize: "20px", fontWeight: 700 }}>
                            MV
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white mb-1" style={{ fontSize: "15px", fontWeight: 600 }}>
                            MotorVaazhi
                          </h3>
                          <p className="text-[#7b6b98]" style={{ fontSize: "13px" }}>
                            Smart Cab Tracking & Commute Management
                          </p>
                          <p className="text-[#7b6b98]" style={{ fontSize: "13px" }}>
                            {post.time}
                          </p>
                        </div>
                      </div>

                      <p className="text-[#c4b5d8] mb-6 tracking-wide whitespace-pre-line" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                        {post.content}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-[#6d29d9]/10">
                        <div className="flex items-center gap-2 text-[#7b6b98]" style={{ fontSize: "13px" }}>
                          <div className="flex -space-x-1">
                            <div className="w-5 h-5 rounded-full bg-[#8b5cf6] border-2 border-[#120824] flex items-center justify-center">
                              <ThumbsUp className="w-3 h-3 text-white" />
                            </div>
                          </div>
                          <span>{post.likes} reactions</span>
                        </div>
                        <div className="flex gap-4 text-[#7b6b98]" style={{ fontSize: "13px" }}>
                          <span>{post.comments} comments</span>
                          <span>{post.shares} shares</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-around pt-4 mt-4 border-t border-[#6d29d9]/10">
                        <button className="flex items-center gap-2 px-4 py-2 text-[#7b6b98] hover:bg-[#6d29d9]/10 hover:text-[#8b5cf6] rounded-lg transition-all duration-200">
                          <ThumbsUp className="w-5 h-5" />
                          <span style={{ fontSize: "14px", fontWeight: 600 }}>Like</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-[#7b6b98] hover:bg-[#6d29d9]/10 hover:text-[#8b5cf6] rounded-lg transition-all duration-200">
                          <MessageSquare className="w-5 h-5" />
                          <span style={{ fontSize: "14px", fontWeight: 600 }}>Comment</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-[#7b6b98] hover:bg-[#6d29d9]/10 hover:text-[#8b5cf6] rounded-lg transition-all duration-200">
                          <Share2 className="w-5 h-5" />
                          <span style={{ fontSize: "14px", fontWeight: 600 }}>Share</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-[#7b6b98] hover:bg-[#6d29d9]/10 hover:text-[#8b5cf6] rounded-lg transition-all duration-200">
                          <Send className="w-5 h-5" />
                          <span style={{ fontSize: "14px", fontWeight: 600 }}>Send</span>
                        </button>
                      </div>
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
