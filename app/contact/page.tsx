"use client";

import { useState } from 'react';
import CTASection from '@/components/CTASection';

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate submission delay
        setTimeout(() => {
            setIsSubmitting(false);
            alert('Message sent! (Simulation)');
        }, 3000);
    };

    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-4 text-center"><strong>CONTACT INFORMATION</strong></h1>
                    <div className="row">
                        <div className="col-xl-8 offset-xl-2">
                            <p className="mb-5 text-center">BlankTemplate.com is NOT a lender. If you have any questions or concerns about the terms of your loan agreement, please contact your lender or lending partner directly. For all other inquiries please fill out the form below.</p>

                            <form id="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group mb-2">
                                    <input type="text" className="form-control" placeholder="Your Name" name="name" required />
                                </div>
                                <div className="form-group mb-2 hidden">
                                    <input type="text" className="form-control" placeholder="Your Last Name" name="last_name" />
                                </div>
                                <div className="form-group mb-2">
                                    <input type="email" className="form-control" placeholder="Your Email Address" name="email" required />
                                </div>
                                <div className="form-group mb-2">
                                    <textarea className="form-control" rows={4} placeholder="Your Question or Comment" name="body" required></textarea>
                                </div>

                                <div className="form-group mb-2">
                                    <div className="row">
                                        <div className="col-sm-12">
                                            {!isSubmitting && (
                                                <button type="submit" className="btn btn-default btn-lg btn-block">Send Message</button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
