import { Metadata } from 'next';
import Link from 'next/link';
import ShortForm from '@/components/ShortForm';

export const metadata: Metadata = {
    title: 'About Us',
    description: 'With our convenient online request process, we make it simple for you to request a personal loan. Learn more about BlankTemplate.com right here!',
};

export default function AboutUs() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-5 text-center">About <strong>BlankTemplate.com</strong></h1>
                    <p>At BlankTemplate.com, we help people find the loans they need. Just fill out our free, simple, and secure request form, and you can request a loan from $100 to $5,000. Our network of reliable affiliate lenders and lending partners can help you find the money you need to pay medical costs, repair your automobile, fund your dream vacation, or finance your next home improvement project.</p>
                    <p>Our streamlined online process makes it quick and easy to get paired with a loan provider. You can request a loan through your computer, smartphone, or tablet. BlankTemplate.com is not a lending site and we make no loans, but we try to find you a reputable lender or lending partner.</p>
                    <p>For an example of the total amount a customer might pay for a loan, if you were to borrow a $5,000 loan with a 24-month term at 35.99% APR, your monthly payment would be approximately $295.21. The total repayment amount over the course of the loan would be about $7,085.05.</p>

                </div>
            </section>

            <section className="bkg-dark py-7 mb-8">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-7 pe-xl-5 mb-5 mb-xl-0 d-flex flex-column justify-content-center">
                            <h2 className="mb-4 mb-xl-5 text-white text-center text-xl-start">What Do <strong>We Do?</strong></h2>
                            <p className="text-white text-center text-xl-start">With our convenient online <Link className="text-white" href="/apply-now">request process</Link>, we make it simple for you to find a personal loan provider. After you fill out and submit our form, and assuming you meet a few basic requirements, we begin the process of pairing you with one of our affiliate lenders or lending partners.</p>
                            <p className="text-white text-center text-xl-start">If you’re paired with a lender or lending partner, you will be redirected to their site where you will find the details of your loan. Our lending partners may ask for additional information before the agreement is finalized. Follow their instructions, read your loan agreement fully, and be sure that you understand the terms. If you agree to the terms of your loan and sign the agreement, your money may be deposited into your bank account as soon as the following business day.</p>
                            <p className="mb-0 text-white text-center text-xl-start">With our service, your request is presented to reputable loan providers. Finding a loan through BlankTemplate.com’s loan pairing service is a fast and convenient process. There’s no need to fear hidden fees and charges for our service – it’s always free. Start the process now and get one step closer to your money.</p>
                        </div>
                        <div className="col-xl-5">
                            <div className="bkg-main-dark-accent br-20 p-4">
                                <h2 className="bkg-main-dark-accent mb-4 text-white text-center">Request <strong>Now!</strong></h2>
                                <ShortForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-8">
                <div className="container">
                    <div className="row gy-4 gx-lg-5">

                        <div className="col-lg-4">
                            <div className="d-flex flex-column align-items-center">
                                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="66" height="64" fill="none"><circle cx="33" cy="32" r="32" fill="#e2e7fb" /><path d="M47 47.001H18a1 1 0 0 1-1-1v-22a1 1 0 0 1 1-1h29a1 1 0 0 1 1 1v22a1 1 0 0 1-1 1z" fill="#fff" stroke="#23233f" strokeWidth="2" strokeLinejoin="round" /><path fillRule="evenodd" d="M32.5 29a1.5 1.5 0 0 0-1.5 1.5v2.756c-1.748.618-3 2.285-3 4.244a4.5 4.5 0 1 0 9 0c0-1.959-1.252-3.626-3-4.244V30.5a1.5 1.5 0 0 0-1.5-1.5z" fill="#23233f" /><path d="M40 20a8 8 0 1 0-16 0" stroke="#23233f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                                <h4 className="benefits_text text-center mb-0"><strong>Safe & Secure</strong> Online Form</h4>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="d-flex flex-column align-items-center">
                                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none"><circle cx="32" cy="32" r="32" fill="#e2e7fb" /><g stroke="#23233f" strokeWidth="2"><path d="M28.431 17.859a17.86 17.86 0 0 1 4.046-.462c9.832 0 17.802 7.97 17.802 17.802S42.308 53 32.476 53s-17.802-7.97-17.802-17.802a17.72 17.72 0 0 1 3.151-10.115c1.131-1.636 2.53-3.073 4.132-4.248m5.774-11.746h4.747m4.747 0h-4.747m0 0v8.307m11.865 3.561l2.374-2.967" strokeLinecap="round" strokeLinejoin="round" /><circle cx="32.478" cy="35.198" r="11.868" fill="#fff" strokeLinejoin="round" /><path d="M35.64 32.532v-.371a2 2 0 0 0-2-2h-1.538a2 2 0 0 0-2 2v.533a2 2 0 0 0 1.558 1.95l2.422.549a2 2 0 0 1 1.558 1.951v.735a2 2 0 0 1-2 2h-1.538a2 2 0 0 1-2-2v-.573m2.767-9.229v1.851m.231 9.949v1.851" strokeLinejoin="round" strokeLinecap="round" /></g></svg></div>
                                <h4 className="benefits_text text-center mb-0">Request a Loan <strong>in Minutes</strong></h4>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="d-flex flex-column align-items-center">
                                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="66" height="64" fill="none"><circle cx="33" cy="32" r="32" fill="#e2e7fb" /><path d="M15 43a1 1 0 0 0 1 1h33a1 1 0 0 0 1-1V18a1 1 0 0 0-1-1H15" fill="#fff" /><g stroke="#23233f" strokeWidth="2"><g strokeLinecap="round" strokeLinejoin="round"><path d="M15 17h34a1 1 0 0 1 1 1v25a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V17zm0 0h4.043" /><path d="M23.537 17H49a1 1 0 0 1 1 1v25a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V18a1 1 0 0 1 1-1h3.108M27 51h12" /><path d="M30 45v5m6-5v5" /></g><ellipse cx="32.365" cy="31.039" rx="8.334" ry="8.329" fill="#23233f" strokeLinejoin="round" /></g><path d="M28.265 30.335l3.387 3.387 5.081-5.081" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                                <h4 className="benefits_text text-center mb-0">Pay Your Loan <strong>Over Time</strong></h4>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
