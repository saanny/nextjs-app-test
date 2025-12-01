import { Metadata } from 'next';
import Link from 'next/link';
import ShortForm from '@/components/ShortForm';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'Personal Loans Online for Good and Bad Credit - BlankTemplate.com',
    description: 'Request an online personal loan through BlankTemplate.com for any reason up to $5,000. Take advantage of our network of reliable lenders. Request your loan online now!',
};

export default function PersonalLoans() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-5 text-center">Online <strong>Personal Loans</strong></h1>
                    <p>Maybe it’s a surprise medical bill. It could be an emergency car repair. Or, it might be something as simple as a home improvement project. Whatever the unexpected expense or other financial need, BlankTemplate.com can help you find a personal loan provider.</p>
                    <p>Our secure process is designed to be quick and simple. By taking advantage of our network of reliable affiliate lenders and lending partners, you may be eligible for as much as $5,000. You could receive your loan as soon as the next business day.</p>
                </div>
            </section>

            <section className="bkg-dark py-7 mb-8">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-7 pe-xl-5 mb-5 mb-xl-0 d-flex flex-column justify-content-center">
                            <h2 className="mb-4 mb-xl-5 text-center text-xl-start">What is a <strong>Personal Loan?</strong></h2>
                            <p className="text-white text-center text-xl-start">A Personal Loan is an installment loan that’s repaid over a period of time. At BlankTemplate.com, you can request a personal loan from $1,000 to $5,000. The amount you are eligible for depends on a number of factors, like your credit type, the laws in your state governing personal loans, and the amount that a lender or lending partner is able to lend.</p>
                            <p className="mb-0 text-white text-center text-xl-start">You can take out a loan for almost any reason. Loans can be secured or unsecured. Lenders or lending partners may let you set up automatic withdrawals, so you never have to worry about writing a check. BlankTemplate.com is not a lender. We try to pair you with a loan provider. Please visit our <Link className="text-white" href="/how-it-works">How It Works</Link> page to learn more.</p>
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
                    <h2 className="mb-5 text-center">Our <strong>Simple, Streamlined Process</strong></h2>
                    <p>If you’ve ever considered a loan, you may have felt overwhelmed about choosing the right lender and loan type. At BlankTemplate.com, our streamlined process makes requesting a personal loan as simple as completing our online form. We’re ready to try to help you find a lender or lending partner.</p>
                    <p className="pb-4">If you have any questions about the process, contact our <Link href="/contact">customer service team</Link>.</p>
                    <div className="row g-4">
                        <div className="col-12 col-md-6 col-xl-3">
                            <Link className="block_with_shadow p-4 text-decoration-none d-flex align-items-center regular" href="/personal-loans/excellent-credit">
                                <span className="score_image"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z" /></svg></span>
                                <div>
                                    <h5 className="score_header mb-0"><strong>Excellent Credit</strong></h5>
                                    <span className="score_text">above 720</span>
                                </div>
                            </Link>
                        </div>
                        <div className="col-12 col-md-6 col-xl-3">
                            <Link className="block_with_shadow p-4 text-decoration-none d-flex align-items-center regular" href="/personal-loans/good-credit">
                                <span className="score_image"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z" /></svg></span>
                                <div>
                                    <h5 className="score_header mb-0"><strong>Good Credit</strong></h5>
                                    <span className="score_text">660 - 719</span>
                                </div>
                            </Link>
                        </div>
                        <div className="col-12 col-md-6 col-xl-3">
                            <Link className="block_with_shadow p-4 text-decoration-none d-flex align-items-center regular" href="/personal-loans/fair-credit">
                                <span className="score_image"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7zM288 376.4L288.1 376.3L399.7 435.9L378.4 309.6L469.2 219.8L343.8 201.4L288.1 86.85L288 87.14V376.4z" /></svg></span>
                                <div>
                                    <h5 className="score_header mb-0"><strong>Fair Credit</strong></h5>
                                    <span className="score_text">600 - 659</span>
                                </div>
                            </Link>
                        </div>
                        <div className="col-12 col-md-6 col-xl-3">
                            <Link className="block_with_shadow p-4 text-decoration-none d-flex align-items-center regular" href="/personal-loans/bad-credit">
                                <span className="score_image"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M287.9 0C297.1 0 305.5 5.25 309.5 13.52L378.1 154.8L531.4 177.5C540.4 178.8 547.8 185.1 550.7 193.7C553.5 202.4 551.2 211.9 544.8 218.2L433.6 328.4L459.9 483.9C461.4 492.9 457.7 502.1 450.2 507.4C442.8 512.7 432.1 513.4 424.9 509.1L287.9 435.9L150.1 509.1C142.9 513.4 133.1 512.7 125.6 507.4C118.2 502.1 114.5 492.9 115.1 483.9L142.2 328.4L31.11 218.2C24.65 211.9 22.36 202.4 25.2 193.7C28.03 185.1 35.5 178.8 44.49 177.5L197.7 154.8L266.3 13.52C270.4 5.249 278.7 0 287.9 0L287.9 0zM287.9 78.95L235.4 187.2C231.9 194.3 225.1 199.3 217.3 200.5L98.98 217.9L184.9 303C190.4 308.5 192.9 316.4 191.6 324.1L171.4 443.7L276.6 387.5C283.7 383.7 292.2 383.7 299.2 387.5L404.4 443.7L384.2 324.1C382.9 316.4 385.5 308.5 391 303L476.9 217.9L358.6 200.5C350.7 199.3 343.9 194.3 340.5 187.2L287.9 78.95z" /></svg></span>
                                <div>
                                    <h5 className="score_header mb-0"><strong>Poor Credit</strong></h5>
                                    <span className="score_text">below 600</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-8">
                <div className="container">
                    <h2 className="mb-5 text-center">What is <strong>APR?</strong></h2>
                    <p>APR, or Annual Percentage Rate, is the amount of interest you would pay on a personal loan over the course of a full year. The APR of your loan is determined by your lender or lending partner according to the loan agreement and varies depending on the information you provide when you submit a request and on your lender’s policies and terms.</p>
                    <p>After you are paired with a lender or lending partner, you may be presented with a loan agreement that discloses the terms of your loan with the APR, fees, finance charges, and other terms. The lenders and lending partners we work with offer 61 day to 84 month loan terms with an APR range of 18.00% to 35.99%. The exact APR depends on the method of calculation, terms of the loan, fees, and renewal options.</p>
                    <p>While we do offer example rates for your information, BlankTemplate.com is not a lender and does not set APRs. The featured table represents sample rates and is for information purposes only:</p>
                    <div className="responsive_table">
                        <table className="big_text_table">
                            <thead>
                                <tr>
                                    <td>Apr</td>
                                    <td>Amount</td>
                                    <td>Period</td>
                                    <td>Monthly</td>
                                    <td>Total Paid</td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>5.99%</td>
                                    <td>$4,000</td>
                                    <td>24 Mo</td>
                                    <td>$177.26</td>
                                    <td>$4,254.35</td>
                                </tr>
                                <tr>
                                    <td>10%</td>
                                    <td>$4,000</td>
                                    <td>24 Mo</td>
                                    <td>$184.58</td>
                                    <td>$4,429.91</td>
                                </tr>
                                <tr>
                                    <td>25%</td>
                                    <td>$4,000</td>
                                    <td>24 Mo</td>
                                    <td>$213.49</td>
                                    <td>$5,123.67</td>
                                </tr>
                                <tr>
                                    <td>35.99%</td>
                                    <td>$4,000</td>
                                    <td>24 Mo</td>
                                    <td>$236.17</td>
                                    <td>$5,668.04</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <CTASection />

            <section className="faq_section py-5 mb-8">
                <div className="container">

                    <div className="mb-5">
                        <h2 className="mb-4"><strong>Additional Important Information</strong></h2>
                        <p>All of BlankTemplate.com’s affiliate lending partners agree to provide every borrower with the details of the loan agreement as well as the terms and conditions of the loan before the borrower accepts the loan. It is strongly recommended that potential borrowers fully read and understand the lender’s or lending partner&apos;s terms before signing a loan agreement. To learn more, visit the <Link href="/rates-and-fees">Rates &amp; Fees</Link> and <Link href="/responsible-lending-policy">Responsible Lending Policy</Link> sections on this site.</p>
                    </div>

                    <div className="mb-5">
                        <h2 className="mb-4"><strong>Presentation of Interest and Finance Charges</strong></h2>
                        <p>BlankTemplate.com is not a lender and does not set fees or interest rates. Once you are approved by a lender or lending partner, you will be given the interest rate and fees before you sign the loan agreement. The lenders and lending partners we work with offer 61 day to 84 month loan terms with an APR range of 18.00% to 35.99%. At no point are you required or obligated to sign a loan contract or accept the terms offered by a lender or lending partner.</p>
                        <p>To better understand the financial implications of the interest and finance charges associated with a personal loan with a maximum APR of 35.99 percent, please consider the following representative example: If you were to borrow a $10,000 loan with a 24 month loan term, you would have a monthly payment of up to $590.42. Your total repayment amount would be up to $14,170.08.</p>
                    </div>

                    <div className="mb-5">
                        <h2 className="mb-4"><strong>Non-Payment and Its Implications</strong></h2>
                        <p>By signing the loan agreement, you are stating that you accept the lender’s or lending partner&apos;s terms and conditions for repayment of the loan with interest within a stated period of time. Late payments or failing to fully repay your loan may result in additional charges and fees and will increase the total cost of your loan. In the case of non-payment, each lender or lending partner has its own policies and sets its own fees. BlankTemplate.com does not set these terms and cannot disclose the charges you might incur for late payments, missed payments, partial payments, or non-payment.</p>
                        <p>Be sure to read your loan agreement in full to better understand your lender’s policies. Questions regarding these issues or questions about your account should be addressed directly to your lender. In the event that your lender undertakes a collections process, they are obligated to deal with you reasonably and fairly.</p>
                    </div>

                    <div className="mb-5">
                        <h2 className="mb-4"><strong>Effects on Your Credit Score</strong></h2>
                        <p>Your credit score represents your ability to repay loans and manage your credit. In the event of a late payment, missed payment, or rollover of payments, your credit score will be negatively affected. A lower credit score makes it more difficult to obtain credit in the future, but can also affect other things, such as your ability to secure housing or a cell phone contract. A low credit score could even hurt your chances of finding employment.</p>
                        <p>BlankTemplate.com allows borrowers with less than perfect credit to request personal loans, but every request is subject to credit approval. Your lender may consult one or more credit bureaus to gauge your ability to repay a loan by either using a ‘soft pull’, a ‘hard pull’, or both. Too many credit checks during a certain period of time may negatively affect your credit score. Failure to repay your loan in a timely fashion, according to the terms of your loan agreement, also impacts your credit score.</p>
                    </div>

                    <div className="mb-5">
                        <h2 className="mb-4"><strong>Collection Policies</strong></h2>
                        <p>BlankTemplate.com is not a lender and does not make loans. As such, we do not deal with debt collection. We strive to only work with lenders and lending partners who practice fair and reasonable debt collection. How your lender handles late payments and unpaid loans, including the collection of debts, depends on its policies. Familiarize yourself with your lender’s terms, conditions, and policies regarding missed payments, late payments, and debt collection before signing a loan agreement. If you are unsure how your lender handles debt collection, consult them directly.</p>
                    </div>

                    <div>
                        <h2 className="mb-4"><strong>Renewing a Loan</strong></h2>
                        <p>Each of our lenders and lending partners has its own loan renewal policies that are governed by government regulations. Before agreeing to a personal loan and signing a loan agreement, your lender will present its renewal options. It is your responsibility to review these options and policies carefully to make sure that you understand them before finalizing the agreement.</p>
                        <p>BlankTemplate.com strongly encourages borrowers to fully repay all loans in a timely manner to avoid supplemental fees and charges. Please be sure that you understand the loan process fully and that you have explored alternative options before agreeing to a personal loan.</p>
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
