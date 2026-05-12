/*

muiComponents.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Import Material UI (MUI) components for final audit

*/

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import type { AuditComponent } from "./auditTypes";

/*

Import Alert, Button, Chip and TextField 
from Material UI library

*/

export const muiComponents: AuditComponent[] = [
  {
    componentId: "mui-alert-success-default",
    library: "Material UI",
    category: "alert",
    variant: "success",
    state: "default",
    description: "Default Material UI success alert.",
    render: () => (
      <Alert
        severity="success"
        data-audit-id="mui-alert-success-default"
      >
        Material UI success alert
      </Alert>
    ),
  },
  {
    componentId: "mui-alert-error-default",
    library: "Material UI",
    category: "alert",
    variant: "error",
    state: "default",
    description: "Default Material UI error alert.",
    render: () => (
      <Alert
        severity="error"
        data-audit-id="mui-alert-error-default"
      >
        Material UI error alert
      </Alert>
    ),
  },
  {
    componentId: "mui-alert-warning-default",
    library: "Material UI",
    category: "alert",
    variant: "warning",
    state: "default",
    description: "Default Material UI warning alert.",
    render: () => (
      <Alert
        severity="warning"
        data-audit-id="mui-alert-warning-default"
      >
        Material UI warning alert
      </Alert>
    ),
  },
  {
    componentId: "mui-alert-info-default",
    library: "Material UI",
    category: "alert",
    variant: "info",
    state: "default",
    description: "Default Material UI info alert.",
    render: () => (
      <Alert
        severity="info"
        data-audit-id="mui-alert-info-default"
      >
        Material UI info alert
      </Alert>
    ),
  },
  {
    componentId: "mui-button-contained-primary-default",
    library: "Material UI",
    category: "button",
    variant: "contained-primary",
    state: "default",
    description: "Default Material UI contained primary button.",
    render: () => (
      <Button
        variant="contained"
        color="primary"
        data-audit-id="mui-button-contained-primary-default"
      >
        MUI primary button
      </Button>
    ),
  },
  {
    componentId: "mui-button-contained-error-default",
    library: "Material UI",
    category: "button",
    variant: "contained-error",
    state: "default",
    description: "Default Material UI contained error button.",
    render: () => (
      <Button
        variant="contained"
        color="error"
        data-audit-id="mui-button-contained-error-default"
      >
        MUI error button
      </Button>
    ),
  },
  {
    componentId: "mui-chip-success-default",
    library: "Material UI",
    category: "chip",
    variant: "success",
    state: "default",
    description: "Default Material UI success chip.",
    render: () => (
      <Chip
        label="Success"
        color="success"
        data-audit-id="mui-chip-success-default"
      />
    ),
  },
  {
    componentId: "mui-chip-error-default",
    library: "Material UI",
    category: "chip",
    variant: "error",
    state: "default",
    description: "Default Material UI error chip.",
    render: () => (
      <Chip
        label="Error"
        color="error"
        data-audit-id="mui-chip-error-default"
      />
    ),
  },

  {
    componentId: "mui-textfield-error-default",
    library: "Material UI",
    category: "form-feedback",
    variant: "error",
    state: "default",
    description: "Default Material UI error text field.",
    render: () => (
      <TextField
        error
        id="mui-textfield-error-default-input"
        label="Email address"
        defaultValue="invalid-email"
        helperText="Enter a valid email address"
        data-audit-id="mui-textfield-error-default"
        slotProps={{
          inputLabel: {
            id: "mui-textfield-error-default-label",
          },
          formHelperText: {
            id: "mui-textfield-error-default-helper-text",
          },
          htmlInput: {
            "data-audit-id": "mui-textfield-error-default-html-input",
          },
        }}
      />
    ),
  },

];
