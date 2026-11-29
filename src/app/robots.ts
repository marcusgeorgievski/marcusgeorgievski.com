import type { MetadataRoute } from "next";

// AI training, AI search/answer and bulk-scraping crawlers. Normal search
// engines (Googlebot, Bingbot, Applebot, DuckDuckBot...) and link-preview bots
// (Slackbot, Twitterbot, LinkedInBot, facebookexternalhit, Discordbot...) are
// deliberately not listed so SEO and link previews keep working.
// robots.txt is honoured by reputable crawlers only; enforcement is the
// hosting firewall's job.
const AI_BOTS = [
  // OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Claude-Web",
  "anthropic-ai",
  // Google AI (does not affect Google Search)
  "Google-Extended",
  "Google-CloudVertexBot",
  "GoogleOther",
  // Apple AI (does not affect Applebot search)
  "Applebot-Extended",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Meta AI (facebookexternalhit, used for link previews, is not listed)
  "meta-externalagent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  // Others
  "Amazonbot",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "MistralAI-User",
  "DuckAssistBot",
  "AI2Bot",
  "Ai2Bot-Dolma",
  "Diffbot",
  "YouBot",
  "Timpibot",
  "ImagesiftBot",
  "Omgilibot",
  "omgili",
  "Webzio-Extended",
  "img2dataset",
  "Kangaroo Bot",
  "PanguBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_BOTS, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://marcusgeorgievski.com/sitemap.xml",
  };
}
