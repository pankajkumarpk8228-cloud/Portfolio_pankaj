import { Link } from 'wouter';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { socialLinks } from '@/lib/data';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

const socialIcons = [
  { href: socialLinks.github, icon: Github, label: 'GitHub' },
  { href: socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: socialLinks.twitter, icon: Twitter, label: 'Twitter' },
  { href: socialLinks.email, icon: Mail, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/50" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="space-y-4">
            <Link 
              href="/"
              className="font-mono text-xl font-bold text-neon-cyan neon-glow-cyan inline-block"
              data-testid="link-footer-logo"
            >
              &lt;PK /&gt;
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Building exceptional digital experiences with modern web technologies.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm uppercase tracking-wider text-neon-lime">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  data-testid={`link-footer-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm uppercase tracking-wider text-neon-lime">
              Connect
            </h3>
            <div className="flex items-center gap-4">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-neon-cyan hover:scale-110 transition-all"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-muted-foreground font-mono text-xs">
            &copy; {new Date().getFullYear()} Pankaj Kumar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
