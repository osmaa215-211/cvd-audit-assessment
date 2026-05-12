/*

chakraComponents.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Define Chakra UI components for final audit

*/

import {
  Alert as ChakraAlert,
  Badge as ChakraBadge,
  Button as ChakraButton,
} from "@chakra-ui/react"; // Import alert, badge and button from Chakra UI

import type { AuditComponent } from "./auditTypes"; // Import Audit Component type from auditTypes

export const chakraComponents: AuditComponent[] = [
  {
    componentId: "chakra-alert-error-default",
    library: "Chakra UI",
    category: "alert",
    variant: "error",
    state: "default",
    description: "Default Chakra UI error alert.",
    render: () => (
      <ChakraAlert.Root
        status="error"
        data-audit-id="chakra-alert-error-default"
      >
        <ChakraAlert.Indicator />
        <ChakraAlert.Content>
          <ChakraAlert.Title>Chakra error alert</ChakraAlert.Title>
          <ChakraAlert.Description>
            Example error state for capture testing.
          </ChakraAlert.Description>
        </ChakraAlert.Content>
      </ChakraAlert.Root>
    ),
  },
  {
    componentId: "chakra-button-red-solid-default",
    library: "Chakra UI",
    category: "button",
    variant: "red-solid",
    state: "default",
    description: "Default Chakra UI red solid button.",
    render: () => (
      <ChakraButton
        colorPalette="red"
        data-audit-id="chakra-button-red-solid-default"
      >
        Chakra red button
      </ChakraButton>
    ),
  },
  {
    componentId: "chakra-badge-green-solid-default",
    library: "Chakra UI",
    category: "badge",
    variant: "green-solid",
    state: "default",
    description: "Default Chakra UI green solid badge.",
    render: () => (
      <ChakraBadge
        colorPalette="green"
        variant="solid"
        data-audit-id="chakra-badge-green-solid-default"
      >
        Success
      </ChakraBadge>
    ),
  },
];
