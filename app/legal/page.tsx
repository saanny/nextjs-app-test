import { Metadata } from 'next';
import Link from 'next/link';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'Legal Pages for BlankTemplate.com',
    description: 'View our Privacy Policy and terms of site use by clicking on the links below.',
};

export default function Legal() {
    return (
        <>
            <section className="first_element_top_padding mb-7">
                <div className="container pt-5">
                    <h1 className="mb-5">Legal Pages for <strong>BlankTemplate.com</strong></h1>
                    <div className="big_text">
                        <p>View our Privacy Policy and terms of site use by clicking on the links below.</p>

                        <h3><Link className="regular text-decoration-none" href="/privacy-policy" rel="nofollow"><strong>Privacy Policy</strong></Link></h3>
                        <p className="mb-4">
                            This Privacy Policy (also referred to as &ldquo;Policy&rdquo;) applies to BlankTemplate.com (also referred to as &ldquo;Company,&rdquo; &ldquo;Site,&rdquo; &ldquo;we,&rdquo; and &ldquo;our&rdquo;).&nbsp; It notifies You (&ldquo;You&rdquo;), as the site user, about our services, how we collect, use, and share your information.
                            <br />
                            <Link href="/privacy-policy" rel="nofollow">Read more &gt;</Link>
                        </p>

                        <h3><Link className="regular text-decoration-none" href="/e-consent" rel="nofollow"><strong>E-Consent</strong></Link></h3>
                        <p className="mb-4">
                            You are submitting a request to be connected with one of our third party lenders. To offer you a loan, one or more of the third party lenders in our network of lenders need your consent to use and accept electronic signatures, records, legal disclosures, and other communications (“E-Consent”).
                            <br />
                            <Link href="/e-consent" rel="nofollow">Read more &gt;</Link>
                        </p>

                        <h3><Link className="regular text-decoration-none" href="/fine-print" rel="nofollow"><strong>Legal Disclaimers</strong></Link></h3>
                        <p className="mb-4">
                            Loans from third-party lenders are meant to provide temporary relief for financial needs and are not intended as long-term financial solutions. Consumers who have credit problems or who are facing debt should seek professional debt and credit counseling.
                            <br />
                            <Link href="/fine-print" rel="nofollow">Read more &gt;</Link>
                        </p>

                        <h3><Link className="regular text-decoration-none" href="/terms-of-use" rel="nofollow"><strong>Terms and Conditions</strong></Link></h3>
                        <p className="mb-4">
                            Use of this Site constitutes acknowledgement that You have read, understand, and agree to the owner of this website&rsquo;s Terms &amp; Conditions and Privacy Policy. These Terms &amp; Conditions apply to BlankTemplate.com (also referred to as &ldquo;Company&rdquo; or &ldquo;Site&rdquo;).
                            <br />
                            <Link href="/terms-of-use" rel="nofollow">Read more &gt;</Link>
                        </p>

                        <h3><Link className="regular text-decoration-none" href="/responsible-lending-policy" rel="nofollow"><strong>Responsible Lending and Marketing</strong></Link></h3>
                        <p className="mb-4">
                            BlankTemplate.com is dedicated to working with responsible finance providers that prohibit abusive, misleading or fraudulent lending practices. At BlankTemplate.com, we try to connect you with a lender that can offer you a shorter-duration loan.
                            <br />
                            <Link href="/responsible-lending-policy" rel="nofollow">Read more &gt;</Link>
                        </p>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
