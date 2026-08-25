import Link from "next/link";

const footerLinks = {
  contact: ["FAQ", "Order Enquiries", "Shipping Information", "Return Policy", "Privacy Policy", "Terms & Conditions"],
  story: ["Behind The Pour", "Sustainability", "Loyalty Program", "Stockists", "Wholesale"],
};

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-2">
            <div className="font-serif text-[52px] leading-none text-white">
              d<br />da.
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-4">
            <h4 className="label-caps text-white/50 mb-6">Contact Us</h4>
            <div className="flex flex-col gap-2.5">
              {footerLinks.contact.map((link) => (
                <Link key={link} href="#" className="text-[12px] text-white/70 hover:text-white transition-colors duration-300">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="label-caps text-white/50 mb-6">Our Story</h4>
            <div className="flex flex-col gap-2.5">
              {footerLinks.story.map((link) => (
                <Link key={link} href="#" className="text-[12px] text-white/70 hover:text-white transition-colors duration-300">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-10">
            <h4 className="label-caps text-white/50 mb-6">Get Studio Notes</h4>
            <p className="text-[13px] leading-[1.6] text-white/70 mb-6">
              Join us for $10 off your first order, early access to new collections, curated styling inspiration, and members-only rewards.
            </p>
            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="E-mail"
                className="w-full bg-transparent border-0 border-b border-white/30 pb-2 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors duration-300"
              />
              <button className="self-start px-6 py-2.5 border border-white/60 text-[11px] font-medium tracking-[0.15em] uppercase text-white hover:bg-white/10 transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex items-center justify-between">
          <p className="text-[11px] text-white/35 tracking-wide">
            &copy; {new Date().getFullYear()} — The Oddative
          </p>
        </div>
      </div>
    </footer>
  );
}