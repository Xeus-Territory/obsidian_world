import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import FolderCards from "./quartz/components/pages/FolderCards"
import TagCards from "./quartz/components/pages/TagCards"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "xeusnguyen.xyz",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "umami",
      host: "https://analytics.xeusnguyen.xyz/script.js",
      websiteId: "99cbd603-4727-45e5-b82d-4963f8c27981",
    },
    locale: "en-US",
    baseUrl: "wiki.xeusnguyen.xyz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      cdnCaching: true,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#faf8f8",
          lightgray: "#e5e5e5",
          gray: "#b8b8b8",
          darkgray: "#4e4e4e",
          dark: "#2b2b2b",
          secondary: "#284b63",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
        },
        darkMode: {
          light: "#161618",
          lightgray: "#393639",
          gray: "#646464",
          darkgray: "#d4d4d4",
          dark: "#ebebec",
          secondary: "#7b97aa",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        // you can add 'git' here for last modified from Git
        // if you do rely on git for dates, ensure defaultDateType is 'modified'
        priority: ["frontmatter", "filesystem"],
      }),
      Plugin.Latex({ renderEngine: "katex" }),
      Plugin.SyntaxHighlighting(),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources({ fontOrigin: "googleFonts" }),
      Plugin.ContentPage(),
      Plugin.FolderPage({ pageBody: FolderCards() }),
      Plugin.TagPage({ pageBody: TagCards() }),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      // AI-friendly files: /llms.txt (index) and /llms-<topic>.txt (markdown bundles).
      // Scope and switches: see quartz/util/aiAccess.ts. Per note: `llms: false` in frontmatter.
      Plugin.LlmsTxt({
        enabled: true,
        include: ["Tech-Second-Brain"],
        exclude: [],
        summary:
          "A personal tech second brain: curated link collections ('Awesome' lists), how-to guides and learning notes on DevOps, Kubernetes, cloud, security and AI/ML.",
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
