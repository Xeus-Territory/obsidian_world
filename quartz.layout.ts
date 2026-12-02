import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { SimpleSlug } from "./quartz/util/path"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  footer: Component.Footer({
    links: {
      "GitHub": "https://github.com/Xeus-Territory",
      "Linkedin": "https://www.linkedin.com/in/xeusnguyen/",
      "Medium": "https://medium.com/@XeusNguyen",
      "Youtube": "https://www.youtube.com/@xeusnguyen",
      "HackMD": "https://hackmd.io/@xeusnguyen",
      "Twitter": "https://twitter.com/XeusNguyen",
      "Viblo": "https://viblo.asia/u/Xeus-Territory",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
    // Copy / Download / Open-in-AI buttons. Scope + switches: quartz/util/aiAccess.ts
    // (per note: `ai-actions: false` in frontmatter hides the row)
    Component.PageActions({
      enabled: true,
      include: ["Tech-Second-Brain"],
      openIn: ["claude", "chatgpt"],
    }),
    Component.Lightbox(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Search(),
    Component.Darkmode(),
    Component.DesktopOnly(
      Component.Explorer({
        mapFn: (node) => {
          if (node.depth > 0)
            {
              if (node.file) {
                if (node.displayName.length > 16)  {
                  node.displayName = "📄 " + node.displayName.substring(0, 15) + "..."
                }
                else {
                  node.displayName = "📄 " + node.displayName
                }
              }
              else {
                node.displayName = "📁 " + node.displayName
              }
            }
        }
      })
    )
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Search(),
    Component.Darkmode(),
    Component.DesktopOnly(Component.Explorer()),
  ],
  right: [],
}
