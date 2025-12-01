"use client";

import { usePathname } from 'next/navigation';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from 'next/script';
import { siteConfig } from '@/lib/config';

export default function BodyWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === '/';

    // Logic for classes
    // PHP: view path, layout path, action id, headerbanner, home
    // We'll approximate this.
    // Home: "site index layouts new_main index has-headerbanner home"
    // Others: "site page layouts new_main page no-headerbanner" (example)

    let classes = "";
    if (isHome) {
        classes = "site index layouts new_main index has-headerbanner home";
    } else {
        // Generic class for other pages
        const pageName = pathname.replace('/', '') || 'index';
        classes = `site ${pageName} layouts new_main ${pageName} no-headerbanner`;
    }

    return (
        <body data-sl="canvas-mq" className={classes}>
            <Header />
            {children}
            <Footer />

            {/* Scripts */}
            {/* bundle.js likely contains jQuery, so we load it beforeInteractive */}
            <Script src={`/assets/js/bundle.js?v=${siteConfig.version}`} strategy="beforeInteractive" />
            <Script src={`/assets/js/scripts.js?v=${siteConfig.version}`} strategy="afterInteractive" />

            <Script id="pixel-tracking" strategy="afterInteractive">
                {`
                var tracking;
                if (typeof page_with_form_turn_of_pixel_tracking !== 'undefined' ) {
                    tracking = '0';
                } else {
                    tracking = '1';
                }
                console.log( 'sfl_pixel=' + tracking );
                (function(d, w, u, o){
                w[o] = {main_key: '${siteConfig.storeKey}', tracking: tracking, prefix: 'sf', src: 'https://forms.storefrontloans.com/lead/pixel/'};
                var f = d.getElementsByTagName('script')[0], s = d.createElement('script');
                s.type = 'text/javascript'; s.async = true; s.src = u;
                f.parentNode.insertBefore(s, f);
                })(document, window, 'https://forms.storefrontloans.com/js/script-form-pixel.js?_ver=10', 'pixel-params');
            `}
            </Script>
        </body>

    );
}
