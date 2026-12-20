/* global CMS */
// Editor add-ons for Dotwisee posts.

// "Chart" block: writes the same ```chart YAML block that docs/POSTING.md describes.
const CHART_TEMPLATE = [
  "type: bar",
  'title: "What the chart shows, year"',
  'subtitle: "Unit, e.g. US dollars per month"',
  'source: "Dataset name"',
  'sourceUrl: "https://..."',
  "data:",
  "  - [Country A, 100]",
  "  - [Country B, 40]",
].join("\n");

CMS.registerEditorComponent({
  id: "chart",
  label: "Chart",
  fields: [
    {
      name: "spec",
      label: "Chart settings (YAML)",
      widget: "text",
      default: CHART_TEMPLATE,
      hint: "type: bar, column, dot or line. See docs/POSTING.md for every option. No country is highlighted unless you add highlight: [Name].",
    },
  ],
  pattern: /^```chart[^\n]*\n([\s\S]*?)\n```$/,
  fromBlock: (match) => ({ spec: match[1] }),
  toBlock: (data) => "```chart\n" + String(data.spec || "").replace(/\s+$/, "") + "\n```",
  toPreview: (data) =>
    '<pre style="background:#eef4fd;border:1px solid #257de0;border-radius:6px;padding:10px;font-size:12px;white-space:pre-wrap">' +
    "📊 Chart (drawn on the live site)\n\n" +
    String(data.spec || "").replace(/&/g, "&amp;").replace(/</g, "&lt;") +
    "</pre>",
});
