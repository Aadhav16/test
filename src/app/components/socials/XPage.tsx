import { Link } from "react-router";
import { ArrowLeft, Heart, Repeat2, MessageCircle, Share, MoreHorizontal } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";

const posts = [
  {
    id: 1,
    content: "Excited to announce MotorVaazhi has now reached 3000+ daily riders! 🚀 Our mission to make commutes seamless for Zoho employees continues. #MotorVaazhi #TechCommute",
    likes: 234,
    retweets: 45,
    replies: 28,
    time: "2h ago",
  },
  {
    id: 2,
    content: "Real-time tracking + Night service booking = Zero confusion ✨ Say goodbye to endless Cliq messages and blue ticks. Track your cab with confidence!",
    likes: 189,
    retweets: 32,
    replies: 15,
    time: "5h ago",
  },
  {
    id: 3,
    content: "15 active routes now live! From Urappakkam to Potheri, we've got you covered. Check the Track section to see live ETAs 🗺️ #CabTracking",
    likes: 156,
    retweets: 28,
    replies: 12,
    time: "1d ago",
  },
];

export function XPage() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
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
              <div className="p-6 border-b border-[#6d29d9]/15">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_20px_rgba(109,41,217,0.4)]">
                    <span className="text-white" style={{ fontSize: "24px", fontWeight: 700 }}>
                      MV
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-white" style={{ fontSize: "20px", fontWeight: 600 }}>
                        MotorVaazhi
                      </h2>
                      <div className="w-5 h-5 rounded-full bg-[#8b5cf6] flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-[#7b6b98]" style={{ fontSize: "14px" }}>
                      @motorvaazhi
                    </p>
                    <p className="text-[#c4b5d8] mt-3 tracking-wide" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                      Revolutionizing cab tracking & commute management for Zoho employees 🚗✨ | 3000+ Daily Riders | 15 Routes
                    </p>
                    <div className="flex gap-4 mt-3 text-[#9b8bb8]" style={{ fontSize: "13px" }}>
                      <span>
                        <span className="text-white" style={{ fontWeight: 600 }}>2.5K</span> Following
                      </span>
                      <span>
                        <span className="text-white" style={{ fontWeight: 600 }}>8.3K</span> Followers
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Posts */}
              <div className="divide-y divide-[#6d29d9]/15">
                {posts.map((post, index) => (
                  <div key={post.id} className="p-6 hover:bg-[#6d29d9]/5 transition-colors duration-200">
                    <ScrollReveal delay={index * 0.1}>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_15px_rgba(109,41,217,0.3)] flex-shrink-0">
                          <span className="text-white" style={{ fontSize: "16px", fontWeight: 700 }}>
                            MV
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>
                                MotorVaazhi
                              </span>
                              <div className="w-4 h-4 rounded-full bg-[#8b5cf6] flex items-center justify-center">
                                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                </svg>
                              </div>
                              <span className="text-[#7b6b98]" style={{ fontSize: "14px" }}>
                                @motorvaazhi · {post.time}
                              </span>
                            </div>
                            <button className="text-[#7b6b98] hover:text-[#8b5cf6] transition-colors">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[#c4b5d8] mb-4 tracking-wide" style={{ fontSize: "15px", lineHeight: 1.7 }}>
                            {post.content}
                          </p>
                          <div className="flex items-center gap-6 text-[#7b6b98]">
                            <button className="flex items-center gap-2 hover:text-[#8b5cf6] transition-colors group">
                              <MessageCircle className="w-4 h-4" />
                              <span style={{ fontSize: "13px" }}>{post.replies}</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-[#f59e0c] transition-colors group">
                              <Repeat2 className="w-4 h-4" />
                              <span style={{ fontSize: "13px" }}>{post.retweets}</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-[#8b5cf6] transition-colors group">
                              <Heart className="w-4 h-4" />
                              <span style={{ fontSize: "13px" }}>{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-[#8b5cf6] transition-colors group">
                              <Share className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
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
