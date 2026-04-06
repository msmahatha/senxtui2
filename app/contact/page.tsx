import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock3,
  FlaskConical,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sense-XT Innovations for partnerships, product demos, media inquiries, and research collaborations.",
};

export default function ContactPage() {
  return (
    <section id="contact" className="relative min-h-screen w-full bg-[#050505] pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Let&apos;s Build Precision Diagnostics
            <span className="block text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #2BC8B7 0%, #D4AF37 100%)" }}>
              Together.
            </span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed">
            Reach out for product evaluation, research collaboration, institutional pilots,
            investor conversations, and media communication. Our team will respond with the
            right technical point of contact.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-white/12 bg-[#0b0b0b] p-6">
              <h2 className="text-xl font-semibold text-white mb-5">Direct Channels</h2>

              <div className="space-y-4 text-sm">
                <a
                  href="mailto:hello@sense-xt.com"
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3 transition-colors hover:border-[#2BC8B7]/45"
                >
                  <Mail className="mt-0.5 h-4 w-4 text-[#2BC8B7]" />
                  <div>
                    <p className="text-white font-medium">General Inquiries</p>
                    <p className="text-neutral-400 group-hover:text-neutral-300">hello@sense-xt.com</p>
                  </div>
                </a>

                <a
                  href="mailto:partnerships@sense-xt.com"
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3 transition-colors hover:border-[#2BC8B7]/45"
                >
                  <FlaskConical className="mt-0.5 h-4 w-4 text-[#2BC8B7]" />
                  <div>
                    <p className="text-white font-medium">Research & Partnerships</p>
                    <p className="text-neutral-400 group-hover:text-neutral-300">partnerships@sense-xt.com</p>
                  </div>
                </a>

                <a
                  href="mailto:careers@sense-xt.com"
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3 transition-colors hover:border-[#D4AF37]/45"
                >
                  <BriefcaseBusiness className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                  <div>
                    <p className="text-white font-medium">Careers</p>
                    <p className="text-neutral-400 group-hover:text-neutral-300">careers@sense-xt.com</p>
                  </div>
                </a>

                <a
                  href="tel:+919876543210"
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3 transition-colors hover:border-[#D4AF37]/45"
                >
                  <Phone className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-neutral-400 group-hover:text-neutral-300">+91 98765 43210</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#0b0b0b] p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Office & Lab Access</h2>
              <div className="space-y-3 text-sm text-neutral-300">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#2BC8B7]" />
                  <span>Sense-XT Innovations, Kolkata & Jalpaiguri, West Bengal, India</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                  <span>Mon - Sat, 10:00 AM to 7:00 PM IST</span>
                </p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link
                  href="/career"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white/85 hover:border-[#2BC8B7]/45 hover:text-[#2BC8B7] transition-colors cursor-none"
                >
                  Careers <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/blogs"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white/85 hover:border-[#D4AF37]/45 hover:text-[#D4AF37] transition-colors cursor-none"
                >
                  Insights <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-[#0b0b0b] p-6 md:p-7">
              <h2 className="text-2xl font-semibold text-white mb-2">Send an Inquiry</h2>
              <p className="text-neutral-400 mb-7">
                Share your requirement and we will connect you to the right team.
              </p>

              <form className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#2BC8B7]/60 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#2BC8B7]/60 focus:outline-none"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="organization" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                      Organization
                    </label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#2BC8B7]/60 focus:outline-none"
                      placeholder="Institution or company"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#2BC8B7]/60 focus:outline-none"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                    Inquiry Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white focus:border-[#2BC8B7]/60 focus:outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled>Select an inquiry type</option>
                    <option value="product-demo">Product Demo</option>
                    <option value="research-collaboration">Research Collaboration</option>
                    <option value="media">Media & Press</option>
                    <option value="investment">Investment Discussion</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase text-white/70">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#2BC8B7]/60 focus:outline-none"
                    placeholder="Tell us what you are building and how we can help."
                  />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-neutral-500">
                    By submitting, you agree to be contacted by the Sense-XT team.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2BC8B7]/45 bg-[#2BC8B7]/12 px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-[#a8efe7] hover:border-[#2BC8B7]/70 hover:bg-[#2BC8B7]/20 transition-colors cursor-none"
                  >
                    Send Message <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
