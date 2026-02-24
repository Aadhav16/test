import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  MapPin,
  Clock,
  Route,
  X,
  Moon,
  Film,
  UtensilsCrossed,
  Gamepad2,
  ShoppingBag,
  TrainFront,
  Navigation,
  Radio,
} from "lucide-react";
import { NeonButton } from "./NeonButton";
import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// Recommendation cards data
const recommendations = [
  {
    name: "Cinema",
    icon: Film,
    image: "https://images.unsplash.com/photo-1621276336795-925346853745?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBtb3ZpZSUyMHRoZWF0ZXIlMjBkYXJrfGVufDF8fHx8MTc3MTQ5MDkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Food",
    icon: UtensilsCrossed,
    image: "https://images.unsplash.com/photo-1757358953842-cab880127fff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMGdvdXJtZXR8ZW58MXx8fHwxNzcxNDgyNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Entertainment",
    icon: Gamepad2,
    image: "https://images.unsplash.com/photo-1758179764880-7513421d202a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnRhaW5tZW50JTIwY29uY2VydCUyMG11c2ljJTIwbmVvbnxlbnwxfHx8fDE3NzE1MjMzMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Shopping",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1758448501002-8c7bb7a7d9ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMG1hbGwlMjByZXRhaWwlMjBsdXh0cnl8ZW58MXx8fHwxNzcxNTIxMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "Railways",
    icon: TrainFront,
    image: "https://images.unsplash.com/photo-1596454408377-1f829e26fbfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWlsd2F5JTIwc3RhdGlvbiUyMHRyYWluJTIwdHJhY2tzJTIwbmlnaHR8ZW58MXx8fHwxNzcxNTIzMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const routes = [
  { name: "Urappakkam Main", status: "active", eta: "3 min" },
  { name: "Airport", status: "active", eta: "12 min" },
  { name: "West Tambaram", status: "active", eta: "5 min" },
  { name: "East Tambaram", status: "active", eta: "8 min" },
  { name: "Shriram Shankari", status: "active", eta: "6 min" },
  { name: "Mannivakkam & Mudichur", status: "active", eta: "10 min" },
  { name: "Krisp IT Park", status: "active", eta: "4 min" },
  { name: "Potheri", status: "active", eta: "7 min" },
  { name: "Gudduvanchery", status: "active", eta: "15 min" },
];

function DiscoverSection() {
  const [destination, setDestination] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleSearch = () => {
    if (destination.trim()) {
      setShowResult(true);
    }
  };

  return (
    <div id="discover" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <ScrollReveal direction="left">
          <div>
            <span
              className="text-[#f59e0c] tracking-widest mb-3 block"
              style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
            >
              Discover
            </span>
            <h2
              className="text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
            >
              Find Your <span className="text-[#8b5cf6]">Route</span>
            </h2>
            <p
              className="text-[#9b8bb8] mb-6 tracking-wide max-w-md"
              style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.8 }}
            >
              Enter your destination to discover the closest Zoho cab stop, estimated 
              arrival times, and the best route options for your commute.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.15}>
          <div className="space-y-4">
            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5a4a75]" />
              <input
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (!e.target.value.trim()) setShowResult(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Enter Destination"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/25 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/60 focus:outline-none focus:shadow-[0_0_20px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide"
                style={{ fontSize: "14px" }}
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#6d29d9] to-[#4c1aa8] text-white hover:shadow-[0_0_15px_rgba(109,41,217,0.5)] transition-all duration-300 cursor-pointer"
                style={{ fontSize: "13px", fontWeight: 500 }}
              >
                Search
              </button>
            </div>

            {/* Result Card */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-5 rounded-xl border border-[#6d29d9]/25 bg-[#120824]/80 shadow-[0_0_20px_rgba(109,41,217,0.1)]"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6d29d9]/30 to-[#4c1aa8]/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#8b5cf6]" />
                    </div>
                    <div>
                      <h4 className="text-white tracking-wide" style={{ fontSize: "15px", fontWeight: 500 }}>
                        Closest Zoho Cab Stop
                      </h4>
                      <p className="text-[#9b8bb8] tracking-wide" style={{ fontSize: "13px", fontWeight: 300 }}>
                        {destination} Junction Point
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-[#1e1235]/60 border border-[#6d29d9]/10">
                      <Clock className="w-4 h-4 text-[#f59e0c]" />
                      <div>
                        <p className="text-[#7b6b98] tracking-wider" style={{ fontSize: "10px", fontWeight: 400, textTransform: "uppercase" }}>
                          ETA
                        </p>
                        <p className="text-white" style={{ fontSize: "14px", fontWeight: 500 }}>
                          ~8 min
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-[#1e1235]/60 border border-[#6d29d9]/10">
                      <Route className="w-4 h-4 text-[#8b5cf6]" />
                      <div>
                        <p className="text-[#7b6b98] tracking-wider" style={{ fontSize: "10px", fontWeight: 400, textTransform: "uppercase" }}>
                          Route
                        </p>
                        <p className="text-white" style={{ fontSize: "14px", fontWeight: 500 }}>
                          West Tambaram
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>

      {/* Recommendation Cards */}
      <ScrollReveal delay={0.2}>
        <div className="mt-12">
          <h3
            className="text-[#9b8bb8] mb-5 tracking-wider"
            style={{ fontSize: "13px", fontWeight: 400, textTransform: "uppercase" }}
          >
            Explore Nearby
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {recommendations.map((rec) => (
              <div
                key={rec.name}
                className="group relative rounded-xl overflow-hidden border border-[#6d29d9]/15 hover:border-[#6d29d9]/30 transition-all duration-300 hover:shadow-[0_0_25px_rgba(109,41,217,0.2)] hover:-translate-y-1 cursor-pointer aspect-[4/5]"
              >
                <ImageWithFallback
                  src={rec.image}
                  alt={rec.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1f] via-[#0f0a1f]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="flex items-center gap-2">
                    <rec.icon className="w-4 h-4 text-[#8b5cf6] group-hover:text-[#f59e0c] transition-colors duration-300" />
                    <span
                      className="text-white tracking-wide"
                      style={{ fontSize: "13px", fontWeight: 500 }}
                    >
                      {rec.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

function BookSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ employeeId: "", dropLocation: "", time: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.employeeId && form.dropLocation && form.time) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
        setForm({ employeeId: "", dropLocation: "", time: "" });
      }, 2000);
    }
  };

  return (
    <div id="book" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ScrollReveal direction="left">
          <div>
            <span
              className="text-[#f59e0c] tracking-widest mb-3 block"
              style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
            >
              Book
            </span>
            <h2
              className="text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
            >
              Late Night <span className="text-[#8b5cf6]">Shuttle</span> Service
            </h2>
            <p
              className="text-[#9b8bb8] mb-8 tracking-wide max-w-md"
              style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.8 }}
            >
              Working late? Book a night shuttle for a safe, reliable ride home. 
              Available from 8 PM to 2 AM with multiple drop points across the city. 
              No more waiting, no more worrying.
            </p>
            <NeonButton variant="primary" onClick={() => setModalOpen(true)}>
              <span className="flex items-center gap-2">
                <Moon className="w-4 h-4" />
                Book Night Shuttle
              </span>
            </NeonButton>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#6d29d9]/15 to-[#f59e0c]/5 rounded-2xl blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-[#6d29d9]/20 shadow-[0_0_30px_rgba(109,41,217,0.15)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1559636934-0a2119a6af60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHV0dGxlJTIwYnVzJTIwbmlnaHQlMjBjaXR5JTIwdHJhbnNwb3J0fGVufDF8fHx8MTc3MTUyMTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Night Shuttle"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1f] via-transparent to-transparent opacity-70" />
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Booking Modal */}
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
              className="w-full max-w-md rounded-2xl border border-[#6d29d9]/30 bg-[#120824]/95 backdrop-blur-xl shadow-[0_0_60px_rgba(109,41,217,0.3)] p-6"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#22c55e]/20 to-[#16a34a]/10 flex items-center justify-center mx-auto mb-4">
                    <span style={{ fontSize: "32px" }}>✓</span>
                  </div>
                  <h3 className="text-white mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>
                    Booking Confirmed!
                  </h3>
                  <p className="text-[#9b8bb8]" style={{ fontSize: "13px", fontWeight: 300 }}>
                    Your night shuttle has been booked successfully.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-white tracking-wide" style={{ fontSize: "20px", fontWeight: 600 }}>
                      Book <span className="text-[#8b5cf6]">Night Shuttle</span>
                    </h2>
                    <button
                      onClick={() => setModalOpen(false)}
                      className="text-[#7b6b98] hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                        Employee ID
                      </label>
                      <input
                        type="text"
                        value={form.employeeId}
                        onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                        placeholder="Enter your Employee ID"
                        className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                        Drop Location
                      </label>
                      <input
                        type="text"
                        value={form.dropLocation}
                        onChange={(e) => setForm({ ...form, dropLocation: e.target.value })}
                        placeholder="Enter drop location"
                        className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white placeholder-[#5a4a75] focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="text-[#9b8bb8] mb-1.5 block tracking-wider" style={{ fontSize: "12px", fontWeight: 400, textTransform: "uppercase" }}>
                        Vazhi Time
                      </label>
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#1e1235]/80 border border-[#6d29d9]/20 text-white focus:border-[#6d29d9]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(109,41,217,0.2)] transition-all duration-300 tracking-wide [color-scheme:dark]"
                        style={{ fontSize: "14px" }}
                      />
                    </div>
                    <NeonButton variant="accent" onClick={handleSubmit} className="w-full mt-2">
                      Submit Booking
                    </NeonButton>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TrackSection() {
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  return (
    <div id="track" className="scroll-mt-24">
      <ScrollReveal>
        <div className="mb-8">
          <span
            className="text-[#f59e0c] tracking-widest mb-3 block"
            style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase" }}
          >
            Track
          </span>
          <h2
            className="text-white mb-4 tracking-tight"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, lineHeight: 1.2 }}
          >
            Live Route <span className="text-[#8b5cf6]">Tracking</span>
          </h2>
          <p
            className="text-[#9b8bb8] tracking-wide max-w-lg"
            style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.8 }}
          >
            Select your route and track your cab in real-time. All routes are currently active.
          </p>
        </div>
      </ScrollReveal>

      {/* Route Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {routes.map((route, i) => (
          <ScrollReveal key={route.name} delay={i * 0.06}>
            <div
              className={`group p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                selectedRoute === route.name
                  ? "border-[#6d29d9]/50 bg-[#6d29d9]/15 shadow-[0_0_25px_rgba(109,41,217,0.2)]"
                  : "border-[#6d29d9]/15 bg-[#120824]/60 hover:border-[#6d29d9]/30 hover:bg-[#6d29d9]/5"
              } hover:-translate-y-0.5`}
              onClick={() => setSelectedRoute(route.name)}
            >
              <div className="flex items-center justify-between mb-3">
                <h4
                  className="text-white tracking-wide"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  {route.name}
                </h4>
                {/* Live status indicator */}
                <div className="flex items-center gap-1.5">
                  <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
                    <div className="absolute inset-0 w-2 h-2 rounded-full bg-[#22c55e] animate-ping opacity-75" />
                  </div>
                  <span className="text-[#22c55e] tracking-wider" style={{ fontSize: "10px", fontWeight: 400 }}>
                    LIVE
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7b6b98] tracking-wide" style={{ fontSize: "12px", fontWeight: 300 }}>
                  ETA: {route.eta}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedRoute(route.name);
                  }}
                  className="px-3 py-1 rounded-lg bg-[#6d29d9]/20 text-[#8b5cf6] hover:bg-[#6d29d9]/30 hover:shadow-[0_0_10px_rgba(109,41,217,0.2)] transition-all duration-300 cursor-pointer tracking-wider"
                  style={{ fontSize: "11px", fontWeight: 500 }}
                >
                  Track
                </button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Map Placeholder */}
      <AnimatePresence>
        {selectedRoute && (() => {
          const activeRoute = routes.find((r) => r.name === selectedRoute);
          const etaNum = activeRoute ? parseInt(activeRoute.eta) : 0;
          return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
          >
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row gap-4">
                {/* ETA Widget */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="lg:w-48 flex-shrink-0"
                >
                  <div className="rounded-2xl border border-[#6d29d9]/25 bg-[#120824]/80 p-6 shadow-[0_0_30px_rgba(109,41,217,0.15)] h-full flex flex-col items-center justify-center text-center">
                    <Clock className="w-6 h-6 text-[#f59e0c] mb-3" />
                    <p className="text-[#7b6b98] tracking-widest mb-1" style={{ fontSize: "10px", fontWeight: 400, textTransform: "uppercase" }}>
                      Estimated Arrival
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span
                        className="bg-gradient-to-r from-[#8b5cf6] to-[#f59e0c] bg-clip-text text-transparent"
                        style={{ fontSize: "48px", fontWeight: 600, lineHeight: 1 }}
                      >
                        {etaNum}
                      </span>
                      <span className="text-[#9b8bb8]" style={{ fontSize: "14px", fontWeight: 300 }}>
                        mins
                      </span>
                    </div>
                    <div className="mt-3 w-full pt-3 border-t border-[#6d29d9]/15">
                      <p className="text-[#8b5cf6] tracking-wide" style={{ fontSize: "12px", fontWeight: 500 }}>
                        {selectedRoute}
                      </p>
                      <div className="flex items-center justify-center gap-1.5 mt-1">
                        <div className="relative">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                          <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-ping opacity-75" />
                        </div>
                        <span className="text-[#22c55e]" style={{ fontSize: "10px", fontWeight: 400 }}>
                          On Route
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Map tile */}
                <div className="flex-1 rounded-2xl border border-[#6d29d9]/25 bg-[#120824]/80 overflow-hidden shadow-[0_0_40px_rgba(109,41,217,0.15)]">
                  {/* Map header */}
                  <div className="px-5 py-4 border-b border-[#6d29d9]/15 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Navigation className="w-4 h-4 text-[#8b5cf6]" />
                      <span className="text-white tracking-wide" style={{ fontSize: "14px", fontWeight: 500 }}>
                        Tracking: {selectedRoute}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 text-[#22c55e]" />
                      <span className="text-[#22c55e] tracking-wider" style={{ fontSize: "11px", fontWeight: 400 }}>
                        Live
                      </span>
                    </div>
                  </div>
                  
                  {/* Map mock */}
                  <div className="relative h-80 bg-[#0a0618]">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1621421770492-272ae6d7882a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHUFMlMjBtYXAlMjBuYXZpZ2F0aW9uJTIwcm91dGUlMjBkYXJrfGVufDF8fHx8MTc3MTUyMTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Map View"
                      className="w-full h-full object-cover opacity-40"
                    />
                    {/* Glowing route line overlay */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 320" preserveAspectRatio="none">
                      <defs>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6d29d9" />
                          <stop offset="50%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#f59e0c" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M 50 260 Q 200 200 300 180 Q 400 160 500 120 Q 600 80 750 60"
                        fill="none"
                        stroke="url(#routeGrad)"
                        strokeWidth="3"
                        filter="url(#glow)"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                      />
                      {/* Start point */}
                      <circle cx="50" cy="260" r="6" fill="#6d29d9">
                        <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                      </circle>
                      {/* End point */}
                      <circle cx="750" cy="60" r="6" fill="#f59e0c">
                        <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                      </circle>
                      {/* Moving dot */}
                      <motion.circle
                        r="5"
                        fill="#ffffff"
                        filter="url(#glow)"
                        initial={{ cx: 50, cy: 260 }}
                        animate={{
                          cx: [50, 200, 300, 500, 750],
                          cy: [260, 200, 180, 120, 60],
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      />
                    </svg>
                    
                    {/* Info overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="px-4 py-2 rounded-lg bg-[#120824]/90 border border-[#6d29d9]/20 backdrop-blur-sm">
                        <span className="text-[#8b5cf6]" style={{ fontSize: "12px", fontWeight: 500 }}>
                          Start: Zoho Campus
                        </span>
                      </div>
                      <div className="px-4 py-2 rounded-lg bg-[#120824]/90 border border-[#f59e0c]/20 backdrop-blur-sm">
                        <span className="text-[#f59e0c]" style={{ fontSize: "12px", fontWeight: 500 }}>
                          End: {selectedRoute}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

export function CommutePage() {
  useEffect(() => {
    // Handle hash scrolling
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    }
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Background glows */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-12 blur-[120px]"
        style={{ background: "radial-gradient(circle, #6d29d9 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/3 right-0 w-[400px] h-[400px] rounded-full opacity-8 blur-[100px]"
        style={{ background: "radial-gradient(circle, #f59e0c 0%, transparent 70%)" }}
      />

      {/* Hero */}
      <section className="relative z-10 py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="text-white mb-3 tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 600, lineHeight: 1.1 }}
          >
            Right Vaazhi-le{" "}
            <span className="bg-gradient-to-r from-[#8b5cf6] to-[#f59e0c] bg-clip-text text-transparent">
              Sellalam
            </span>
          </h1>
          <p
            className="text-[#9b8bb8] tracking-wider max-w-md mx-auto"
            style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.7 }}
          >
            Discover routes, book night shuttles, and track your commute — all in one place.
          </p>
        </motion.div>
      </section>

      {/* Sections */}
      <section className="relative z-10 py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          <DiscoverSection />
          <BookSection />
          <TrackSection />
        </div>
      </section>
    </div>
  );
}