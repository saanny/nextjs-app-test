"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { siteConfig } from '@/lib/config';

export default function Header() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header>
            <div className="container">
                <div className="main_menu d-flex justify-content-between align-items-center">
                    <div className="main_logo">
                        <Link href="/" className="logo_text">
                            <img src="/assets/images/logo_light.svg" alt={siteConfig.name} />
                            {siteConfig.logoName}
                        </Link>
                    </div>

                    <div
                        className={`d-flex d-lg-none navbar_mobile_open align-items-center ${isMobileMenuOpen ? 'mob_nav_hide' : ''}`}
                        onClick={toggleMenu}
                    >
                        <div className="d-none d-sm-block me-4">
                            <Link className="nav-item navbar_item_special mb-0" href="/apply-now">Get Started</Link>
                        </div>
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3L32 3" stroke="white" strokeWidth="2" /><path d="M0 15L32 15" stroke="white" strokeWidth="2" /><path d="M0 28L32 28" stroke="white" strokeWidth="2" /></svg>
                    </div>

                    <div
                        className={`d-block d-lg-none navbar_mobile_close ${!isMobileMenuOpen ? 'mob_nav_hide' : ''}`}
                        onClick={toggleMenu}
                    >
                        <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_61_2274)"><path d="M1 1.12573L30.9998 31.1255" stroke="white" strokeWidth="2" /><path d="M1 31.0999L30.9998 1.1001" stroke="white" strokeWidth="2" /></g><defs><clipPath id="clip0_61_2274"><rect width="32" height="32" fill="white" transform="translate(0 0.105225)" /></clipPath></defs></svg>
                    </div>

                    <nav className={`header_menu ${isMobileMenuOpen ? 'active' : ''}`}>
                        <ul className="nav d-flex align-items-lg-center mb-0">

                            <li><Link className={`nav-item ${['/personal-loans', '/personal-loans/excellent-credit', '/personal-loans/good-credit', '/personal-loans/fair-credit', '/personal-loans/bad-credit'].includes(pathname) ? 'active' : ''}`} href="/personal-loans">Personal Loans</Link></li>
                            <li><Link className={`nav-item ${pathname === '/about-us' ? 'active' : ''}`} href="/about-us">About Us</Link></li>
                            <li><Link className={`nav-item ${pathname === '/how-it-works' ? 'active' : ''} mb-4 mb-lg-0`} href="/how-it-works">How It Works</Link></li>

                            <div className="d-flex flex-column-reverse flex-lg-row justify-content-center align-items-center">
                                <li className="navbar_item_special_container"><Link className="nav-item navbar_item_special" href="/apply-now">Get Started</Link></li>
                            </div>

                        </ul>
                    </nav>

                </div>
            </div>
        </header>
    );
}
