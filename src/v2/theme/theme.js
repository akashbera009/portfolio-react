// v2 theme — single source of truth for all design tokens.
// Every color that appears in a v2 CSS file must live here first.
// CSS files consume these via the custom properties defined in
// src/v2/theme/variables.css (update both files together when changing a value).
//
// The dark palette below matches the actual GitHub-dark-inspired palette used
// across all v2 screens. The light section is a future placeholder.

export const theme = {
  dark: {
    // ── Text ──────────────────────────────────────────────────────────────
    textPrimary:          "#f0f6fc",
    textSecondary:        "#9198a1",
    textMuted:            "#c0c6d0",
    textFaint:            "#afb4bb",
    textSubtle:           "#6e7681",
    textGray:             "#b8b8b8",
    textDim:              "#cccccc",
    textWhite:            "#ffffff",
    textGreeting:         "rgba(255,255,255,0.55)",
    textTerminalPrompt:   "rgba(236,236,236,0.6)",
    textPlaceholder:      "rgba(255,255,255,0.18)",

    // ── Brand accents ─────────────────────────────────────────────────────
    blue:                 "#4493f8",   // primary accent
    purple:               "#665af0",   // secondary accent
    green:                "#238636",   // success / hackathon link
    cyan:                 "#149cea",   // info / hackathon role
    violet:               "#7678f1",   // terminal send button
    violetHover:          "#8789f0",   // terminal send button hover
    social:               "#5865f2",   // social cube icon brand color

    // ── Terminal ──────────────────────────────────────────────────────────
    terminalDotRed:       "#ff5f56",
    terminalDotYellow:    "#ffbd2e",
    terminalDotGreen:     "#27c93f",
    terminalSuccess:      "#1cae46",   // checkmark green
    terminalHighlight:    "#9092ff",   // keyword highlight
    terminalInput:        "#4493f8",   // input text color (= blue)
    terminalHeader:       "#000000",
    terminalBg:           "rgba(34,34,34,0.55)",

    // ── Backgrounds (night base #0d1117) ──────────────────────────────────
    bg:                   "#0d1117",
    bg45:                 "rgba(13,17,23,0.45)",
    bg55:                 "rgba(13,17,23,0.55)",
    bg60:                 "rgba(13,17,23,0.60)",
    bg70:                 "rgba(13,17,23,0.70)",
    bg80:                 "rgba(13,17,23,0.80)",
    bg85:                 "rgba(13,17,23,0.85)",

    // ── Backgrounds (slate surface #161b22) ───────────────────────────────
    bgSlate45:            "rgba(22,27,34,0.45)",
    bgSlate55:            "rgba(22,27,34,0.55)",
    bgSlate60:            "rgba(22,27,34,0.60)",
    bgSlate70:            "rgba(22,27,34,0.70)",

    // ── Backgrounds (specialised) ─────────────────────────────────────────
    bgBtnDark1:           "#1f2937",   // dark gradient button start
    bgBtnDark2:           "#111827",   // dark gradient button end
    bgTooltip:            "#2a2b2f",   // social tooltip card
    bgHackRole:           "rgba(35,46,62,0.8)",  // hackathon role badge
    bgPill:               "rgba(255,255,255,0.05)",
    bgIconSubtle:         "rgba(255,255,255,0.04)",
    bgBtnTerminal:        "#333333",   // terminal restart button
    bgBtnTerminalHover:   "#494949",
    bgProjectCard:        "#05060f",   // project card dark bg
    bgProjectFg:          "#1a1d22",   // project card text surface
    bgProjectFgMuted:     "#4f555f",   // project card muted text
    bgImgFallback1:       "#e6e3dc",   // project image fallback gradient
    bgImgFallback2:       "#d0ccc4",

    // ── Glass ─────────────────────────────────────────────────────────────
    glass:                "rgba(255,255,255,0.05)",
    glassBorder:          "rgba(255,255,255,0.08)",
    glow:                 "0 0 30px rgba(68,147,248,0.25)",

    // ── Borders ───────────────────────────────────────────────────────────
    borderDefault:        "rgba(255,255,255,0.08)",
    borderLight:          "rgba(255,255,255,0.06)",
    borderMedium:         "rgba(255,255,255,0.12)",
    borderStrong:         "rgba(255,255,255,0.20)",

    // ── Blue alpha tints (for borders, bg tints, glows) ──────────────────
    blue10:               "rgba(68,147,248,0.10)",
    blue12:               "rgba(68,147,248,0.12)",
    blue15:               "rgba(68,147,248,0.15)",
    blue22:               "rgba(68,147,248,0.22)",
    blue25:               "rgba(68,147,248,0.25)",
    blue30:               "rgba(68,147,248,0.30)",
    blue35:               "rgba(68,147,248,0.35)",
    blue40:               "rgba(68,147,248,0.40)",
    blue50:               "rgba(68,147,248,0.50)",
    blue55:               "rgba(68,147,248,0.55)",

    // ── Purple alpha tints ────────────────────────────────────────────────
    purple12:             "rgba(102,90,240,0.12)",
    purple18:             "rgba(102,90,240,0.18)",
    purple35:             "rgba(102,90,240,0.35)",
    purple75:             "rgba(102,90,240,0.75)",

    // ── Violet (#bb86fc) alpha tints ─────────────────────────────────────
    violet10:             "rgba(187,134,252,0.10)",
    violet40:             "rgba(187,134,252,0.40)",

    // ── Shadows ───────────────────────────────────────────────────────────
    shadow20:             "rgba(0,0,0,0.20)",
    shadow25:             "rgba(0,0,0,0.25)",
    shadow30:             "rgba(0,0,0,0.30)",
    shadow40:             "rgba(0,0,0,0.40)",
    shadow45:             "rgba(0,0,0,0.45)",
    shadow50:             "rgba(0,0,0,0.50)",
    shadow55:             "rgba(0,0,0,0.55)",
    shadow60:             "rgba(0,0,0,0.60)",
    shadow65:             "rgba(0,0,0,0.65)",
    shadowBlue:           "rgba(0,81,255,0.25)",
    shadowBlueFab:        "rgba(0,81,255,0.41)",

    // ── Legacy aliases (used by older components via ThemeContext) ─────────
    // These match the new tokens above so ThemeContext still works unchanged.
    primary:              "#4493f8",        // = blue
    secondary:            "#665af0",        // = purple
    accent:               "#149cea",        // = cyan
    background:           "#0d1117",        // = bg
    surface:              "#0d1117",
    surfaceLight:         "rgba(22,27,34,0.55)",
    border:               "rgba(255,255,255,0.08)",
    glowPrimary:          "rgba(68,147,248,0.50)",
    glowSecondary:        "rgba(102,90,240,0.50)",

    animation: {
      spring: "spring(1, 2, 10, 0)",
      slow:   "0.3s ease-out",
      medium: "0.5s ease-out",
    },
  },

  light: {
    // Light theme — future work. Kept minimal so ThemeContext doesn't break.
    textPrimary:    "#0F172A",
    textSecondary:  "#64748B",
    blue:           "#2563eb",
    primary:        "#0D9485",
    secondary:      "#6D28D9",
    accent:         "#0284C7",
    background:     "#F8FAFC",
    surface:        "#FFFFFF",
    surfaceLight:   "#F1F5F9",
    glass:          "rgba(0,0,0,0.05)",
    glassBorder:    "rgba(0,0,0,0.08)",
    border:         "rgba(0,0,0,0.08)",
    glow:           "0 0 30px rgba(13,148,133,0.25)",
    glowPrimary:    "rgba(13,148,133,0.5)",
    glowSecondary:  "rgba(109,40,217,0.5)",
    animation: {
      spring: "spring(1, 2, 10, 0)",
      slow:   "0.3s ease-out",
      medium: "0.5s ease-out",
    },
  },
};
