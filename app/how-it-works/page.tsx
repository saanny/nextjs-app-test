import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'How it works',
    description: 'At BlankTemplate.com, we try to pair you with an affiliate lender that can offer you a loan. Our secure process is designed to be quick and simple. With our streamlined process, you could receive your money as soon as the next business day.',
};

export default function HowItWorks() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-5 text-center"><strong>How It Works</strong></h1>
                    <p>At BlankTemplate.com, we try to pair you with an affiliate lender or lending partner that can offer you a loan. Our secure process is designed to be quick and simple. With our streamlined process, you could receive your money as soon as the next business day.</p>
                    <p>Our request process is simple, as well as secure. Just fill in our short form and provide some basic personal, banking, and income information. We also ask the reason for your loan, how much money you need, and your credit type.</p>
                    <p>A short period of time after your request is submitted, you will learn whether or not you have been paired with one of our affiliate lenders or lending partners. If your request is accepted, you will be presented with a loan agreement, which will disclose the terms of the loan – interest rates, applicable fees, the total amount you will need to repay, and the timeframe for repayment. Be sure to read the agreement completely before signing it and accepting the loan.</p>
                    <p>Then, as soon as the next business day, your funds will be deposited into your personal bank account.</p>
                </div>
            </section>

            <section className="mb-8">
                <div className="container container_crooked_bottom">
                    <div className="block_crooked_bottom">
                        <h2 className="header_with_play_icon mb-5">BlankTemplate.com <strong>Requirements</strong></h2>
                        <p className="mb-5 mb-lg-5">We accept requests from people with a wide range of credit scores, but there are still some basic requirements for completing the request process (meeting these requirements does not guarantee approval for a loan):</p>
                        <div className="row gy-4">
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">You must be <strong>18 years of age or older.</strong></div>
                            </div>
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">You must possess a valid <strong>Social Security number.</strong></div>
                            </div>
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">You must be a <strong>U.S. citizen or legal resident.</strong></div>
                            </div>
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">You should be able to provide <strong>proof of income</strong> by demonstrating full-time employment, self-employment, Social Security benefits, or regular disability benefits. A pay stub or other form of income verification may be requested by the lender or lending partner.</div>
                            </div>
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">Since the majority of lenders will deposit your funds directly into your account, you must have a <strong>personal bank account.</strong></div>
                            </div>
                            <div className="col-lg-12">
                                <div className="block_with_checkmark">Lenders may require you to show <strong>proof of previous financial responsibility.</strong> Eligibility may depend on several factors, including: recent or active bankruptcies, a pattern of late payments, outstanding accounts that are more than 60 days overdue, debts that cannot be repaid by your current income, and recently charged-off accounts.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-8">
                <div className="container pt-5">
                    <h1 className="mb-5 text-center"><strong>What is a Personal Installment Loan?</strong></h1>
                    <p>At BlankTemplate.com, we try to connect you with a lender or lending partner that offers personal installment loans. This is a type of loan that’s repaid over time. You can request a personal loan for $100 to $5,000. We will not charge you a fee for submitting a request through our site.</p>
                    <p>We are not a lender. It is our job to try to pair you with a lender or lending partner from our network of loan providers.</p>
                    <p>Requesting a Personal Installment loan is simple and easy. All you need to do is submit your basic personal and financial information through our secure request form. A lender may then make you an offer that may suit your personal financial needs. The lender may also provide you with a loan agreement for you to review and sign. Be sure to completely review the agreement and all of the lender’s terms (rates, fees, repayment terms, etc.) before you sign the agreement. Once the agreement has been signed, your money can be deposited into your personal bank account as soon as the next business day.</p>
                    <p>The availability of Personal Installment loans depends on the regulations in the state where you reside. If available, the amount of your loan and its rates and fees is based on your state of residence.</p>
                    <p>To better understand the financial implications of the interest and finance charges associated with a personal loan, if you were to borrow a $5,000 loan with a 24-month term at 35.99% APR, your monthly payment would be approximately $295.21. The total repayment amount over the course of the loan would be about $7,085.05.</p>
                </div>
            </section>

            <CTASection />
        </>
    );
}
