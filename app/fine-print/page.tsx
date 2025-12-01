import { Metadata } from 'next';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: 'Legal Disclaimers',
    description: '',
};

export default function FinePrint() {
    return (
        <>
            <section className="first_element_top_padding mb-8">
                <div className="container">
                    <h1 className="mb-5"><strong>LEGAL DISCLAIMERS</strong></h1>
                    <div className="big_text">
                        <h3><strong>Consumer Notice</strong></h3>
                        <p>Personal loans are online loans which generally range from $1,000 to $5,000. These loans are not intended to be solutions to long-term financial issues. Consumers who have credit problems or who are facing debt should seek professional debt and credit counseling. Consumers are encouraged to learn of the risks involved with taking out loans, loan alternatives that may be more suitable to your needs and/or financial situations, and any local and state laws applicable to loans in your state. We strongly encourage you to completely read and review any and all loan agreements as you are fully responsible for abiding by the terms of your loan agreement. By accepting the terms and conditions for a particular loan offer, you are agreeing to repay the loan principal and finance charges according to the time frame detailed in the documents provided to you by your lender or lending partner. If you make a late payment or deviate in any way from the payment schedule set out in your loan documents, additional fees/charges may apply. The operator of this website does not control the amount of fees and/or charges you may be faced with upon your nonpayment, late payment, or partial payment.</p>

                        <h3><strong>Availability</strong></h3>
                        <p>Offers and services are void where prohibited and are not available in every state. Residents of certain states may not be eligible for loans and thus are not eligible to utilize our site and services. We reserve the right to change the availability of these offers and services at any time without notice. Among other factors, your ability to obtain a loan depends on your state law. Please familiarize yourself with and comply with your particular state’s regulations pertaining to loans.</p>

                        <h3><strong>Legal Disclaimer</strong></h3>
                        <p>The operator of this website does not make loan offers, but pairs potential borrowers with lenders and lending partners. The operator of this website is not a lender, does not make credit decisions, broker loans, or make personal cash loans. The operator of this website does not charge fees for these services and products and does not represent or endorse participating loan lenders (third party lenders) or lending partners, services, or products. Submitting a request allows us to refer you to third party lenders and lending partners and does not constitute approval for a loan. This website does not guarantee that completing an inquiry form will result in you being paired with a lender or lending partner, or being approved for a loan. Credit checks or consumer reports may be performed by lenders or lending partners from credit bureaus or other providers of credit information. You are not obligated to use this site and are not obligated to contract with any third party lender, lending partner, or service provider. These disclosures are intended for informational purposes only and should not be construed as or consider legal advice.</p>

                        <h3><strong>Not a Lender Notice</strong></h3>
                        <p>The operator of this website is NOT a lender, does not make offers for loans, and does not broker online loans to lenders or lending partners. This website is not a representative or agent of any lender or lending partner and does not make credit decisions. The operator of this website does NOT guarantee approval for a loan. Submission of information to this website does not guarantee offers for a loan. These services may not be available in every state and you are responsible for following your state’s guidelines. The duration of cash transfers depends on the lender or lending partner and your financial institution. Some lenders or lending partners may require the faxing of information. Consumer reports or credit checks will be made by the lender or lending partner through Equifax, Experian, TransUnion, or other alternative providers. Personal loans are not intended as long-term solutions to financial issues. Please contact your lender or lending partner directly with questions or issues regarding your loan.</p>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
