import type { PluginConfig } from "ftc-panels"

export const config: PluginConfig = {
  id: "com.bylazar.configurables",
  name: "Configurables",
  letterName: "C",
  description: "Configurable variables for Panels",
  websiteURL: "https://panels.bylazar.com/docs/com.bylazar.configurables/",
  mavenURL: "https://mymaven.bylazar.com/releases",
  packageString: "com.bylazar:configurables:<VERSION>",
  version: "1.0.8",
  pluginsCoreVersion: "1.1.44",
  author: "Lazar",
  components: [
    {
      type: "widget",
      id: "Configurables",
      filepath: "src/widgets/configurables/Configurables.svelte",
    },
    {
      type: "widget",
      id: "ChangedConfigurables",
      filepath: "src/widgets/changed/ChangedConfigurables.svelte",
    },
    {
      type: "docs",
      id: "Homepage",
      filepath: "src/docs/Homepage.svelte",
    },
  ],
  manager: "src/manager.ts",
  templates: [],
  includedPluginsIDs: [],
  changelog: [
    {
      version: "1.0.8",
      release_date: "17.12.2026",
      changes: [
        { type: "added", description: "Added search to the Configurables widget, filtering by class title or field name (issue #31)", upgrading: "" },
        { type: "added", description: "Added support for Char, boxed Character, and CharArray configurable fields, contributed via PR #34", upgrading: "" },
      ],
    },
    {
      version: "1.0.7",
      release_date: "3.10.2026",
      changes: [{ type: "added", description: "Sloth-aware configurable scanning and unloading, with class-based refresh APIs, contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15", upgrading: "Use refreshClass(Class) in Java or refreshClass(KClass) in Kotlin; add the Dairy releases repository to resolve Sloth dependencies." }],
    },
    {
      version: "1.0.6",
      release_date: "3.10.2026",
      changes: [{ type: "other", description: "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44", upgrading: "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15." }],
    },
    {
      version: "1.0.5",
      release_date: "6.12.2025",
      changes: [
        {
          type: "added",
          description: "Added sorter annotation",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.4",
      release_date: "1.11.2025",
      changes: [
        {
          type: "other",
          description: "Updated Panels Core to 1.0.4",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.3",
      release_date: "9.09.2025",
      changes: [
        {
          type: "other",
          description: "Updated SDK to 11.0.0",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.2",
      release_date: "31.08.2025",
      changes: [
        {
          type: "docs",
          description: "One page docs",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.1",
      release_date: "27.08.2025",
      changes: [
        {
          type: "other",
          description: "Updated ftc-panels to 1.1.44",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.0",
      release_date: "26.08.2025",
      changes: [
        {
          type: "other",
          description: "First release",
          upgrading: "",
        },
      ],
    },
  ],
}
