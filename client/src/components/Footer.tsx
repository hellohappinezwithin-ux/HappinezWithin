import { Link } from "wouter";
import { FaInstagram, FaFacebook, FaYoutube, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SiLinktree } from 'react-icons/si';
import logoUrl from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logoUrl} 
                alt="Happinez Within Logo" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg transition-all duration-300"
                data-testid="footer-instagram"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.facebook.com/happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:shadow-lg transition-all duration-300"
                data-testid="footer-facebook"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.youtube.com/@happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-red-600 text-white hover:shadow-lg transition-all duration-300"
                data-testid="footer-youtube"
              >
                <FaYoutube className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-700 text-white hover:shadow-lg transition-all duration-300"
                data-testid="footer-linkedin"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://linktr.ee/happinezwithin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-green-600 text-white hover:shadow-lg transition-all duration-300"
                data-testid="footer-linktree"
              >
                <SiLinktree className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors" data-testid="footer-about">
                  About Tushar
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors" data-testid="footer-services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-primary transition-colors" data-testid="footer-events">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="hover:text-primary transition-colors" data-testid="footer-certificates">
                  Certificates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors" data-testid="footer-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="mailto:happinezwithin@gmail.com" className="flex items-center hover:text-primary transition-colors" data-testid="footer-email">
                  <FaEnvelope className="h-4 w-4 mr-3" />
                  happinezwithin@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center hover:text-primary transition-colors" data-testid="footer-phone">
                  <FaPhone className="h-4 w-4 mr-3" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="tel:+14705018240" className="flex items-center hover:text-primary transition-colors" data-testid="footer-phone-us">
                  <FaPhone className="h-4 w-4 mr-3" />
                  +1 (470) 501-8240
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline">|</span>
            <Link href="/refund-policy" className="hover:text-primary transition-colors" data-testid="footer-refund">
              Refund Policy
            </Link>
          </div>
          <p>&copy; 2025 Happinez Within. All rights reserved. | Designed with ❤️ for transformation and healing.</p>
        </div>
      </div>
    </footer>
  );
}
