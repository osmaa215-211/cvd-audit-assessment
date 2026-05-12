/*

auditComponents.ts

License: Apache License 2.0
Author: Muhammad Anan Osman

Define audit components for CVD audit from
Bootstrap, Chakra UI, Fluent UI and Material UI

*/

import { bootstrapComponents } from "./bootstrapComponents";
import { chakraComponents } from "./chakraComponents";
import { fluentComponents } from "./fluentComponents";
import { muiComponents } from "./muiComponents";
import type { AuditComponent } from "./auditTypes";

export const auditComponents: AuditComponent[] = [
  ...bootstrapComponents,
  ...muiComponents,
  ...fluentComponents,
  ...chakraComponents,
];