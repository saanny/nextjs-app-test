"use client";

import { useEffect, useRef, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ShortForm() {
    const rangeRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    useEffect(() => {
        const initPowerange = () => {
            if (typeof window !== 'undefined' && (window as any).Powerange && (window as any).jQuery) {
                const $ = (window as any).jQuery;
                const range = $(rangeRef.current);
                const slider = $(sliderRef.current);

                // Check if already initialized to avoid duplicates if strict mode
                if (range.find('.range-bar').length > 0) return;

                new (window as any).Powerange(slider[0], {
                    min: 100,
                    max: 5000,
                    start: 500,
                    step: 100,
                    callback: function () {
                        let val = slider.val();
                        // Format value
                        if (val.length > 3) {
                            val = val.slice(0, -3) + "," + val.slice(-3);
                        }
                        $("#insert_powerange").text(val);

                        // Update min/max labels if they exist (Powerange creates them)
                        let max = range.find(".range-max").text();
                        if (max.indexOf(",") === -1) {
                            if (max.length > 3) max = max.slice(0, -3) + "," + max.slice(-3);
                            range.find(".range-max").text("Max $" + max);
                        }

                        let min = range.find(".range-min").text();
                        if (min.indexOf("$") === -1) {
                            if (min.length > 3) min = min.slice(0, -3) + "," + min.slice(-3);
                            range.find(".range-min").text("Min $" + min);
                        }
                    }
                });
            }
        };

        // Attempt to initialize immediately
        initPowerange();

        // Also set a timeout in case bundle.js loads later
        const timer = setTimeout(initPowerange, 500);
        const timer2 = setTimeout(initPowerange, 1000);

        return () => {
            clearTimeout(timer);
            clearTimeout(timer2);
        };
    }, []);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const loanAmount = formData.get('loan_amount') as string;
        const fname = formData.get('fname') as string;
        const lname = formData.get('lname') as string;
        const zip = formData.get('zip') as string;
        const email = formData.get('email') as string;

        // Build query parameters
        const params = new URLSearchParams({
            loan_amount: loanAmount,
            fname: fname,
            lname: lname,
            zip: zip,
            email: email
        });

        // Redirect to apply-now with query parameters
        router.push(`/apply-now?${params.toString()}`);
    };

    return (
        <div className="short_form">
            <form id="short-form" className="popunder-trigger-form" onSubmit={handleSubmit}>
                <div className="d-flex justify-content-between align-items-end">
                    <span className="short_form_header_description">Loan Amount</span>
                    <span className="short_form_header_price"><span className="currency_sign">$</span><span id="insert_powerange">500</span></span>
                </div>

                <div className="powerange" data-start="500" data-min="100" data-max="5000" data-step="100" ref={rangeRef}>
                    <input type="text" style={{ display: 'none' }} className="powerange_slider" name="loan_amount" defaultValue="500" ref={sliderRef} />
                </div>

                <div className="short_form_inputs">
                    <div className="short_form_inputs_element">
                        <span>
                            <input required className="" name="fname" id="ShortForm_fname" placeholder="First Name" type="text" maxLength={128} />
                        </span>
                    </div>
                    <div className="short_form_inputs_element">
                        <span>
                            <input required className="" name="lname" id="ShortForm_lname" placeholder="Last Name" type="text" maxLength={128} />
                        </span>
                    </div>
                    <div className="short_form_inputs_element">
                        <span>
                            <input required className="" name="zip" id="ShortForm_zip" placeholder="Zip Code" type="tel" minLength={5} maxLength={5} />
                        </span>
                    </div>
                    <div className="short_form_inputs_element">
                        <span>
                            <input required className="" name="email" id="ShortForm_email" placeholder="Email" type="text" maxLength={128} />
                        </span>
                    </div>
                </div>

                <input className="short_form_submit" type="submit" value="Get Started" />

                <p className="short_form_consent text-center mb-0">
                    By clicking "Get Started", I consent and agree to the{' '}
                    <Link href="/privacy-policy" rel="nofollow">Privacy Policy</Link>{' '}and{' '}
                    <Link href="/terms-of-use" rel="nofollow">Terms of Site Use</Link>.
                </p>
            </form>
        </div>
    );
}
