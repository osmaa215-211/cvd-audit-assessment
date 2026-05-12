/*
  ChakraFluentLibraryIntegrationProbe.tsx

  License: Apache License 2.0
  Author: Muhammad Anan Osman

  Temporary Chakra UI and Fluent UI integration probe.
  This page validates rendering, provider setup, stable selectors,
  screenshot capture and computed-style extraction before final audit inclusion.
*/

import { // Import Fluent UI React components
  FluentProvider,
  webLightTheme,
  Button as FluentButton,
  Badge as FluentBadge,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components";

import { // Import Chakra UI React components
  Alert as ChakraAlert,
  Badge as ChakraBadge,
  Button as ChakraButton,
  ChakraProvider,
  defaultSystem,
} from "@chakra-ui/react";

export default function LibraryIntegrationProbe() { // Define library integration probe
  return (
    <main className="audit-page">
      <header className="audit-header">
        <h1>Library integration probe</h1>
        <p>
          This is a temporary compatibility page for checking Chakra UI and
          Fluent UI rendering, selectors, provider setup and computed-style
          extraction before adding these libraries to the final audit gallery.
        </p>
      </header>

      <section className="audit-section" aria-labelledby="fluent-probe-title">
        <h2 id="fluent-probe-title">Fluent UI integration probe</h2>

        <FluentProvider theme={webLightTheme}>
          <div className="audit-component-frame">
            <div className="probe-component">
              <MessageBar
                intent="error"
                data-audit-id="fluent-messagebar-error-default"
              >
                <MessageBarBody>
                  Fluent UI error message bar
                </MessageBarBody>
              </MessageBar>
            </div>

            <div className="probe-component">
              <FluentButton
                appearance="primary"
                data-audit-id="fluent-button-primary-default"
              >
                Fluent primary button
              </FluentButton>
            </div>

            <div className="probe-component">
              <FluentBadge
                appearance="filled"
                color="success"
                data-audit-id="fluent-badge-success-filled-default"
              >
                Success
              </FluentBadge>
            </div>
          </div>
        </FluentProvider>
      </section>

      <section className="audit-section" aria-labelledby="chakra-probe-title">
        <h2 id="chakra-probe-title">Chakra UI integration probe</h2>

        <ChakraProvider value={defaultSystem}>
          <div className="audit-component-frame">
            <div className="probe-component">
              <ChakraAlert.Root
                status="error"
                data-audit-id="chakra-alert-error-default"
              >
                <ChakraAlert.Indicator />
                <ChakraAlert.Content>
                  <ChakraAlert.Title>
                    Chakra error alert
                  </ChakraAlert.Title>
                  <ChakraAlert.Description>
                    Example error state for capture testing.
                  </ChakraAlert.Description>
                </ChakraAlert.Content>
              </ChakraAlert.Root>
            </div>

            <div className="probe-component">
              <ChakraButton
                colorPalette="red"
                data-audit-id="chakra-button-red-solid-default"
              >
                Chakra red button
              </ChakraButton>
            </div>

            <div className="probe-component">
              <ChakraBadge
                colorPalette="green"
                variant="solid"
                data-audit-id="chakra-badge-green-solid-default"
              >
                Success
              </ChakraBadge>
            </div>
          </div>
        </ChakraProvider>
      </section>
    </main>
  );
}
