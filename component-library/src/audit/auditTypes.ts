/*

auditTypes.ts

License: Apache License 2.0
Author: Muhammad Anan Osman

Controlled schema for defining final component gallery

*/

import type { ReactNode } from "react"; // Import ReactNode type

export type AuditLibrary =
  | "Bootstrap" // Bootstrap
  | "Material UI" // Material UI
  | "Fluent UI" // Fluent UI
  | "Chakra UI"; // Chakra UI

export type AuditComponent = {
  componentId: string;
  library: AuditLibrary;
  category: string;
  variant: string;
  state: string;
  description: string;
  render: () => ReactNode;
};