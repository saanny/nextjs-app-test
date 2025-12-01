"use client";

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ApplyNowContent() {
    const searchParams = useSearchParams();

    useEffect(() => {
        // Set flag to disable pixel tracking for this page
        (window as any).page_with_form_turn_of_pixel_tracking = true;

        // Define the configuration object
        const w = window as any;
        const o = 'storefrontloans';

        w[o] = {
            affiliate_id: '3937',
            storekey: 'WdrBZ',
            sub_id: searchParams.get('sub_id') || '',
            sub_id2: searchParams.get('sub_id2') || '',
            sub_id3: searchParams.get('sub_id3') || '',
            sub_id4: searchParams.get('sub_id4') || '',
            sub_id5: searchParams.get('sub_id5') || '',
            steps: 'one_one_prepop_confirm_rla_ssn',
            wrapper_id: 'storefrontloans_apply_form',
            referral: true,
            recognize_user: '1',
            domain: 'https://forms.storefrontloans.com',
            RLA_min: '200',
            RLA_max: '5000',
            RLA_step: '100',
            RLA_default: '500',
            e_consent_link: '',
            privacy_policy_link: '',
            terms_conditions_link: '',
            resp_lending_and_marketing_link: ''
        };

        // Load the script
        const script = document.createElement('script');
        script.src = "https://forms.storefrontloans.com/js/prepop-form-loader.js?_ver=10";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
            (window as any).page_with_form_turn_of_pixel_tracking = undefined;
        };
    }, [searchParams]);

    return (
        <section className="first_element_top_padding mb-8">
            <div className="container">
                <div className="row" style={{ minHeight: '600px' }}>
                    <div id="storefrontloans_apply_form"></div>
                </div>
            </div>
        </section>
    );
}

export default function ApplyNow() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ApplyNowContent />
        </Suspense>
    );
}
