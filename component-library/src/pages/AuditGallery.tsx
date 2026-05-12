/*

AuditGallery.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Define final component audit gallery

*/

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

import { auditComponents } from "../audit/auditComponents";

export default function AuditGallery() {
  return (
    <main className="audit-page">
      <header className="audit-header">
        <h1>Final component audit gallery</h1>
        <p>
          This is a manifest-based rendering page for the final CVD accessibility audit
          corpus. The components included here have passed prototype or integration
          validation before being promoted into the final audit workflow.
        </p>

        <p>Total audit components: {auditComponents.length}</p>
      </header>

      <FluentProvider theme={webLightTheme}>
        <ChakraProvider value={defaultSystem}>
          {auditComponents.map((component) => (
            <section
              key={component.componentId}
              className="audit-section"
              aria-labelledby={`${component.componentId}-title`}
            >
              <h2 id={`${component.componentId}-title`}>
                {component.library}: {component.category} / {component.variant}
              </h2>

              <p>{component.description}</p>

              <div 
              className="audit-component-frame"
              data-audit-frame-id={`${component.componentId}-frame`}
              >
                <div className="probe-component">{component.render()}</div>
              </div>

              <dl className="audit-metadata">
                <dt>Component ID</dt>
                <dd>{component.componentId}</dd>

                <dt>Library</dt>
                <dd>{component.library}</dd>

                <dt>Category</dt>
                <dd>{component.category}</dd>

                <dt>Variant</dt>
                <dd>{component.variant}</dd>

                <dt>State</dt>
                <dd>{component.state}</dd>
              </dl>
            </section>
          ))}
        </ChakraProvider>
      </FluentProvider>
    </main>
  );
}
