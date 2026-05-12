/*

bootstrapComponents.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Import Bootstrap components for final audit

*/

import type { AuditComponent } from "./auditTypes"; // Import audit component from auditTypes

export const bootstrapComponents: AuditComponent[] = [
  {
    componentId: "bootstrap-alert-success-default",
    library: "Bootstrap",
    category: "alert",
    variant: "success",
    state: "default",
    description: "Default Bootstrap success alert.",
    render: () => (
      <div
        className="alert alert-success"
        role="alert"
        data-audit-id="bootstrap-alert-success-default"
      >
        Bootstrap success alert
      </div>
    ),
  },
  {
    componentId: "bootstrap-alert-danger-default",
    library: "Bootstrap",
    category: "alert",
    variant: "danger",
    state: "default",
    description: "Default Bootstrap danger alert.",
    render: () => (
      <div
        className="alert alert-danger"
        role="alert"
        data-audit-id="bootstrap-alert-danger-default"
      >
        Bootstrap danger alert
      </div>
    ),
  },
  {
    componentId: "bootstrap-alert-warning-default",
    library: "Bootstrap",
    category: "alert",
    variant: "warning",
    state: "default",
    description: "Default Bootstrap warning alert.",
    render: () => (
      <div
        className="alert alert-warning"
        role="alert"
        data-audit-id="bootstrap-alert-warning-default"
      >
        Bootstrap warning alert
      </div>
    ),
  },
  {
    componentId: "bootstrap-alert-info-default",
    library: "Bootstrap",
    category: "alert",
    variant: "info",
    state: "default",
    description: "Default Bootstrap info alert.",
    render: () => (
      <div
        className="alert alert-info"
        role="alert"
        data-audit-id="bootstrap-alert-info-default"
      >
        Bootstrap info alert
      </div>
    ),
  },
  {
    componentId: "bootstrap-button-primary-default",
    library: "Bootstrap",
    category: "button",
    variant: "primary",
    state: "default",
    description: "Default Bootstrap primary button.",
    render: () => (
      <button
        type="button"
        className="btn btn-primary"
        data-audit-id="bootstrap-button-primary-default"
      >
        Bootstrap primary button
      </button>
    ),
  },
  {
    componentId: "bootstrap-button-danger-default",
    library: "Bootstrap",
    category: "button",
    variant: "danger",
    state: "default",
    description: "Default Bootstrap danger button.",
    render: () => (
      <button
        type="button"
        className="btn btn-danger"
        data-audit-id="bootstrap-button-danger-default"
      >
        Bootstrap danger button
      </button>
    ),
  },
  {
    componentId: "bootstrap-badge-success-default",
    library: "Bootstrap",
    category: "badge",
    variant: "success",
    state: "default",
    description: "Default Bootstrap success badge.",
    render: () => (
      <span
        className="badge text-bg-success"
        data-audit-id="bootstrap-badge-success-default"
      >
        Success
      </span>
    ),
  },
  {
    componentId: "bootstrap-badge-danger-default",
    library: "Bootstrap",
    category: "badge",
    variant: "danger",
    state: "default",
    description: "Default Bootstrap danger badge.",
    render: () => (
      <span
        className="badge text-bg-danger"
        data-audit-id="bootstrap-badge-danger-default"
      >
        Danger
      </span>
    ),
  },
];
