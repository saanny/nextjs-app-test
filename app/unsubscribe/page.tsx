"use client";

import { useEffect } from 'react';
import CTASection from '@/components/CTASection';

export default function Unsubscribe() {
    useEffect(() => {
        const w = window as any;
        const o = 'storefrontloans';

        w[o] = {
            product: 'personal',
            theme: 'basic',
            wrapper_id: 'storefrontloans_mail_form',
            domain: 'https://forms.storefrontloans.com'
        };

        const script = document.createElement('script');
        script.src = "https://forms.storefrontloans.com/js/mail-script-form-loader.js?_ver=10";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
            delete w[o];
        };
    }, []);

    return (
        <>
            <style jsx global>{`
                #storefrontloans-subscribe-form #submit.submit{
                    display: inline-block;
                    background: none;
                    background-color: #23233f;
                    font-size: 16px;
                    padding: 12px 60px;
                    border-radius: 15px;
                }
            `}</style>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-4 text-center"><strong>UNSUBSCRIBE</strong></h1>
                    <div className="row">
                        <div className="col-xl-8 offset-xl-2">
                            <p className="mb-5 text-center">If you would like to Unsubscribe to communications from BlankTemplate.com and our affiliates, enter your email address in the box below. Our affiliates will be notified of your desire to Unsubscribe and must comply with your request.</p>

                            <div id="storefrontloans_mail_form" style={{ minHeight: '161px' }}></div>

                        </div>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
