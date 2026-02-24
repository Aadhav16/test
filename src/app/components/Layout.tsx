import { Outlet, useLocation, Link } from "react-router";
import { useEffect } from "react";
import { Navbar } from "./Navbar";
import { ParticleBackground } from "./ParticleBackground";
import logoImg from "figma:asset/ea86d1a13df4042d74d8f6f068d5cc87190a11e4.png";

const footerLinks: Record<string, string> = {
  "Home": "/",
  "About Us": "/about",
  "Blogs": "/blogs",
  "FAQ": "/faq",
  "Commute": "/commute",
};

const commuteLinks: Record<string, string> = {
  "Discover": "/commute#discover",
  "Book Night Shuttle": "/commute#book",
  "Track Your Cab": "/commute#track",
};

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0f0a1f] text-[#e8e0f0] relative" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10 pt-[76px]">
        <Outlet />
      </main>
      {/* Footer */}
      <footer className="relative z-10 border-t border-[#6d29d9]/15 bg-[#0a0618]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src={logoImg}
                  alt="MotorVaazhi Logo"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-white tracking-wider" style={{ fontSize: "16px", fontWeight: 600 }}>
                  Motor<span className="text-[#8b5cf6]">Vaazhi</span>
                </span>
              </div>
              <p className="text-[#9b8bb8] tracking-wide" style={{ fontSize: "13px", fontWeight: 300 }}>
                Commute made simple for Zoho employees. Right Vaazhi-le Sellalam.
              </p>
            </div>
            <div>
              <h4 className="text-[#8b5cf6] mb-3 tracking-wider" style={{ fontSize: "13px", fontWeight: 500, textTransform: "uppercase" }}>Quick Links</h4>
              <div className="flex flex-col gap-2">
                {Object.entries(footerLinks).map(([label, path]) => (
                  <Link key={label} to={path} className="text-[#9b8bb8] hover:text-[#8b5cf6] transition-colors tracking-wide" style={{ fontSize: "13px", fontWeight: 300 }}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[#8b5cf6] mb-3 tracking-wider" style={{ fontSize: "13px", fontWeight: 500, textTransform: "uppercase" }}>Commute</h4>
              <div className="flex flex-col gap-2">
                {Object.entries(commuteLinks).map(([label, path]) => (
                  <Link key={label} to={path} className="text-[#9b8bb8] hover:text-[#8b5cf6] transition-colors tracking-wide" style={{ fontSize: "13px", fontWeight: 300 }}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-[#6d29d9]/10 text-center">
            <p className="text-[#6b5a85] tracking-wider" style={{ fontSize: "12px", fontWeight: 300 }}>
              &copy; 2026 MotorVaazhi. Built for Zoho Employees with 💜
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}