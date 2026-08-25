import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">

        {/* Dark charcoal section — matches Canva exactly */}
        <section style={{ backgroundColor: "#2E2B28" }} className="pt-20 pb-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            {/* Title */}
            <div className="text-center mb-6">
              <h1 className="font-serif text-5xl font-light text-white">Contact Us</h1>
              <div className="border-t border-white/20 mt-6 max-w-2xl mx-auto" />
            </div>

            {/* Three-column contact info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-center">
              {[
                { label: "Phone", value: "+960 300 0000" },
                { label: "Email", value: "hello@adornhome.mv" },
                { label: "Address", value: "Hulhumalé, Maldives" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-serif text-2xl font-semibold text-white mb-2">{item.label}</p>
                  <p className="text-white/70 text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Contact form */}
            <div className="mt-20 max-w-xl mx-auto">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-white/50 mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors"
                      placeholder="Aisha"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-white/50 mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors"
                      placeholder="Mohamed"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[9px] tracking-[0.25em] uppercase text-white/50 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors"
                    placeholder="hello@email.com"
                  />
                </div>
                <div>
                  <label className="block text-[9px] tracking-[0.25em] uppercase text-white/50 mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors resize-none"
                    placeholder="Tell us what you're looking for…"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 text-[10px] tracking-[0.25em] uppercase bg-white text-foreground hover:bg-white/90 transition-colors font-medium"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full-bleed image below, with accessibility note */}
        <section className="relative h-[60vh] lg:h-[70vh]">
          <Image
            src="/images/about-craftsman.jpg"
            alt="Adorn Home studio"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-foreground/20" />
          <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/70 max-w-md mx-auto px-4">
              Our studio is accessible for all customers. We ship island-wide across the Maldives.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
