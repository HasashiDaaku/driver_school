import { Link } from "next-view-transitions";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#" },
    { label: "Our Instructors", href: "/instructors" },
    { label: "Lesson Packages", href: "/packages" },
    { label: "Contact", href: "#" },
  ],
  Students: [
    { label: "Book a Lesson", href: "/book" },
    { label: "My Dashboard", href: "/dashboard" },
    { label: "Waitlist", href: "/waitlist" },
    { label: "Theory Resources", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cancellation Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-navy-dark">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber/30 group">
                <Image src="/logo.png" alt="Apex Drive Academy" fill className="object-cover" sizes="40px" />
              </div>
              <div>
                <span className="text-white font-black text-base leading-tight block font-display">APEX DRIVE</span>
                <span className="text-amber text-[10px] font-bold tracking-widest uppercase">Academy</span>
              </div>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed max-w-xs mb-6">
              The modern driving school that puts students first. Smart scheduling, transparent progress, and certified instructors.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-2.5 text-sm text-brand-muted">
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 text-amber flex-shrink-0" />
                <span>123 Academy Drive, Toronto, ON M5V 1A1</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-amber flex-shrink-0" />
                <span>(416) 555-0182</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-amber flex-shrink-0" />
                <span>hello@apexdriveacademy.com</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-bold text-sm mb-4 font-display uppercase tracking-wider text-xs">{category}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-brand-muted text-sm hover:text-amber transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Apex Drive Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/4 hover:bg-amber/20 hover:text-amber flex items-center justify-center text-gray-400 transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
