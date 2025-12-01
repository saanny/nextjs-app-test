"use client";
import Link from 'next/link';
import { useState } from 'react';
import { siteConfig } from '@/lib/config';

export default function Footer() {
    const [isDisclosureOpen, setIsDisclosureOpen] = useState(false);
    const year = new Date().getFullYear();

    return (
        <>
            <footer className="pt-7 pb-3 text-center text-md-start">
                <div className="container">
                    <div className="row mb-2 mb-sm-3">
                        <div className="col-12 col-md-3 my-3"><img src="/assets/images/legal/legal-consumer-notice.svg?v=3" className="img-responsive w-100" alt="Consumer Notice" /> </div>
                        <div className="col-12 col-md-3 my-3"><img src="/assets/images/legal/legal-not-a-lender-notice.svg" className="img-responsive w-100" alt="Not a Lender" /></div>
                        <div className="col-12 col-md-3 my-3"><img src="/assets/images/legal/legal-availability.svg" className="img-responsive w-100" alt="Availability" /></div>
                        <div className="col-12 col-md-3 my-3"><img src="/assets/images/legal/legal-credit-implication.svg" className="img-responsive w-100" alt="Credit Implication" /></div>
                    </div>

                    <div className="d-flex justify-content-center mb-5 flex-column flex-md-row">
                        Prefer to call? <a className="ms-md-2 mb-3 mb-md-0" href={`tel:${siteConfig.disclosurePhone}`}><strong>{siteConfig.disclosurePhone}</strong></a>
                        <span className="mx-3 d-none d-md-block">|</span>
                        <a className="disclosure_popup_show" href="#" onClick={(e) => { e.preventDefault(); setIsDisclosureOpen(true); }}><strong>Advertiser Disclosure</strong></a>
                    </div>

                    <hr className="mb-5" />

                    <ul className="nav d-flex nav-bottom mb-5 justify-content-center align-items-center flex-column flex-md-row">
                        <li><Link className="nav-item text-white" href="/e-consent">E-Consent</Link></li>
                        <li><Link className="nav-item text-white" href="/fine-print">Legal Disclaimers</Link></li>
                        <li><Link className="nav-item text-white" href="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link className="nav-item text-white" href="/terms-of-use">Terms & Conditions</Link></li>
                        <li><Link className="nav-item text-white" href="/responsible-lending-policy">Responsible Lending & Marketing</Link></li>
                        <li><Link className="nav-item text-white" href="/about-us">About</Link></li>
                        <li><Link className="nav-item text-white" href="/contact">Contact</Link></li>
                        <li><Link className="nav-item text-white" href="/unsubscribe">Unsubscribe</Link></li>
                    </ul>

                    <div className={`disclosure_popup ${isDisclosureOpen ? 'active' : ''}`}>
                        <div className="disclosure_popup_container">
                            <span className="disclosure_popup_close" onClick={() => setIsDisclosureOpen(false)}><svg width="25" height="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><path fill="#000" strokeWidth="3" d="M9.016,40.837c0.195,0.195,0.451,0.292,0.707,0.292c0.256,0,0.512-0.098,0.708-0.293l14.292-14.309 l14.292,14.309c0.195,0.196,0.451,0.293,0.708,0.293c0.256,0,0.512-0.098,0.707-0.292c0.391-0.39,0.391-1.023,0.001-1.414 L26.153,25.129L40.43,10.836c0.39-0.391,0.39-1.024-0.001-1.414c-0.392-0.391-1.024-0.391-1.414,0.001L24.722,23.732L10.43,9.423 c-0.391-0.391-1.024-0.391-1.414-0.001c-0.391,0.39-0.391,1.023-0.001,1.414l14.276,14.293L9.015,39.423 C8.625,39.813,8.625,40.447,9.016,40.837z"></path></svg></span>
                            <div className="disclosure_popup_header">Advertiser Disclosure</div>
                            <p className="disclosure_popup_text">The offers that appear on {siteConfig.name} are from companies from which {siteConfig.name} receives compensation. {siteConfig.name} does not make loan offers, but instead pairs potential borrowers with lenders and lending partners. We are not a lender, do not make credit decisions, broker loans, or make short-term cash loans. We also do not charge fees to potential borrowers for our services and do not represent or endorse any particular participating lender or lending partner, service, or product. Submitting a request allows us to refer you to third party lenders and lending partners and does not constitute approval for a loan.</p>
                        </div>
                    </div>

                    <div className="d-flex justify-content-center mb-5 mb-sm-4 logo_text"><img src="/assets/images/logo_light.svg" alt={siteConfig.name} />{siteConfig.logoName}</div>

                    <p className="mb-4 text-center">&copy; 2015 - {year} <Link className="text-decoration-none footer_link" href="/">{siteConfig.name}</Link>. All Rights Reserved.</p>
                </div>
            </footer>
            <svg style={{ visibility: 'hidden', position: 'absolute' }} width="0" height="0" xmlns="http://www.w3.org/2000/svg" version="1.1"><defs><filter id="round_corners"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" /><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" /><feComposite in="SourceGraphic" in2="goo" operator="atop" /></filter></defs></svg>
            <svg style={{ visibility: 'hidden', position: 'absolute' }} width="0" height="0" xmlns="http://www.w3.org/2000/svg" version="1.1"><defs><filter id="round_corners_mobile"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" /><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" /><feComposite in="SourceGraphic" in2="goo" operator="atop" /></filter></defs></svg>
        </>
    );
}
