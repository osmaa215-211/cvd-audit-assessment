/*
App.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

This is the App.tsx source page written in TypeScript for
the purposes of this demo and surfacing the proof-of-concept gallery.
*/

import { Link, Navigate, Route, Routes } from "react-router-dom";
import ProofOfConceptGallery from "./pages/ProofOfConceptGallery";
import LibraryIntegrationProbe from "./ChakraFluentLibraryIntegrationProbe"
import AuditGallery from "./pages/AuditGallery";

function App() {
  return(
    <Routes>
      <Route path="/" element={<Navigate to="proof-of-concept" replace />} />

      <Route
        path="/proof-of-concept"
        element={<ProofOfConceptGallery />}
      />

      <Route
      path="/library-integration-probe"
      element={<LibraryIntegrationProbe />}
      />

      <Route
        path="/audit-gallery"
        element={<AuditGallery />}
      />

      <Route
        path="*"
        element={
          <main className="audit-page">
            <h1>Page not found</h1>
            <p>
              Return to {" "}
              <Link to="proof-of-concept">The proof-of-concept gallery</Link>.
            </p>
          </main>
        }
    />
    </Routes>
  );
}

export default App;