// Auto-generated file — do not edit directly
import { type PluginConfig } from "ftc-panels"

export const simpleModules: PluginConfig[] = [
  {
    "id": "com.bylazar.themes",
    "name": "Themes",
    "letterName": "T",
    "description": "Plugin for Panels that implements custom theming with saving and preset sharing.",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.themes/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:themes:<VERSION>",
    "version": "1.0.5",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Theme Manager",
        "filepath": "src/widgets/Color.svelte"
      },
      {
        "type": "navlet",
        "id": "Colors Preview",
        "filepath": "src/navlets/Preview.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.telemetry",
    "name": "Telemetry",
    "letterName": "T",
    "description": "Text-Based Telemetry",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.telemetry/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:telemetry:<VERSION>",
    "version": "1.0.7",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Telemetry",
        "filepath": "src/widgets/Telemetry.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.7",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "23.10.2025",
        "changes": [
          {
            "type": "added",
            "description": "Support for addLine",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Support for setMsTransmissionInterval",
            "upgrading": ""
          },
          {
            "type": "fixed",
            "description": "Telemetry fails to process %% formatter",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "04.09.2025",
        "changes": [
          {
            "type": "added",
            "description": "FTC Style telemetry & Joined Wrapper",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.battery",
    "name": "Battery",
    "letterName": "B",
    "description": "Battery Utils for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.battery/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:battery:<VERSION>",
    "version": "1.0.5",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "navlet",
        "id": "Battery",
        "filepath": "src/navlets/Battery.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.docs",
    "name": "Docs",
    "letterName": "D",
    "description": "Docs Plugin for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.docs/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:docs:<VERSION>",
    "version": "1.0.9",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "docs",
        "id": "Overview",
        "filepath": "src/docs/Overview.svelte"
      },
      {
        "type": "docs",
        "id": "Prerequisites",
        "filepath": "src/docs/Prerequisites.svelte"
      },
      {
        "type": "docs",
        "id": "Accessing Panels",
        "filepath": "src/docs/Accessing.svelte"
      },
      {
        "type": "docs",
        "id": "Plugins Development",
        "filepath": "src/docs/PluginsDev.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.9",
        "release_date": "7.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Kotlin Setup Guide now requires kotlin-gradle-plugin 2.4.10 or newer, matching the Kotlin version Panels is built with",
            "upgrading": "Kotlin users must update kotlin-gradle-plugin to 2.4.10 or newer to consume Panels/FullPanels."
          }
        ]
      },
      {
        "version": "1.0.8",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Prerequisites now document the required Dairy Maven repository for Sloth, no longer instruct changing compileSdk/minSdk, and include clearer update steps",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.7",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Added warning for people that don't read entire install guide",
            "upgrading": ""
          },
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Fixed Quickstart links",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Fixed Kotlin Installation Guide",
            "upgrading": ""
          },
          {
            "type": "docs",
            "description": "Added Java & Kotlin Quickstarts links",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.graph",
    "name": "Graph",
    "letterName": "G",
    "description": "Graphs for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.graph",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:graph:<VERSION>",
    "version": "1.0.6",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Graph",
        "filepath": "src/widgets/Graph.svelte"
      },
      {
        "type": "docs",
        "id": "Overview",
        "filepath": "src/docs/Overview.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "8.10.2025",
        "changes": [
          {
            "type": "changed",
            "description": "Graph Rewrite",
            "upgrading": ""
          },
          {
            "type": "deprecated",
            "description": "Removed GraphManager",
            "upgrading": "Change your code to only use Telemetry for printing graph variables."
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Basic docs",
            "upgrading": ""
          },
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.lights",
    "name": "Lights",
    "letterName": "L",
    "description": "Gobilda Light-Based Telemetry",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.lights/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:lights:<VERSION>",
    "version": "1.0.5",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Lights",
        "filepath": "src/widgets/Lights.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.field",
    "name": "Field",
    "letterName": "F",
    "description": "Field Drawing for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.field/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:field:<VERSION>",
    "version": "1.0.11",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Field",
        "filepath": "src/widgets/Field.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.11",
        "release_date": "17.12.2026",
        "changes": [
          {
            "type": "added",
            "description": "Added cursor heading rotation for rectangles, lines, and images via setCursorHeading, setCursorHeadingDegrees, and the cursorHeading property (issue #17)",
            "upgrading": "Update Field to 1.0.11 or FullPanels to 1.0.21."
          }
        ]
      },
      {
        "version": "1.0.10",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling while retaining validated frontend assets and BIOBUZZ field presets",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.9",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.8",
        "release_date": "2.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Restored packaged web assets and compatibility with the published Panels core so the BIOBUZZ Field widget is available",
            "upgrading": "Update FullPanels to 1.0.14 or Field to 1.0.8."
          }
        ]
      },
      {
        "version": "1.0.7",
        "release_date": "13.09.2026",
        "changes": [
          {
            "type": "added",
            "description": "Added BIOBUZZ light and dark field images",
            "upgrading": "BIOBUZZ is now the default field image. DECODE images remain available."
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "6.12.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Resolved issue with field and OS zoom level",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "14.11.2025",
        "changes": [
          {
            "type": "added",
            "description": "Custom Presets can be shown in widget & minor bug fixes",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Added Decode Field Images",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Removed test docs page",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.gamepad",
    "name": "Gamepad",
    "letterName": "G",
    "description": "Gamepad Plugin for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.gamepad/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:gamepad:<VERSION>",
    "version": "1.0.6",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "First Gamepad",
        "filepath": "src/widgets/FirstGamepad.svelte"
      },
      {
        "type": "widget",
        "id": "Second Gamepad",
        "filepath": "src/widgets/SecondGamepad.svelte"
      },
      {
        "type": "widget",
        "id": "Combined Gamepad",
        "filepath": "src/widgets/CombinedGamepad.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "31.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed gamepad front asset",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.limelightproxy",
    "name": "Limelight Proxy",
    "letterName": "LLP",
    "description": "Limelight Proxy for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.limelightproxy/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:limelightproxy:<VERSION>",
    "version": "1.0.6",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "CameraStream",
        "filepath": "src/widgets/CameraStream.svelte"
      },
      {
        "type": "widget",
        "id": "Dashboard",
        "filepath": "src/widgets/Dashboard.svelte"
      },
      {
        "type": "widget",
        "id": "Stats",
        "filepath": "src/widgets/Stats.svelte"
      },
      {
        "type": "navlet",
        "id": "Temperature",
        "filepath": "src/navlets/Temperature.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "6.12.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed issue with camera proxy crashing the app.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.camerastream",
    "name": "Camera Stream",
    "letterName": "CS",
    "description": "Webcam stream utils for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.camerastream/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:camerastream:<VERSION>",
    "version": "1.0.2",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Camera Stream",
        "filepath": "src/navlets/CameraStream.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.2",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.opmodecontrol",
    "name": "OpMode Control",
    "letterName": "OC",
    "description": "OpMode Control for FTC Robots",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.opmodecontrol/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:opmodecontrol:<VERSION>",
    "version": "1.0.6",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "OpModes Control",
        "filepath": "src/control/ControlWidget.svelte"
      },
      {
        "type": "widget",
        "id": "OpModes Timer",
        "filepath": "src/control/TimerWidget.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.6",
        "release_date": "17.12.2026",
        "changes": [
          {
            "type": "added",
            "description": "Added Utility OpMode support, listing utilities separately with their descriptions",
            "upgrading": ""
          },
          {
            "type": "fixed",
            "description": "Hide the empty description separator for Utility OpModes without a description",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "added",
            "description": "Sloth-aware OpMode discovery and list updates after class loading and unloading, contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15",
            "upgrading": "Add the Dairy releases repository to resolve Sloth dependencies."
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.fullpanels",
    "name": "Full Panels",
    "letterName": "FP",
    "description": "Full Panels Installation",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.fullpanels/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:fullpanels:<VERSION>",
    "version": "1.0.21",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [
      {
        "name": "Default",
        "navlets": [
          {
            "navletID": "Battery",
            "pluginID": "com.bylazar.battery"
          },
          {
            "navletID": "Ping",
            "pluginID": "com.bylazar.pinger"
          }
        ],
        "widgets": [
          {
            "x": 0,
            "y": 0,
            "w": 5,
            "h": 4,
            "widgets": [
              {
                "pluginID": "com.bylazar.opmodecontrol",
                "widgetID": "OpModes Control"
              }
            ]
          },
          {
            "x": 5,
            "y": 0,
            "w": 6,
            "h": 12,
            "widgets": [
              {
                "pluginID": "com.bylazar.configurables",
                "widgetID": "Configurables"
              },
              {
                "pluginID": "com.bylazar.configurables",
                "widgetID": "ChangedConfigurables"
              }
            ]
          },
          {
            "x": 0,
            "y": 4,
            "w": 5,
            "h": 8,
            "widgets": [
              {
                "pluginID": "com.bylazar.gamepad",
                "widgetID": "Combined Gamepad"
              },
              {
                "pluginID": "com.bylazar.capture",
                "widgetID": "Capture"
              }
            ]
          },
          {
            "x": 11,
            "y": 0,
            "w": 5,
            "h": 9,
            "widgets": [
              {
                "pluginID": "com.bylazar.field",
                "widgetID": "Field"
              }
            ]
          },
          {
            "x": 11,
            "y": 9,
            "w": 5,
            "h": 3,
            "widgets": [
              {
                "pluginID": "com.bylazar.telemetry",
                "widgetID": "Telemetry"
              }
            ]
          }
        ]
      }
    ],
    "includedPluginsIDs": [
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
      "com.bylazar.camerastream"
    ],
    "changelog": [
      {
        "version": "1.0.21",
        "release_date": "17.12.2026",
        "changes": [
          {
            "type": "added",
            "description": "Updated Configurables to 1.0.8 with search by class title or field name (issue #31) and support for Char, boxed Character, and CharArray configurable fields",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Updated Field to 1.0.11 with cursor heading rotation for rectangles, lines, and images (issue #17)",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Updated OpModeControl to 1.0.6 with Utility OpMode support and cleaner Utility labels",
            "upgrading": ""
          },
          {
            "type": "fixed",
            "description": "Updated Panels core to 1.0.10 so class scanning no longer runs static initializers in app classes",
            "upgrading": "Update FullPanels to 1.0.21. Frontend core compatibility remains 1.1.44."
          }
        ]
      },
      {
        "version": "1.0.20",
        "release_date": "7.11.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Updated Panels core to 1.0.9, which keeps the dashboard working after Restart Robot (issue #24) and renders code snippets on plugin documentation pages (issue #22)",
            "upgrading": "Update FullPanels to 1.0.20. Frontend core compatibility remains 1.1.44."
          }
        ]
      },
      {
        "version": "1.0.19",
        "release_date": "19.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Updated Panels core to 1.0.8 so the Enable/Disable Panels OpMode's saved state survives robot restarts (issue #21)",
            "upgrading": "Update FullPanels to 1.0.19, then disable Panels once using the Enable/Disable Panels OpMode. Frontend core compatibility remains 1.1.44."
          }
        ]
      },
      {
        "version": "1.0.18",
        "release_date": "7.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Updated Docs to 1.0.9, which now requires kotlin-gradle-plugin 2.4.10 or newer for Kotlin consumers",
            "upgrading": "Update the FullPanels dependency to 1.0.18. Kotlin users must use kotlin-gradle-plugin 2.4.10 or newer."
          }
        ]
      },
      {
        "version": "1.0.17",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Updated Docs to 1.0.8 with corrected Prerequisites (Dairy repository for Sloth, default compileSdk guidance, clearer update steps)",
            "upgrading": "Update the FullPanels dependency to 1.0.17. No compileSdk/minSdk changes are needed."
          }
        ]
      },
      {
        "version": "1.0.16",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "added",
            "description": "Integrated Sloth support and Dairy build improvements contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15; updated all included modules while retaining official com.bylazar Maven coordinates and frontend core 1.1.44",
            "upgrading": "Update FullPanels to 1.0.16 and add maven { url = uri(\"https://repo.dairy.foundation/releases\") } to your repositories for Sloth dependencies. FTC SDK 12.0.0 is required."
          }
        ]
      },
      {
        "version": "1.0.15",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels and all included plugins for FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and the FullPanels dependency to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.14",
        "release_date": "2.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Restored packaged web assets and updated Field to 1.0.8 to restore the BIOBUZZ Field widget",
            "upgrading": "Update the FullPanels dependency to 1.0.14."
          }
        ]
      },
      {
        "version": "1.0.13",
        "release_date": "13.09.2026",
        "changes": [
          {
            "type": "other",
            "description": "Updated Field to 1.0.7 with BIOBUZZ field images",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.12",
        "release_date": "12.12.2025",
        "changes": [
          {
            "type": "other",
            "description": "Reduced Panels logs amount",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.11",
        "release_date": "6.12.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Field to 1.0.6, Limelight Proxy to 1.0.4, and Configurables to 1.0.5",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.10",
        "release_date": "14.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Field Plugin to 1.0.5",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.9",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "added",
            "description": "Added Camera Stream Plugin",
            "upgrading": ""
          },
          {
            "type": "other",
            "description": "Updated all other plugins",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.8",
        "release_date": "23.10.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Telemetry Plugin to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.7",
        "release_date": "8.10.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Graph Plugin to 1.0.3",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0 & Decode Field Images",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "04.09.2025",
        "changes": [
          {
            "type": "added",
            "description": "Updated Telemetry to 1.0.2",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "31.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "One page docs for updated plugins",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Removed old version fetcher from docs",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Added graph & lights to full-panels",
            "upgrading": ""
          },
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44 && all plugins",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "added",
            "description": "Updated Docs to 1.0.2",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "added",
            "description": "Updated Docs to 1.0.1",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Updated Field to 1.0.1",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.utils",
    "name": "Utils",
    "letterName": "U",
    "description": "Utils for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.utils/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:utils:<VERSION>",
    "version": "1.0.6",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "31.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "One page docs",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.configurables",
    "name": "Configurables",
    "letterName": "C",
    "description": "Configurable variables for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.configurables/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:configurables:<VERSION>",
    "version": "1.0.8",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "components": [
      {
        "type": "widget",
        "id": "Configurables",
        "filepath": "src/widgets/configurables/Configurables.svelte"
      },
      {
        "type": "widget",
        "id": "ChangedConfigurables",
        "filepath": "src/widgets/changed/ChangedConfigurables.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "manager": "src/manager.ts",
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.8",
        "release_date": "17.12.2026",
        "changes": [
          {
            "type": "added",
            "description": "Added search to the Configurables widget, filtering by class title or field name (issue #31)",
            "upgrading": ""
          },
          {
            "type": "added",
            "description": "Added support for Char, boxed Character, and CharArray configurable fields, contributed via PR #34",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.7",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "added",
            "description": "Sloth-aware configurable scanning and unloading, with class-based refresh APIs, contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15",
            "upgrading": "Use refreshClass(Class) in Java or refreshClass(KClass) in Kotlin; add the Dairy releases repository to resolve Sloth dependencies."
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "6.12.2025",
        "changes": [
          {
            "type": "added",
            "description": "Added sorter annotation",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "31.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "One page docs",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.pinger",
    "name": "Pinger",
    "letterName": "P",
    "description": "Latency Test for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.pinger/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:pinger:<VERSION>",
    "version": "1.0.5",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "navlet",
        "id": "Ping",
        "filepath": "src/navlets/Ping.svelte"
      },
      {
        "type": "docs",
        "id": "Overview",
        "filepath": "src/docs/Overview.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.capture",
    "name": "Capture",
    "letterName": "C",
    "description": "Capture Plugin for Panels",
    "websiteURL": "https://panels.bylazar.com/docs/com.bylazar.capture/",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:capture:<VERSION>",
    "version": "1.0.5",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "src/manager.ts",
    "components": [
      {
        "type": "widget",
        "id": "Capture",
        "filepath": "src/widgets/Capture.svelte"
      },
      {
        "type": "docs",
        "id": "Homepage",
        "filepath": "src/docs/Homepage.svelte"
      }
    ],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.5",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Migrated to Dairy build tooling with explicit versions and official Maven publishing",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and Panels to 1.0.6 or FullPanels to 1.0.15."
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated Panels Core to 1.0.4",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.panels",
    "name": "Panels",
    "letterName": "P",
    "description": "Empty Panels Installation ready to be extended",
    "websiteURL": "https://panels.bylazar.com",
    "mavenURL": "https://mymaven.bylazar.com/releases",
    "packageString": "com.bylazar:panels:<VERSION>",
    "version": "1.0.10",
    "pluginsCoreVersion": "1.1.44",
    "author": "Lazar",
    "manager": "",
    "components": [],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.0.10",
        "release_date": "17.12.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Skip static initialization when ClassFinder scans app classes, so class scanning no longer runs app static initializers during Panels startup",
            "upgrading": "Update Panels to 1.0.10 or FullPanels to 1.0.21. Frontend core compatibility remains 1.1.44."
          }
        ]
      },
      {
        "version": "1.0.9",
        "release_date": "7.11.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Stop the existing HTTP and WebSocket servers before rebinding on robot restart, so Panels keeps working after Restart Robot (issue #24)",
            "upgrading": ""
          },
          {
            "type": "fixed",
            "description": "Render code snippets on plugin documentation pages by mounting the docs CodeFormatter on the plugin details page (issue #22)",
            "upgrading": "Update Panels to 1.0.9 or FullPanels to 1.0.20."
          }
        ]
      },
      {
        "version": "1.0.8",
        "release_date": "19.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Preserve the Enable/Disable Panels OpMode's saved state across robot restarts instead of automatically re-enabling Panels (issue #21)",
            "upgrading": "Update Panels to 1.0.8 or FullPanels to 1.0.19, then disable Panels once using the Enable/Disable Panels OpMode."
          }
        ]
      },
      {
        "version": "1.0.7",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "fixed",
            "description": "Improved startup handling and FTC RobotLog diagnostics; integrated Dairy build and publishing improvements contributed by Oscar Chevalier (@Froze-N-Milk) via PR #15",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.6",
        "release_date": "3.10.2026",
        "changes": [
          {
            "type": "other",
            "description": "Built against FTC SDK 12.0.0 with pinned frontend core 1.1.44",
            "upgrading": "Update the FTC SDK to 12.0.0 and use plugins compatible with frontend core 1.1.44."
          }
        ]
      },
      {
        "version": "1.0.5",
        "release_date": "12.12.2025",
        "changes": [
          {
            "type": "other",
            "description": "Reduced logs amount",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.4",
        "release_date": "1.11.2025",
        "changes": [
          {
            "type": "added",
            "description": "Method to get connected clients count (used by CameraStream Plugin)",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.3",
        "release_date": "9.09.2025",
        "changes": [
          {
            "type": "other",
            "description": "Updated SDK to 11.0.0",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.2",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "docs",
            "description": "Added a Core Plugins Section & Fixed UI on Safari",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.1",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Made Panels widgets mobile responsive",
            "upgrading": ""
          },
          {
            "type": "other",
            "description": "Updated ftc-panels to 1.1.44",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.0.0",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "other",
            "description": "First release",
            "upgrading": ""
          }
        ]
      }
    ]
  },
  {
    "id": "com.bylazar.pluginsjscore",
    "name": "Plugins JS Core",
    "letterName": "PJC",
    "description": "Plugins Javascript Core",
    "websiteURL": "https://panels.bylazar.com",
    "mavenURL": "",
    "packageString": "",
    "version": "1.1.43",
    "pluginsCoreVersion": "1.1.43",
    "author": "Lazar",
    "manager": "",
    "components": [],
    "templates": [],
    "includedPluginsIDs": [],
    "changelog": [
      {
        "version": "1.1.43",
        "release_date": "28.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Installed chokidar.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.42",
        "release_date": "28.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed some imports.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.41",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed Overlay component.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.40",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed import for Link in docs.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.39",
        "release_date": "27.08.2025",
        "changes": [
          {
            "type": "deprecated",
            "description": "Moved common docs components for Panels and Docs Website to ftc-panels-docs",
            "upgrading": "Use the new library"
          },
          {
            "type": "fixed",
            "description": "Properly exported typed svelte components.",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.38",
        "release_date": "26.08.2025",
        "changes": [
          {
            "type": "added",
            "description": "Added generic functions to fetch latest versions from GitHub hosted mavens",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.37",
        "release_date": "25.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed docs handling of URL special characters for selected link",
            "upgrading": ""
          },
          {
            "type": "fixed",
            "description": "Fixed JS Core plugin config versions",
            "upgrading": ""
          }
        ]
      },
      {
        "version": "1.1.36",
        "release_date": "25.08.2025",
        "changes": [
          {
            "type": "fixed",
            "description": "Fixed minor docs shared UI logic",
            "upgrading": ""
          }
        ]
      }
    ]
  }
] as const
