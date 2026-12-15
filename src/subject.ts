import { define_subject } from "@opus-perpetuus/imperium-core-kit";
import pkg from "../package.json" with { type: "json" };
import { reports_module } from "./modules/reports/reports.routes.ts";
import { reports_pdf_setting_module } from "./modules/reports-pdf-setting/reports-pdf-setting.routes.ts";
import { seed_demo } from "./seed.ts";
import { CORONIUM_LOGO_ICON } from "./logo/coronium-logo.ts";

export const SUBJECT = define_subject({
  id: "SUBJECT-reportes",
  name: "Reportes",
  icon: CORONIUM_LOGO_ICON,
  version: pkg.version,
  image: `ghcr.io/opus-perpetuus/subject-reportes:${pkg.version}`,
  compat: { nox: ">=13.83.0", kit: "^13.0.0" },
  requires: { core: "13.83.0", front: "13.83.0" },
  schema_version: 1,
  menu_root: {
    id: "reportes.root",
    label: "Reportes",
    order: 0,
  },
  modules: [reports_module, reports_pdf_setting_module],
  seed: seed_demo,
});

export const KIRLET = SUBJECT;
