'use client';

import Link from 'next/link';
import React from 'react';
import { createPortal } from 'react-dom';

import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { cn } from '@/lib/utils';

const navLinks = [
  {
    label: 'Artists',
    href: '/artists',
  },
  {
    label: 'Events',
    href: '/events',
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
  {
    label: 'About',
    href: '/about',
  },
];

type HeaderProps = {
  variant?: 'fixed' | 'overlay';
};

export function Header({ variant = 'fixed' }: HeaderProps) {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(variant === 'overlay' ? 50 : 10);
  const isOverlay = variant === 'overlay';

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        isOverlay ? 'header-overlay' : 'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-300',
        !isOverlay && (scrolled ? 'border-white/10 bg-black/60 backdrop-blur-xl' : 'bg-transparent'),
        isOverlay && scrolled && 'scrolled',
      )}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 text-white transition-colors duration-500">
        <Link href="/" className="rounded-md p-2 hover:bg-white/10" aria-label="SoW home">
          <span className="text-lg font-semibold uppercase tracking-[0.4em] text-white">SoW</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className={buttonVariants({
                variant: 'ghost',
                className: 'text-white hover:bg-white/10 hover:text-orange-200',
              })}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Button variant="outline" asChild className="border-white/40 text-white hover:bg-white/10">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="bg-orange-500 text-white hover:bg-orange-400">
            <Link href="/submit-event">Get Started</Link>
          </Button>
        </div>

        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen((prev) => !prev)}
          className="text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuToggleIcon open={open} className="size-5" duration={300} />
        </Button>
      </nav>

      <MobileMenu open={open} className="flex flex-col justify-between gap-4 px-6 pb-6 pt-4 text-white">
        <div className="grid gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className={buttonVariants({
                variant: 'ghost',
                className: 'justify-start text-white hover:bg-white/10',
              })}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Button variant="outline" className="w-full border-white/40 bg-transparent text-white" asChild>
            <Link href="/login" onClick={() => setOpen(false)}>
              Sign In
            </Link>
          </Button>
          <Button className="w-full bg-orange-500 text-white hover:bg-orange-400" asChild>
            <Link href="/submit-event" onClick={() => setOpen(false)}>
              Get Started
            </Link>
          </Button>
        </div>
      </MobileMenu>
    </header>
  );
}

type MobileMenuProps = React.ComponentProps<'div'> & {
  open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  if (!open || typeof window === 'undefined') return null;

  return createPortal(
    <div
      id="mobile-menu"
      className={cn(
        'fixed top-0 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y border-white/10 bg-[#050505]/95 backdrop-blur-lg md:hidden',
      )}
    >
      <div
        data-slot={open ? 'open' : 'closed'}
        className={cn(
          'size-full p-4 data-[slot=open]:animate-in data-[slot=open]:zoom-in-97',
          'ease-out',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

