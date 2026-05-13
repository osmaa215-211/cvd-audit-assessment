/*

fluentComponents.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Define Fluent components to audit

*/

import {
  Badge as FluentBadge,
  Button as FluentButton,
  Field as FluentField,
  Input as FluentInput,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components";

/* 

Import Fluent UI badge, button, 
message bar and message bar body

*/

import type { AuditComponent } from "./auditTypes"; // Import audit component type

export const fluentComponents: AuditComponent[] = [
  {
    componentId: "fluent-messagebar-error-default",
    library: "Fluent UI",
    category: "messagebar",
    variant: "error",
    state: "default",
    description: "Default Fluent UI error message bar.",
    render: () => (
      <MessageBar
        intent="error"
        data-audit-id="fluent-messagebar-error-default"
      >
        <MessageBarBody>Fluent UI error message bar</MessageBarBody>
      </MessageBar>
    ),
  },
  {
    componentId: "fluent-button-primary-default",
    library: "Fluent UI",
    category: "button",
    variant: "primary",
    state: "default",
    description: "Default Fluent UI primary button.",
    render: () => (
      <FluentButton
        appearance="primary"
        data-audit-id="fluent-button-primary-default"
      >
        Fluent primary button
      </FluentButton>
    ),
  },
  {
    componentId: "fluent-badge-success-filled-default",
    library: "Fluent UI",
    category: "badge",
    variant: "success-filled",
    state: "default",
    description: "Default Fluent UI filled success badge.",
    render: () => (
      <FluentBadge
        appearance="filled"
        color="success"
        data-audit-id="fluent-badge-success-filled-default"
      >
        Success
      </FluentBadge>
    ),
  },
  {
    componentId: "fluent-form-feedback-invalid-default",
    library: "Fluent UI",
    category: "form-feedback",
    variant: "invalid",
    state: "default",
    description: "Default Fluent UI invalid field feedback state.",
    render: () => (
      <FluentField
        label="Email address"
        validationState="error"
        validationMessage="Enter a valid email address"
        data-audit-id="fluent-form-feedback-invalid-default"
      >
        <FluentInput defaultValue="invalid-email" />
      </FluentField>
    ),
  },
];
