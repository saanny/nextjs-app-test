import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'E-Consent',
    description: '',
};

export default function EConsent() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-5"><strong>E-CONSENT</strong></h1>
                    <div className="big_text">
                        <p><strong>BlankTemplate.com Consent for Electronic Signatures, Records, and Disclosures (“E-Consent”)</strong></p>
                        <p><strong>Introduction </strong></p>
                        <p>You are submitting a request to be paired with one of our third party lenders. To offer you a loan, one or more of the third party lenders in our network of lenders need your consent to use and accept electronic signatures, records, legal disclosures, and other communications (“E-Consent”). BlankTemplate.com makes no representations as to what, if any, communications you may receive from your lender.</p>
                        <p>This is intended to put you on notice of your rights when receiving disclosures, notices, and information. By clicking “I Consent,” or other links assenting to our terms, you acknowledge that you received this E-Consent and that you consent to conduct transactions using electronic signatures, electronic disclosures, electronic records, and electronic contractual documents (“Disclosures”).</p>
                        <p><strong>Option for Paper Records/Disclosures</strong></p>
                        <p>If you would like to receive a paper copy of any Disclosures, please contact your third party lender directly. These Disclosures may be available to you by the third party lender. Please note, some lenders may charge a fee for sending you paper copies of Disclosures. The Lender will retain all Disclosures as the applicable law requires.</p>
                        <p><strong>Scope of Consent</strong></p>
                        <p>This E-Consent applies to all interactions online between and concerning you and the third party lender and includes interactions engaged in on any mobile device, including smartphones, phones, and tablets. The third party lender, through this E-Consent, may process your information and interact during all online interactions with you electronically. You may also receive notices sent electronically from the lender related to your interactions and transactions with the third party lender. Disclosures may be provided online at the third party lender’s website(s).</p>
                        <p><strong>Consenting to do Business Electronically and System Requirements</strong></p>
                        <p>Prior to deciding whether or not to conduct business electronically with a third party lender, please first consider whether you have the hardware and software capabilities required to do so. To access, obtain, and retain Disclosures electronically, the following computer software and hardware are required: 1) A PC or MAC compatible computer or other device capable of accessing the Internet; 2) access to a working email account; and 3) an Internet Browser software program that can support at least 128 bit encryption (i.e. Firefox, Internet Explorer, Netscape, etc.); 4) you may need Adobe Acrobat Reader X® or Foxit® to read some PDF documents; and 5) a printer or long-term storage device (i.e. computer disk drive). Please direct any questions you may have regarding these hardware and software requirements directly to the third party lender.</p>
                        <p><strong>Modification of Consent Terms</strong></p>
                        <p>BlankTemplate.com reserves the right to modify these terms and conditions at our discretion, without notice.</p>
                        <p><strong>Withdrawing Your Consent</strong></p>
                        <p>Your E-Consent for our lender-pairing service and for our third party lenders’ consideration of your pairing request cannot be withdrawn as it is a one-time transaction. Its legal effectiveness, validity, and enforceability will not be affected if you choose to withdraw this E-Consent. Upon being paired with one or more third party lenders, you may withdraw your E-Consent with any of those third party lenders at any time, and at no charge to you. Please note, if you withdraw your E-Consent prior to receiving a loan, you may be prevented from obtaining a loan from the lender.</p>
                        <p><strong>Change of Contact Information</strong></p>
                        <p>Please keep the third party lender up-to-date of any change(s) to your electronic address or mailing address. To update your information, you may log into the third party lender’s website or send the third party lender your updated information via mail.</p>
                        <p><strong>Your Ability to Access Disclosures</strong></p>
                        <p>BY CLICKING THE LINK OR “I CONSENT,” YOU ASSENT TO THE TERMS OF THIS DISCLOSURE. YOU ACKNOWLEDGE THAT YOU CAN ACCESS THE DISCLOSURES IN THE FORMATS DESIGNATED ABOVE.</p>
                        <p><strong>Consent</strong></p>
                        <p>BY CLICKING THE LINK OR “I CONSENT,” YOU ASSENT TO OUR TERMS. YOU ACKNOWLEDGE THAT YOU HAVE READ AND UNDERSTAND THIS INFORMATION ABOUT ELECTRONIC SIGNATURES, RECORDS, DISCLOSURES, AND DOING BUSINESS ELECTRONICALLY. YOU CONSENT TO USING ELECTRONIC SIGNATURES, HAVING ALL DISCLOSURES PROVIDED OR MADE AVAILABLE TO YOU ELECTRONICALLY, AND TO DOING BUSINESS WITH THE THIRD PARTY LENDER ELECTRONICALLY. YOU ACKNOWLEDGE THAT YOU MAY REQUEST A PAPER COPY OF THE ELECTRONIC RECORDS AND DISCLOSURES, TO BE PROVIDED TO YOU UPON REQUEST. YOU ALSO ACKNOWLEDGE THAT YOUR CONSENT TO ELECTRONIC DISCLOSURES IS REQUIRED IN ORDER TO RECEIVE SERVICES FROM THIRD PARTY LENDERS OVER THE INTERNET. IF YOU DO NOT PROCEED, THEN YOU DO NOT WISH TO USE ELECTRONIC SIGNATURES OR CONDUCT THIS TRANSACTION ELECTRONICALLY.“</p>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
