import AppointmentForm from "../components/AppointmentForm";
import SocialLinks from "../components/SocialLinks";
import Navbar from "../components/Navbar";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="orb w-96 h-96 bg-apex-teal -top-48 -left-48 animate-float" />
      <div className="orb w-80 h-80 bg-apex-blue top-1/3 -right-40 animate-float" style={{ animationDelay: "2s" }} />
      <div className="orb w-72 h-72 bg-wa-green bottom-0 left-1/4 animate-float" style={{ animationDelay: "4s" }} />

      <Navbar />

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-3xl">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-white via-apex-teal to-wa-green bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg">
            Book a free consultation or reach us directly — we respond fast.
          </p>
        </div>

        {/* Quick contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <a href="tel:+2347060539956" className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <div className="text-2xl mb-1">📞</div>
            <p className="text-xs text-gray-400 mb-1">Call / WhatsApp</p>
            <p className="text-sm font-semibold text-white">+234 706 053 9956</p>
          </a>
          <a href="mailto:MJ.apexrealtyhomes@gmail.com" className="glass-card p-4 text-center hover:scale-105 transition-transform">
            <div className="text-2xl mb-1">✉️</div>
            <p className="text-xs text-gray-400 mb-1">Email</p>
            <p className="text-sm font-semibold text-white break-all">MJ.apexrealtyhomes@gmail.com</p>
          </a>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl mb-1">📍</div>
            <p className="text-xs text-gray-400 mb-1">Location</p>
            <p className="text-sm font-semibold text-white">Bekaji, Yola, Adamawa</p>
          </div>
        </div>

        <AppointmentForm />
        <SocialLinks />
      </div>
    </main>
  );
}
