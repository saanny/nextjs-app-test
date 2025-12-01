import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'Frequenty Asked Questions',
    description: 'Browse our list of frequently asked questions for requesting a personal loan online at BlankTemplate.com',
};

export default function FAQ() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="text-center">Frequenty Asked <strong>Questions</strong></h1>
                </div>
            </section>

            <section>
                <div className="container">

                    <div className="mb-8">
                        <div className="accordion_container mb-4">

                            <div className="accordion_item">
                                <div className="accordion_header">What is a Personal Loan?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">It is a form of longer-duration funding that is paid back over time. Personal loans usually total less than $5,000. This type of funding usually includes interest and other fees which are determined by the provider.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">What fees does BlankTemplate.com charge?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">Our loan request process is offered to the customer as a free service.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">How much can I request through this site?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">You can use our form to request up to $5,000.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">How do I request a personal loan online?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">Click the “GET STARTED” button at the top of the page to access our online form. After you fill out and submit the short and secure form, we will attempt to connect you with a funding source or funding partner.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">What is required to receive a personal loan?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">We are not a loan provider. If we connect you with a provider, they will likely have requirements that you will need to meet. These may include being actively employed or having a regular income, being at least 18 years old, and having an open bank account. They may have additional requirements.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">Can I get a Personal Loan if I have bad credit?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">Having bad credit may not automatically disqualify you for a personal loan, but it will make it more difficult to find one.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">How long does it take to see my results?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">After submitting your form, you should see your on-screen results within a few minutes.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">When will I receive my loan amount?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">If you are approved for a loan, you may receive your funding in as soon as one business day.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">After I am approved, what do I need to do to receive my money?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">Your loan provider will likely send your funds directly to your personal bank account.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">Why does your form ask for my personal information?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">Our partners require your personal information. Your data is kept safe during the entire loan request process.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">How do I pay off my loan amount?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">This is a question for your loan provider. It is our job to try to connect you with a funding source. Once you find a provider, they will likely provide you with this information.</p>
                                </div>
                            </div>

                            <div className="accordion_item">
                                <div className="accordion_header">How secure is my personal information?</div>
                                <div className="accordion_body">
                                    <p className="mb-0">We use the latest digital security technology to make sure that your data stays safe.</p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            <CTASection />
        </>
    );
}
