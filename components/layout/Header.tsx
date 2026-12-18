'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import MainNav from './MainNav';
import MobileMenu from './MobileMenu';
import LocaleSwitcher from './LocaleSwitcher';
import { useMobileMenu } from '@/components/context/MobileMenuContext';
import { useTranslations } from 'next-intl';

export default function Header({ locale }: { locale: string }) {
  const { isOpen: mobileMenuOpen, setOpen: setMobileMenuOpen } = useMobileMenu();
  const t = useTranslations('nav');

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 backdrop-blur-sm bg-[#EDEDED] ${mobileMenuOpen ? 'z-[10000]' : 'z-50'}`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between h-20 min-w-0 gap-3">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center min-h-11 min-w-0 shrink" aria-label="Flow Productions">
              <Image
                src="/Logotipo/Logo Preto-01.png"
                alt=""
                width={160}
                height={40}
                sizes="(max-width: 639px) 42vw, 160px"
                className="h-10 w-auto max-w-[42vw] sm:max-w-none"
              />
            </Link>

          {/* Center Navigation + CTA + Locale - Desktop */}
          <div className="hidden nav:flex items-center gap-6">
            <MainNav />
            <LocaleSwitcher locale={locale} />
            <Link
              href="/contactos"
              className="inline-flex items-center min-h-11 px-6 border-2 border-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition-colors"
            >
              Flow With Us
            </Link>
          </div>

            {/* Mobile: Locale + Hamburger */}
            <div className="flex nav:hidden items-center gap-3">
              <LocaleSwitcher locale={locale} />
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? t('closeMenu') : t('openMenu')}
                aria-expanded={mobileMenuOpen}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-blur stacking context doesn't trap the overlay */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} locale={locale} />
    </>
  );
}
