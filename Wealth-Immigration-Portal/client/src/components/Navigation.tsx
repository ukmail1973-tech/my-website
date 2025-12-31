import { Link } from "wouter";
import { Menu, X, Briefcase, LogIn } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Jobs", href: "/#jobs" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-accent">
                <Briefcase className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl md:text-2xl text-primary leading-tight">
                Wealth Consultancy
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            
            <Button asChild variant="default" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 gap-2">
              <Link href="/admin-login">
                <LogIn className="w-4 h-4" />
                Admin Login
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              <Link 
                href="/admin-login" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-left px-3 py-3 font-medium text-primary hover:bg-gray-50 flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
