import { load as yamlLoad } from "js-yaml";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // Rewrites root-relative links if the site is ever built with --pathprefix (e.g. for
  // noelleselin.github.io/mercurystories/). The live site at www.mercurystories.org needs no prefix.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addDataExtension("yml,yaml", (contents) => yamlLoad(contents));

  // Static files copied as-is
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/.nojekyll");

  // Stories: by chapter number (the "About the Book" intro, which has none, comes first)
  eleventyConfig.addCollection("storiesSorted", (api) =>
    api.getFilteredByTag("stories").sort((a, b) => (a.data.chapter ?? 0) - (b.data.chapter ?? 0))
  );
  // Events newest first, split into upcoming and past by today's date at build time
  const events = (api) => api.getFilteredByTag("events").sort((a, b) => b.date - a.date);
  const today = () => new Date(new Date().toISOString().slice(0, 10));
  eleventyConfig.addCollection("upcomingEvents", (api) => events(api).filter((e) => e.date >= today()).reverse());
  eleventyConfig.addCollection("pastEvents", (api) => events(api).filter((e) => e.date < today()));

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("excerpt", (html, n = 220) => {
    const t = String(html || "").replace(/<figcaption[\s\S]*?<\/figcaption>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, t.lastIndexOf(" ", n)) + "…" : t;
  });
  // Inline Markdown (for short text in YAML files, e.g. *italics*)
  const mdLib = markdownIt({ html: true, typographer: false });
  eleventyConfig.addFilter("md", (s) => mdLib.renderInline(String(s || "")));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
