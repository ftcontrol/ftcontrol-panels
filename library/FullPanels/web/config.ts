import type { PluginConfig } from "ftc-panels"

export const config: PluginConfig = {
  id: "com.bylazar.fullpanels",
  name: "Full Panels",
  letterName: "FP",
  description: "Full Panels Installation",
  websiteURL: "https://panels.bylazar.com/docs/com.bylazar.fullpanels/",
  mavenURL: "https://mymaven.bylazar.com/releases",
  packageString: "com.bylazar:fullpanels:<VERSION>",
  version: "1.0.21",
  pluginsCoreVersion: "1.1.44",
  author: "Lazar",
  manager: "src/manager.ts",
  components: [
    {
      type: "docs",
      id: "Homepage",
      filepath: "src/docs/Homepage.svelte",
    },
  ],
  templates: [
    {
      name: "Default",
      navlets: [
        { navletID: "Battery", pluginID: "com.bylazar.battery" },
        { navletID: "Ping", pluginID: "com.bylazar.pinger" },
      ],
      widgets: [
        {
          x: 0,
          y: 0,
          w: 5,
          h: 4,
          widgets: [
            {
              pluginID: "com.bylazar.opmodecontrol",
              widgetID: "OpModes Control",
            },
          ],
        },
        {
          x: 5,
          y: 0,
          w: 6,
          h: 12,
          widgets: [
            {
              pluginID: "com.bylazar.configurables",
              widgetID: "Configurables",
            },
            {
              pluginID: "com.bylazar.configurables",
              widgetID: "ChangedConfigurables",
            },
          ],
        },
        {
          x: 0,
          y: 4,
          w: 5,
          h: 8,
          widgets: [
            { pluginID: "com.bylazar.gamepad", widgetID: "Combined Gamepad" },
            { pluginID: "com.bylazar.capture", widgetID: "Capture" },
          ],
        },
        {
          x: 11,
          y: 0,
          w: 5,
          h: 9,
          widgets: [{ pluginID: "com.bylazar.field", widgetID: "Field" }],
        },
        {
          x: 11,
          y: 9,
          w: 5,
          h: 3,
          widgets: [
            { pluginID: "com.bylazar.telemetry", widgetID: "Telemetry" },
          ],
        },
      ],
    },
  ],
  includedPluginsIDs: [
    "com.bylazar.panels",
    "com.bylazar.battery",
    "com.bylazar.capture",
    "com.bylazar.configurables",
    "com.bylazar.docs",
    "com.bylazar.field",
    "com.bylazar.gamepad",
    "com.bylazar.limelightproxy",
    "com.bylazar.opmodecontrol",
    "com.bylazar.telemetry",
    "com.bylazar.themes",
    "com.bylazar.utils",
    "com.bylazar.pinger",
    "com.bylazar.graph",
    "com.bylazar.lights",
    "com.bylazar.camerastream",
  ],
  changelog: [
    {
      version: "1.0.21",
      release_date: "17.12.2026",
      changes: [
        { type: "added", description: "Updated Configurables to 1.0.8 with search by class title or field name (issue #31) and support for Char, boxed Character, and CharArray configurable fields", upgrading: "" },
        { type: "added", description: "Updated Field to 1.0.11 with cursor heading rotation for rectangles, lines, and images (issue #17)", upgrading: "" },
        { type: "added", description: "Updated OpModeControl to 1.0.6 with Utility OpMode support and cleaner Utility labels", upgrading: "" },
        { type: "fixed", description: "Updated Panels core to 1.0.10 so class scanning no longer runs static initializers in app classes", upgrading: "Update FullPanels to 1.0.21. Frontend core compatibility remains 1.1.44." },
      ],
    },
    {
      version: "1.0.20",
      release_date: "7.11.2026",
      changes: [{ type: "fixed", description: "Updated Panels core to 1.0.9, which keeps the dashboard working after Restart Robot (issue #24) and renders code snippets on plugin documentation pages (issue #22)", upgrading: "Update FullPanels to 1.0.20. Frontend core compatibility remains 1.1.44." }],
    },
    {
      version: "1.0.19",
      release_date: "19.10.2026",
      changes: [{ type: "fixed", description: "Updated Panels core to 1.0.8 so the Enable/Disable Panels OpMode's saved state survives robot restarts (issue #21)", upgrading: "Update FullPanels to 1.0.19, then disable Panels once using the Enable/Disable Panels OpMode. Frontend core compatibility remains 1.1.44." }],
    },
    {
      version: "1.0.18",
      release_date: "7.10.2026",
      changes: [{ type: "fixed", description: "Updated Docs to 1.0.9, which now requires kotlin-gradle-plugin 2.4.10 or newer for Kotlin consumers", upgrading: "Update the FullPanels dependency to 1.0.18. Kotlin users must use kotlin-gradle-plugin 2.4.10 or newer." }],
    },
    {
      version: "1.0.17",
      release_date: "3.10.2026",
      changes: [{ type: "fixed", description: "Updated Docs to 1.0.8 with corrected Prerequisites (Dairy repository for Sloth, default compileSdk guidance, clearer update steps)", upgrading: "Update the FullPanels dependency to 1.0.17. No compileSdk/minSdk changes are needed." }],
    },
    {
      version: "1.0.16",
      release_date: "3.10.2026",
      changes: [{ type: "added", description: "Integrated Sloth support and Dairy build improvements contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15; updated all included modules while retaining official com.bylazar Maven coordinates and frontend core 1.1.44", upgrading: "Update FullPanels to 1.0.16 and add maven { url = uri(\"https://repo.dairy.foundation/releases\") } to your repositories for Sloth dependencies. FTC SDK 12.0.0 is required." }],
    },
    {
      version: "1.0.15",
      release_date: "3.10.2026",
      changes: [{ type: "other", description: "Updated Panels and all included plugins for FTC SDK 12.0.0 with pinned frontend core 1.1.44", upgrading: "Update the FTC SDK to 12.0.0 and the FullPanels dependency to 1.0.15." }],
    },
    {
      version: "1.0.14",
      release_date: "2.10.2026",
      changes: [
        {
          type: "fixed",
          description: "Restored packaged web assets and updated Field to 1.0.8 to restore the BIOBUZZ Field widget",
          upgrading: "Update the FullPanels dependency to 1.0.14.",
        },
      ],
    },
    {
      version: "1.0.13",
      release_date: "13.09.2026",
      changes: [
        {
          type: "other",
          description: "Updated Field to 1.0.7 with BIOBUZZ field images",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.12",
      release_date: "12.12.2025",
      changes: [
        {
          type: "other",
          description: "Reduced Panels logs amount",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.11",
      release_date: "6.12.2025",
      changes: [
        {
          type: "other",
          description:
            "Updated Field to 1.0.6, Limelight Proxy to 1.0.4, and Configurables to 1.0.5",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.10",
      release_date: "14.11.2025",
      changes: [
        {
          type: "other",
          description: "Updated Field Plugin to 1.0.5",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.9",
      release_date: "1.11.2025",
      changes: [
        {
          type: "added",
          description: "Added Camera Stream Plugin",
          upgrading: "",
        },
        {
          type: "other",
          description: "Updated all other plugins",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.8",
      release_date: "23.10.2025",
      changes: [
        {
          type: "other",
          description: "Updated Telemetry Plugin to 1.0.4",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.7",
      release_date: "8.10.2025",
      changes: [
        {
          type: "other",
          description: "Updated Graph Plugin to 1.0.3",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.6",
      release_date: "9.09.2025",
      changes: [
        {
          type: "other",
          description: "Updated SDK to 11.0.0 & Decode Field Images",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.5",
      release_date: "04.09.2025",
      changes: [
        {
          type: "added",
          description: "Updated Telemetry to 1.0.2",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.4",
      release_date: "31.08.2025",
      changes: [
        {
          type: "docs",
          description: "One page docs for updated plugins",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.3",
      release_date: "27.08.2025",
      changes: [
        {
          type: "docs",
          description: "Removed old version fetcher from docs",
          upgrading: "",
        },
        {
          type: "added",
          description: "Added graph & lights to full-panels",
          upgrading: "",
        },
        {
          type: "other",
          description: "Updated ftc-panels to 1.1.44 && all plugins",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.2",
      release_date: "26.08.2025",
      changes: [
        {
          type: "added",
          description: "Updated Docs to 1.0.2",
          upgrading: "",
        },
      ],
    },
    {
      version: "1.0.1",
      release_date: "26.08.2025",
      changes: [
        {
          type: "added",
          description: "Updated Docs to 1.0.1",
          upgrading: "",
        },
        {
          type: "added",
          description: "Updated Field to 1.0.1",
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
