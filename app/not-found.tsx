import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="first_element_top_padding mb-7">
            <div className="container pt-5 text-center">
                <div className="py-7">
                    <h1 className="mb-5"><strong>Error 404</strong></h1>
                    <p className="mb-4">The requested page does not exist.</p>
                    <Link href="/">Back to Home Page</Link>
                </div>
            </div>
        </section>
    );
}
