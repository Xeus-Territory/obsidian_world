// @ts-ignore: not a module, see Darkmode.tsx for why
import pageActionsScript from "./scripts/pageActions.inline"
import styles from "./styles/pageActions.scss"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { AiScope, showsActions } from "../util/aiAccess"
import { pageUrl } from "../util/agentMarkdown"

type OpenInTarget = "claude" | "chatgpt"

export interface PageActionsOptions extends AiScope {
  /** Master switch. false = no row on any page. */
  enabled: boolean
  /** Which "Open in ..." links to show. */
  openIn: OpenInTarget[]
}

const defaultOptions: PageActionsOptions = {
  enabled: true,
  include: [],
  exclude: [],
  openIn: ["claude", "chatgpt"],
}

// These prefill URLs are undocumented and can change (the claude.ai web form is reported as
// unreliable; only a `claude://` desktop deep link is documented). The click handler also copies
// the prompt to the clipboard, so the links stay useful even if the prefill is ignored.
// `hints=search` asks ChatGPT to browse, which it needs to read the page.
const TARGETS: Record<OpenInTarget, { label: string; href: (prompt: string) => string }> = {
  claude: {
    label: "Open in Claude",
    href: (prompt) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`,
  },
  chatgpt: {
    label: "Open in ChatGPT",
    href: (prompt) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}&hints=search`,
  },
}

export default ((userOpts?: Partial<PageActionsOptions>) => {
  const opts: PageActionsOptions = { ...defaultOptions, ...userOpts }

  const PageActions: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
    const slug = fileData.slug
    if (!opts.enabled || !slug || !cfg.baseUrl) return null
    if (!showsActions(slug, fileData.frontmatter, opts)) return null

    const url = pageUrl(cfg.baseUrl, slug)
    const prompt =
      `Read ${url} and answer my questions about it. ` +
      `An index of this site for AI is at https://${cfg.baseUrl}/llms.txt`

    // SEO: no crawlable internal links here. Copy/Download are buttons, the Open-in links are
    // external + nofollow, and data-nosnippet keeps these labels out of search snippets.
    return (
      <div
        class={classNames(displayClass, "page-actions")}
        data-nosnippet=""
        role="group"
        aria-label="Use this page with AI"
      >
        <div class="page-actions-menu-wrap">
          <button
            type="button"
            class="page-action page-actions-toggle"
            data-action="menu"
            aria-haspopup="menu"
            aria-expanded="false"
          >
            Use with AI <span aria-hidden="true">▾</span>
          </button>
          <div class="page-actions-menu" role="menu" hidden>
            <button type="button" role="menuitem" data-action="copy">
              Copy as Markdown
            </button>
            <button type="button" role="menuitem" data-action="copy-prompt">
              Copy for another AI
            </button>
            <button type="button" role="menuitem" data-action="download">
              Download .md
            </button>
            {opts.openIn.map((target) => (
              <a
                role="menuitem"
                data-action="open"
                data-prompt={prompt}
                href={TARGETS[target].href(prompt)}
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                {TARGETS[target].label}
              </a>
            ))}
          </div>
        </div>
        <span class="page-actions-status" role="status" aria-live="polite"></span>
      </div>
    )
  }

  PageActions.afterDOMLoaded = pageActionsScript
  PageActions.css = styles
  return PageActions
}) satisfies QuartzComponentConstructor
