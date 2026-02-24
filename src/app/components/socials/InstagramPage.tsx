import { Link } from "react-router";
import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    caption: "3000+ daily riders and counting! 🚀 Thank you for trusting MotorVaazhi for your daily commute. #MotorVaazhi #TechLife #ZohoLife",
    likes: 1847,
    comments: 92,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1508614999368-9260051292e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    caption: "Track. Book. Commute. ✨ Your complete cab management solution. No more confusion, just seamless journeys. 🗺️",
    likes: 1523,
    comments: 68,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    caption: "15 routes. Real-time tracking. Night service. All in one app. Experience the future of commuting! 🌃💜",
    likes: 1392,
    comments: 54,
  },
];

export function InstagramPage() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />

      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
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
              <div className="p-8 border-b border-[#6d29d9]/15">
                <div className="flex items-center gap-8 mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_25px_rgba(109,41,217,0.5)] flex-shrink-0">
                    <span className="text-white" style={{ fontSize: "32px", fontWeight: 700 }}>
                      MV
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h2 className="text-white" style={{ fontSize: "24px", fontWeight: 600 }}>
                        motorvaazhi
                      </h2>
                      <button className="px-6 py-2 rounded-lg bg-[#6d29d9] hover:bg-[#8b5cf6] text-white transition-all duration-300 shadow-[0_0_15px_rgba(109,41,217,0.3)]" style={{ fontSize: "14px", fontWeight: 600 }}>
                        Follow
                      </button>
                    </div>
                    <div className="flex gap-8 mb-4 text-white" style={{ fontSize: "15px" }}>
                      <span>
                        <span style={{ fontWeight: 600 }}>127</span> posts
                      </span>
                      <span>
                        <span style={{ fontWeight: 600 }}>8.3K</span> followers
                      </span>
                      <span>
                        <span style={{ fontWeight: 600 }}>245</span> following
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-white mb-2" style={{ fontSize: "16px", fontWeight: 600 }}>
                    MotorVaazhi
                  </h3>
                  <p className="text-[#c4b5d8] tracking-wide" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                    🚗 Smart cab tracking for Zoho employees<br />
                    ✨ 3000+ daily riders | 15 routes<br />
                    🌃 Real-time tracking + Night service<br />
                    📍 Making commutes seamless
                  </p>
                </div>
              </div>

              {/* Posts Grid */}
              <div className="p-6">
                <h3 className="text-white mb-6 text-center" style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "2px" }}>
                  Posts
                </h3>
                <div className="space-y-8">
                  {posts.map((post, index) => (
                    <div key={post.id} className="border-b border-[#6d29d9]/15 pb-8 last:border-0">
                      <ScrollReveal delay={index * 0.1}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6d29d9] to-[#4c1aa8] flex items-center justify-center shadow-[0_0_15px_rgba(109,41,217,0.3)]">
                            <span className="text-white" style={{ fontSize: "14px", fontWeight: 700 }}>
                              MV
                            </span>
                          </div>
                          <span className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>
                            motorvaazhi
                          </span>
                        </div>
                        <div className="rounded-xl overflow-hidden mb-4 border border-[#6d29d9]/20">
                          <img
                            src={post.image}
                            alt={`Post ${post.id}`}
                            className="w-full h-96 object-cover"
                          />
                        </div>
                        <div className="flex items-center gap-4 mb-3">
                          <button className="text-[#7b6b98] hover:text-[#8b5cf6] transition-colors">
                            <Heart className="w-6 h-6" />
                          </button>
                          <button className="text-[#7b6b98] hover:text-[#8b5cf6] transition-colors">
                            <MessageCircle className="w-6 h-6" />
                          </button>
                          <button className="text-[#7b6b98] hover:text-[#8b5cf6] transition-colors">
                            <Share2 className="w-6 h-6" />
                          </button>
                          <button className="ml-auto text-[#7b6b98] hover:text-[#8b5cf6] transition-colors">
                            <Bookmark className="w-6 h-6" />
                          </button>
                        </div>
                        <p className="text-white mb-2" style={{ fontSize: "14px", fontWeight: 600 }}>
                          {post.likes.toLocaleString()} likes
                        </p>
                        <p className="text-[#c4b5d8] tracking-wide" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                          <span className="text-white" style={{ fontWeight: 600 }}>motorvaazhi</span> {post.caption}
                        </p>
                        <p className="text-[#7b6b98] mt-2" style={{ fontSize: "13px" }}>
                          View all {post.comments} comments
                        </p>
                      </ScrollReveal>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
