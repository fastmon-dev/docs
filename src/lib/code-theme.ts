import type { ThemeRegistration } from "shiki";

// The one syntax theme of the docs. Code sits on the dark code surface in both
// modes, as on fastmon.eu, and takes its colors from the brand palette:
// periwinkle for the language, steel for values, ember for literals.
const FG = "#f4f5f6";
const MUTED = "#aab1b9";
const FAINT = "#939ca6";
const PERIWINKLE = "#a8bcef";
const PERIWINKLE_SOFT = "#d3dffc";
const STEEL = "#97abbf";
const EMBER = "#ec7a44";

export const fastmonCodeTheme: ThemeRegistration = {
  name: "fastmon",
  type: "dark",
  colors: {
    "editor.background": "#151617",
    "editor.foreground": FG,
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: FAINT } },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator", "meta.tag punctuation"],
      settings: { foreground: MUTED },
    },
    {
      scope: [
        "keyword",
        "storage",
        "entity.name.tag",
        "support.type.property-name.css",
        "keyword.operator.new",
        "keyword.operator.expression",
      ],
      settings: { foreground: PERIWINKLE },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "entity.other.attribute-name",
        "entity.name.type",
        "support.class",
        "support.type",
      ],
      settings: { foreground: PERIWINKLE_SOFT },
    },
    {
      scope: [
        "string",
        "punctuation.definition.string",
        "meta.property-name",
        "support.type.property-name",
        "variable.other.env",
      ],
      settings: { foreground: STEEL },
    },
    {
      scope: [
        "constant",
        "constant.numeric",
        "constant.language",
        "variable.parameter",
        "markup.inserted",
      ],
      settings: { foreground: EMBER },
    },
    { scope: ["variable", "meta.definition.variable"], settings: { foreground: FG } },
  ],
};

export const codeThemes = { light: fastmonCodeTheme, dark: fastmonCodeTheme };
