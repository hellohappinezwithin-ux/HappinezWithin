import { Link } from "wouter";
import { FaInstagram, FaFacebook, FaYoutube, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SiLinktree } from 'react-icons/si';
import logoUrl from '@assets/FEVIKON_1758093170270.png';

export default function Footer() {
  return (
    <footer className="glass-footer py-20">
      <div className="max-w-7xl mx-auto px-10 lg:px-16">
        <div className="grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={logoUrl} 
                alt="Happinez Within Logo" 
                className="footer-logo h-10 w-auto object-contain brightness-110 contrast-110"
                style={{ maxWidth: '120px', maxHeight: '40px' }}
              />
            </div>
            <p className="text-body text-slate-300 mb-8 max-w-md leading-relaxed">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential.
            </p>
            <div className="flex gap-6">
              <a 
                href="https://www.instagram.com/happinezz_within/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-all duration-300"
                data-testid="footer-instagram"
              >
                <FaInstagram className="h-6 w-6" />
              </a>
              <a 
                href="https://www.facebook.com/happinezwithin/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-all duration-300"
                data-testid="footer-facebook"
              >
                <FaFacebook className="h-6 w-6" />
              </a>
              <a 
                href="https://www.youtube.com/@Happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-all duration-300"
                data-testid="footer-youtube"
              >
                <FaYoutube className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/company/happinez-within/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-all duration-300"
                data-testid="footer-linkedin"
              >
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a 
                href="https://linktr.ee/happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition-all duration-300"
                data-testid="footer-linktree"
              >
                <SiLinktree className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="heading-secondary text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-about">
                  About Tushar
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-events">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="heading-secondary text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:happinezwithin@gmail.com" className="text-body flex items-center text-slate-300 hover:text-white transition-colors" data-testid="footer-email">
                  <FaEnvelope className="h-4 w-4 mr-4" />
                  happinezwithin@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="text-body flex items-center text-slate-300 hover:text-white transition-colors" data-testid="footer-phone">
                  <FaPhone className="h-4 w-4 mr-4" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="tel:+14705018240" className="text-body flex items-center text-slate-300 hover:text-white transition-colors" data-testid="footer-phone-us">
                  <FaPhone className="h-4 w-4 mr-4" />
                  +1 (470) 501-8240
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-6">
            <Link href="/privacy-policy" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-slate-500">|</span>
            <Link href="/refund-policy" className="text-body text-slate-300 hover:text-white transition-colors" data-testid="footer-refund">
              Refund Policy
            </Link>
          </div>
          <p className="text-body text-slate-400">&copy; 2025 Happinez Within. All rights reserved. | Designed with ❤️ for transformation and healing.</p>
        </div>
      </div>
    </footer>
  );
}
