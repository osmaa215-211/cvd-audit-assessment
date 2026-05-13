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
  Field as ChakraField,
  Input as ChakraInput,
} from "@chakra-ui/react"; 

// Import alert, badge, button, field and input from Chakra UI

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
  {
    componentId: "chakra-form-feedback-invalid-default",
    library: "Chakra UI",
    category: "form-feedback",
    variant: "invalid",
    state: "default",
    description: "Default Chakra UI invalid field feedback state.",
    render: () => (
      <ChakraField.Root
        invalid
        data-audit-id="chakra-form-feedback-invalid-default"
      >
        <ChakraField.Label>Email address</ChakraField.Label>
        <ChakraInput defaultValue="invalid-email" />
        <ChakraField.ErrorText>
          Enter a valid email address
        </ChakraField.ErrorText>
      </ChakraField.Root>
    ),
  },
];
