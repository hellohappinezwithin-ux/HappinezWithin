import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { 
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, LogOut, User, Settings } from "lucide-react";
import { useAuthContext } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import logoUrl from '@/assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(true);
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuthContext();
  const { t } = useTranslation();

  const navigation = [
    { name: t('nav.home'), href: "/" },
    { name: t('nav.about'), href: "/about" },
    { name: t('nav.services'), href: "/services" },
    { name: t('nav.events'), href: "/events" },
    { name: t('nav.contact'), href: "/contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="nav-logo">
            {logoLoaded ? (
              <img 
                src={logoUrl} 
                alt="Happinez Within Logo" 
                className="h-12 w-auto object-contain brightness-110 contrast-125 drop-shadow-sm"
                style={{ maxWidth: '200px', minHeight: '48px' }}
                onError={(e) => {
                  console.error('Logo failed to load:', logoUrl);
                  setLogoLoaded(false);
                }}
                onLoad={() => console.log('Logo loaded successfully from:', logoUrl)}
              />
            ) : (
              <div className="h-12 flex items-center px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-lg rounded-lg">
                Happinez Within
              </div>
            )}
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`heading-secondary transition-colors ${
                  isActive(item.href)
                    ? "text-indigo-600 font-semibold"
                    : "text-slate-700 hover:text-indigo-600"
                }`}
                data-testid={`nav-${item.href.replace('/', '')}`}
              >
                {item.name}
              </Link>
            ))}
            
            <LanguageSwitcher />
            
            <Button 
              asChild 
              className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2 rounded-2xl text-sm hover:from-rose-600 hover:to-pink-600 shadow-sm"
              data-testid="nav-register-webinar"
            >
              <Link href="/events">{t('nav.register_webinar')}</Link>
            </Button>
            
            {isAuthenticated ? (
              <div className="flex items-center gap-4">{/* Removed the button from here */}
                
                {user?.isAdmin && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm" data-testid="nav-admin">
                      {t('nav.admin')}
                    </Button>
                  </Link>
                )}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="relative h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 hover:bg-white hover:shadow-sm transition-all p-0" 
                      data-testid="nav-user-menu"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.profileImageUrl || ""} />
                        <AvatarFallback className="bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm">
                          {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        {user?.firstName && (
                          <p className="font-medium">{user.firstName} {user.lastName}</p>
                        )}
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="flex items-center" data-testid="nav-dashboard">
                        <User className="mr-2 h-4 w-4" />
                        {t('nav.dashboard')}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <a href="/api/logout" className="flex items-center" data-testid="nav-logout">
                        <LogOut className="mr-2 h-4 w-4" />
                        {t('nav.logout')}
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button 
                asChild 
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-slate-700 hover:text-indigo-600"
                data-testid="nav-login"
              >
                <a href="/api/login" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="heading-secondary">{t('nav.login')}</span>
                </a>
              </Button>
            )}
            
          </div>
          
          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="md:hidden bg-white/90 backdrop-blur-sm border-slate-200 text-slate-700 hover:bg-white hover:text-slate-900 shadow-sm z-50 p-2" 
                data-testid="nav-mobile-menu"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-l border-slate-200">
              <div className="flex flex-col space-y-3 mt-6 bg-white">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      isActive(item.href)
                        ? "text-rose-600 bg-rose-50 border-l-4 border-rose-500"
                        : "text-slate-700 hover:text-rose-600 hover:bg-slate-50"
                    }`}
                    onClick={() => setIsOpen(false)}
                    data-testid={`nav-mobile-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <Button 
                  asChild 
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600 rounded-lg py-3 text-base font-medium shadow-sm mt-4"
                  data-testid="nav-mobile-register-webinar-always"
                >
                  <Link href="/events" onClick={() => setIsOpen(false)}>{t('nav.register_webinar')}</Link>
                </Button>
                
                {isAuthenticated ? (
                  <div className="pt-4 border-t border-slate-200 bg-slate-50 rounded-lg p-3 mt-4">
                    <div className="flex items-center gap-3 px-3 py-3 bg-white rounded-lg border border-slate-100">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.profileImageUrl || ""} />
                        <AvatarFallback className="bg-rose-500 text-white">
                          {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        {user?.firstName && (
                          <p className="font-medium text-sm text-slate-800">{user.firstName} {user.lastName}</p>
                        )}
                        <p className="text-xs text-slate-500 truncate">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    
                    <Link
                      href="/dashboard"
                      className="block px-4 py-3 mt-2 rounded-lg text-base font-medium text-slate-700 hover:text-rose-600 hover:bg-white transition-all"
                      onClick={() => setIsOpen(false)}
                      data-testid="nav-mobile-dashboard"
                    >
                      {t('nav.dashboard')}
                    </Link>
                    
                    {user?.isAdmin && (
                      <Link
                        href="/admin"
                        className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-rose-600 hover:bg-white transition-all"
                        onClick={() => setIsOpen(false)}
                        data-testid="nav-mobile-admin"
                      >
                        {t('nav.admin')}
                      </Link>
                    )}
                    
                    <a
                      href="/api/logout"
                      className="block px-4 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-red-600 hover:bg-red-50 transition-all"
                      data-testid="nav-mobile-logout"
                    >
                      {t('nav.logout')}
                    </a>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-slate-200 bg-slate-50 rounded-lg p-4 mt-4">{/* Removed duplicate register button */}
                    <div className="space-y-3">
                      <Button 
                        asChild 
                        variant="outline"
                        className="w-full bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-rose-600 rounded-lg py-3 text-base font-medium"
                        data-testid="nav-mobile-login"
                      >
                        <a href="/api/login" className="flex items-center justify-center gap-2">
                          <User className="h-4 w-4" />
                          {t('nav.login')}
                        </a>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
