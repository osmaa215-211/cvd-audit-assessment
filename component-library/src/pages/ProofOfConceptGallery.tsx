/*
ProofOfConceptGallery.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

This is a temporary gallery used to validate 
the frontend capture stage before scaling.

This page is intentionally small so that the capture pipeline can be validated
before the full component corpus is expanded.
*/

import Alert from "@mui/material/Alert";

// Define the proof of concept gallery
export default function ProofOfConceptGallery() {
    return(
        <main className="audit-page">
            <header className="audit-header">
                <h1>Proof-of-concept component gallery</h1>
                <p>
                    Temporary validation page for Playwright component capture.
                    This page intentionally renders one Bootstrap alert and 
                    one Material UI alert prior to expanding the component corpus.
                </p>
            </header>

            {/* Bootstrap proof-of-concept component for capture by Playwright */}
            <section className="audit-section" aria-labelledby="bootstrap-section-title">
                <h2 id="bootstrap-section-title">Bootstrap</h2>

                <div
                    className="alert alert-danger"
                    role="alert"
                    data-audit-id="bootstrap-alert-danger-default"
                >
                    Bootstrap danger alert
                </div>
            </section>
            {/* Material UI proof-of-concept component, for capture by Playwright */}
            <section className="audit-section" aria-labelledby="mui-section-title">
                <h2 id="mui-section-title">Material UI</h2>

                <div data-audit-id="mui-alert-error-default">
                    <Alert severity="error">Material UI error alert</Alert>
                </div>
            </section>
        </main>
    );
}