import { MapPin, Phone, Mail, Briefcase, Facebook, Instagram, Twitter } from "lucide-react";
import { useSocialMedia } from "@/hooks/use-social-media";

export default function Footer() {
  const { data: socialLinks } = useSocialMedia();
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-accent flex items-center justify-center text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl leading-tight">
                Wealth Consultancy
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the way in global immigration services and international job placement. 
              Your gateway to a brighter future abroad.
            </p>
            <div className="pt-2 text-xs text-gray-500">
              Registration No: 2432210
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold text-accent font-display">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Sharja Free Zone, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="https://wa.me/447342386377" className="hover:text-white transition-colors">
                  +44 7342 386377 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:info.sadiqtrader@gmail.com" className="hover:text-white transition-colors">
                  info.sadiqtrader@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-accent font-display">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="/#jobs" className="hover:text-accent transition-colors">Latest Jobs</a></li>
              <li><a href="/admin" className="hover:text-accent transition-colors">Admin Login</a></li>
            </ul>
            {socialLinks && socialLinks.length > 0 && (
              <div className="pt-4">
                <p className="text-sm text-accent font-semibold mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.platform === 'facebook' ? Facebook : 
                               social.platform === 'instagram' ? Instagram :
                               social.platform === 'x' ? Twitter : null;
                    return Icon ? (
                      <a key={social.id} href={social.url} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-accent transition-colors">
                        <Icon className="w-5 h-5" />
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Wealth Consultancy & Immigration Service LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
