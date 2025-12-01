import { Metadata } from 'next';
import ShortForm from '@/components/ShortForm';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'BlankTemplate.com: Personal Loans - Request Online for Any Reason',
  description: 'BlankTemplate.com can help you find a lender that offers installment and personal loans. Request your loan online and get funded in as soon as the next business day.',
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero_ellipses_block">
          <div className="container position-relative zi-1">
            <div className="row">
              <div className="col-12 col-lg-7">
                <h1 className="text-center pt-4 pt-md-5 px-4 mb-0">Pairing You with <strong>Personal Loans Online to Meet Your Needs</strong></h1>
                <div className="p-2 p-md-5 pt-4">
                  <ShortForm />
                </div>
              </div>
              <div className="col-lg-5 text-center">
                <span className="hero_image position-relative" style={{ backgroundImage: 'url(/assets/images/main/hero.webp)' }}></span>
              </div>
            </div>
          </div>
          <span className="hero_ellipse zi-0"><svg xmlns="http://www.w3.org/2000/svg" width="1173" height="1224" viewBox="0 0 1373 1224" fill="none"><g strokeWidth="2"><path opacity=".25" d="M1371.78 581.967C1371.78 902.194 1082.56 1161.97 725.555 1161.97C368.553 1161.97 79.3333 902.194 79.3333 581.967C79.3333 261.741 368.553 1.96729 725.555 1.96729C1082.56 1.96729 1371.78 261.741 1371.78 581.967Z" stroke="url(#A)" /><path opacity=".25" d="M1294 642.462C1294 962.688 1004.78 1222.46 647.778 1222.46C290.775 1222.46 1.55554 962.688 1.55554 642.462C1.55554 322.236 290.775 62.4619 647.778 62.4619C1004.78 62.4619 1294 322.236 1294 642.462Z" stroke="url(#B)" /></g><defs><linearGradient id="A" x1="725.555" y1=".967" x2="725.555" y2="1162.97" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><linearGradient id="B" x1="647.778" y1="61.462" x2="647.778" y2="1223.46" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs></svg></span>
        </div>
      </section>

      <section className="mb-8">
        <div className="container">
          <h2 className="text-center mb-4">How You Can <strong>Use Your Loan</strong></h2>
          <div className="row g-lg-5 justify-content-center">
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Pay Your <br /> Bills</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_01.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Home <br /> Improvement</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_02.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Emergency <br /> Situation</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_03.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Travel <br /> Expenses</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_04.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Medical <br /> Expenses</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_05.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Auto <br /> Repair</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_06.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Student Loan <br /> Refinance</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_07.svg)' }}></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="how_use_block">
                <div className="how_use_text">Business <br /> Loans</div>
                <div className="how_use_icon" style={{ backgroundImage: 'url(/assets/images/main/how_to_icon_08.svg)' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="container container_crooked_bottom">
          <div className="block_crooked_bottom">
            <h2 className="header_with_play_icon mb-5 mb-lg-6">What Is a <strong>Personal Loan?</strong></h2>
            <div className="row gy-4">
              <div className="col-lg-4">
                <div className="block_with_checkmark">A personal loan is <span className="d-none d-lg-block"></span> <strong>a longer-duration loan that’s repaid over time.</strong></div>
              </div>
              <div className="col-lg-4">
                <div className="block_with_checkmark">At BlankTemplate.com, you <span className="d-none d-xxl-block"></span> can request <span className="d-none d-lg-block"></span> <strong>$100 to $5,000.</strong></div>
              </div>
              <div className="col-lg-4">
                <div className="block_with_checkmark"><strong>We will not charge you a fee</strong> for submitting a request through our site.</div>
              </div>
            </div>
            <span className="crooked_bottom_ellipse zi-0"><svg xmlns="http://www.w3.org/2000/svg" width="617" height="503" fill="none"><g strokeWidth="2"><circle opacity=".25" cx="492" cy="492" r="491" transform="matrix(-1 0 0 1 557 0)" stroke="url(#C)" /><path opacity=".25" d="M-367 544C-367 815.171 -146.949 1035 124.5 1035C395.949 1035 616 815.171 616 544C616 272.829 395.949 53 124.5 53C-146.949 53 -367 272.829 -367 544Z" stroke="url(#D)" /></g><defs><linearGradient id="C" x1="492" y1="0" x2="492" y2="984" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><linearGradient id="D" x1="124.5" y1="52" x2="124.5" y2="1036" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs></svg></span>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 offset-xl-2">
              <h2 className="text-center mb-5 mb-lg-6">A Loan Request That’s <strong>Easy, Safe, and Won’t Affect Your Credit</strong></h2>
            </div>
          </div>
          <div className="row gy-4 gx-lg-5 mb-6">

            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="66" height="64" fill="none"><circle cx="33" cy="32" r="32" fill="#e2e7fb" /><path d="M15 43a1 1 0 0 0 1 1h33a1 1 0 0 0 1-1V18a1 1 0 0 0-1-1H15" fill="#fff" /><g stroke="#23233f" strokeWidth="2"><g strokeLinecap="round" strokeLinejoin="round"><path d="M15 17h34a1 1 0 0 1 1 1v25a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V17zm0 0h4.043" /><path d="M23.537 17H49a1 1 0 0 1 1 1v25a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V18a1 1 0 0 1 1-1h3.108M27 51h12" /><path d="M30 45v5m6-5v5" /></g><ellipse cx="32.365" cy="31.039" rx="8.334" ry="8.329" fill="#23233f" strokeLinejoin="round" /></g><path d="M28.265 30.335l3.387 3.387 5.081-5.081" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <div className="small_icon_header text-center mb-3">On-Screen Results</div>
                <p className="text-center mb-0">After you submit the form, we will run your information through our database of funding partners. It doesn’t take long. You will see your results within minutes. We may still be able to find you an option even if you have bad credit.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="66" height="64" fill="none"><circle cx="33" cy="32" r="32" fill="#e2e7fb" /><path d="M47 47.001H18a1 1 0 0 1-1-1v-22a1 1 0 0 1 1-1h29a1 1 0 0 1 1 1v22a1 1 0 0 1-1 1z" fill="#fff" stroke="#23233f" strokeWidth="2" strokeLinejoin="round" /><path fillRule="evenodd" d="M32.5 29a1.5 1.5 0 0 0-1.5 1.5v2.756c-1.748.618-3 2.285-3 4.244a4.5 4.5 0 1 0 9 0c0-1.959-1.252-3.626-3-4.244V30.5a1.5 1.5 0 0 0-1.5-1.5z" fill="#23233f" /><path d="M40 20a8 8 0 1 0-16 0" stroke="#23233f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <div className="small_icon_header text-center mb-3">Best in Data Security</div>
                <p className="text-center mb-0">We take your privacy seriously. So do our partners. Your personal data stays private during the entire loan request process, thanks to 256-bit encryption.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none"><circle cx="32" cy="32" r="32" fill="#e2e7fb" /><g stroke="#23233f" strokeWidth="2"><path d="M28.431 17.859a17.86 17.86 0 0 1 4.046-.462c9.832 0 17.802 7.97 17.802 17.802S42.308 53 32.476 53s-17.802-7.97-17.802-17.802a17.72 17.72 0 0 1 3.151-10.115c1.131-1.636 2.53-3.073 4.132-4.248m5.774-11.746h4.747m4.747 0h-4.747m0 0v8.307m11.865 3.561l2.374-2.967" strokeLinecap="round" strokeLinejoin="round" /><circle cx="32.478" cy="35.198" r="11.868" fill="#fff" strokeLinejoin="round" /><path d="M35.64 32.532v-.371a2 2 0 0 0-2-2h-1.538a2 2 0 0 0-2 2v.533a2 2 0 0 0 1.558 1.95l2.422.549a2 2 0 0 1 1.558 1.951v.735a2 2 0 0 1-2 2h-1.538a2 2 0 0 1-2-2v-.573m2.767-9.229v1.851m.231 9.949v1.851" strokeLinejoin="round" strokeLinecap="round" /></g></svg></div>
                <div className="small_icon_header text-center mb-3">Straightforward</div>
                <p className="text-center mb-0">After you submit the form, we will run your information through our database of funding partners. It doesn’t take long. You will see your results within minutes. We may still be able to find you an option even if you have bad credit.</p>
              </div>
            </div>

          </div>

          <div className="text-center">
            <Link href="/apply-now" className="cta_btn text-decoration-none">Get started</Link>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="container"><hr /></div>
      </section>

      <section className="mb-8">
        <div className="container">
          <h2 className="text-center mb-5 mb-lg-6">Benefits of a <strong>Personal Loan</strong></h2>
          <div className="benefits_container position-relative">
            <div className="benefits_image" style={{ backgroundImage: 'url(/assets/images/main/benefits.webp)' }}></div>
            <div className="row position-relative h-100 benefits_block">
              <div className="col-0 col-lg-5 col-xxl-0"></div>
              <div className="col-12 col-lg-7 col-xxl-12">
                <div className="row">
                  <div className="col-12 col-xxl-6 text-sm-center text-lg-start text-xxl-end">
                    <div className="benefits_item benefits_item_01 yellow"><span><strong>Fast funding</strong> as soon as the next business day</span></div>
                    <div className="benefits_item benefits_item_02 blue"><span><strong>No collateral</strong> necessary</span></div>
                    <div className="benefits_item benefits_item_03 orange"><span><strong>Simple process</strong> with on-screen results</span></div>
                  </div>
                  <div className="col-12 col-xxl-6 text-sm-center text-lg-start">
                    <div className="benefits_item benefits_item_04 yellow"><span><strong>No collateral</strong> necessary</span></div>
                    <div className="benefits_item benefits_item_05 orange"><span><strong>Fast funding</strong> as soon as the next business day</span></div>
                    <div className="benefits_item benefits_item_06 blue"><span><strong>Simple process</strong> with on-screen results</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq_section">
        <div className="container">

          <h2 className="text-center mb-5 mb-lg-6">Frequently Asked <strong>Questions</strong></h2>

          <div className="row pb-8 position-relative">
            <div className="col-xl-8 offset-xl-2">
              <div className="accordion_container mb-5">

                <div className="accordion_item">
                  <div className="accordion_header">How Long Before My Loan is Funded?</div>
                  <div className="accordion_body">
                    <p className="mb-0">If you are connected with a provider and eventually approved for a personal loan, then you may receive your money in as little as one business day. We know how important it is for you to get your money in a hurry. We do everything we can to make that happen.</p>
                  </div>
                </div>

                <div className="accordion_item">
                  <div className="accordion_header">What Fees Does BlankTemplate.com Charge?</div>
                  <div className="accordion_body">
                    <p className="mb-0">BlankTemplate.com offers a free loan request service. We do not collect any money from you at any time. The way we make money is by connecting you with a lender or lending partner, who will then pay us for helping facilitate the introduction.</p>
                  </div>
                </div>

                <div className="accordion_item">
                  <div className="accordion_header">How Much Can I Borrow?</div>
                  <div className="accordion_body">
                    <p className="mb-0">You can use our form to request up to <strong>$5,000</strong>. If a loan provider offers you funding, there will likely be a time limit on how long you have to accept it. You will need to make your decision within that timeframe to avoid needing to request another loan.</p>
                  </div>
                </div>

              </div>
              <p className="text-center mb-0">For more answers, please visit our <Link href="/faq"><strong>FAQ page</strong></Link>.</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
