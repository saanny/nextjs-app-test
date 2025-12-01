import type { Metadata } from "next";
import BodyWrapper from "@/components/BodyWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlankTemplate.com | Personal Loans",
  description: "BlankTemplate.com can help you find a lender that offers installment and personal loans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Favicons */}
        <link rel="apple-touch-icon" sizes="57x57" href="/assets/images/favicon/apple-icon-57x57.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/assets/images/favicon/apple-icon-60x60.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/assets/images/favicon/apple-icon-72x72.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/assets/images/favicon/apple-icon-76x76.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/assets/images/favicon/apple-icon-114x114.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/assets/images/favicon/apple-icon-120x120.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/assets/images/favicon/apple-icon-144x144.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/assets/images/favicon/apple-icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/favicon/apple-icon-180x180.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/favicon/android-icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/images/favicon/favicon-16x16.png" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/assets/images/favicon/ms-icon-144x144.png" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/assets/images/favicon.png" />

        {/* CSS */}
        <link rel="stylesheet" href="/assets/css/bundle.css?v=1.0.0" />
        <link rel="stylesheet" href="/assets/css/styles.css?v=1.0.0" />

        {/* Custom Styles from Layout */}
        <style>{`
            .logo_text{
                font-size: 26px;
                color: #fff;
                text-decoration: none;
                font-weight: 600;
                display: flex;
                align-items: center;
            }
            .logo_text:hover{
                color: #fff;
            }
            .logo_text img{
                margin-right: 10px;
                position: relative;
                top: -2px;
            }
            @media (min-width: 768px) {
                .logo_text{
                    font-size: 30px;
                }
            }
            .spinner_loader > *{
                opacity: .6;
            }
            .spinner_loader{
                position: relative;
            }
            .spinner_loader:before{
                position: absolute;
                top: 50%;
                left: 50%;
                width: 40px;
                height: 40px;
                border: 4px solid #bce27d;
                content: "";
                display: block;
                z-index: 100;
                animation: 1s linear 0s normal none infinite running rot;
                -webkit-animation: 1s linear 0s normal none infinite running rot;
            }
            @keyframes rot {
                0% {
                    transform: translateX(-50%) translateY(-50%) rotate(0deg);
                }
                100% {
                    transform: translateX(-50%) translateY(-50%) rotate(360deg);
                }
            }
            @-webkit-keyframes rot {
                0% {
                    transform: translateX(-50%) translateY(-50%) rotate(0deg);
                }
                100% {
                    transform: translateX(-50%) translateY(-50%) rotate(360deg);
                }
            }
        `}</style>
      </head>
      <BodyWrapper>{children}</BodyWrapper>
    </html>
  );
}
