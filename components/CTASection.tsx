import Link from 'next/link';

export default function CTASection() {
    return (
        <section className="block_pre_footer py-8">
            <div className="container">
                <div className="text-center">
                    <h2 className="mb-6">Our Loan Request is <strong>Quick and Easy</strong></h2>
                    <Link className="cta_btn text-decoration-none" href="/apply-now">Start loan request</Link>
                </div>
            </div>
        </section>
    );
}
