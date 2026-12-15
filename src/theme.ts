import { createTheme } from "@mui/material/styles";

/** 英字の見出し・数字に使う書体。日本語は Noto Sans JP にまかせる */
export const DISPLAY = '"Space Grotesk", "Noto Sans JP", sans-serif';
/** 小さなラベル（番号、時期など）に使う等幅の書体 */
export const MONO = '"JetBrains Mono", "Cascadia Code", Consolas, "Noto Sans JP", monospace';

// 生成りの紙に黒いインク、差し色は朱色1色だけ。ヘッダーのスイッチでライト・ダークを切り替える（最初はダーク）。
// MUI の青や大きな角丸をやめて、写真や画面がいちばん目立つように、まわりは静かにしている。
export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  defaultColorScheme: "dark",
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#c8421b", contrastText: "#fff" },
        success: { main: "#2f7d4f" },
        background: { default: "#f5f3ee", paper: "#ffffff" },
        text: { primary: "#151412", secondary: "#615d56" },
        divider: "#dcd8cf",
      },
    },
    dark: {
      palette: {
        primary: { main: "#ff7a4d", contrastText: "#151412" },
        success: { main: "#5fbf86" },
        background: { default: "#121211", paper: "#1b1b19" },
        text: { primary: "#edebe6", secondary: "#a29e96" },
        divider: "#2e2d2a",
      },
    },
  },
  typography: {
    fontFamily: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif',
    h1: { fontFamily: DISPLAY },
    h2: { fontFamily: DISPLAY },
    h3: { fontFamily: DISPLAY },
    h4: { fontFamily: DISPLAY },
    body1: { lineHeight: 1.9 },
    body2: { lineHeight: 1.8 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  // sx の borderRadius: 2 が 8px になる。角は小さめにして、カードっぽさを抑える
  shape: { borderRadius: 4 },
  components: {
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          variants: [
            // 塗りのボタンは、差し色ではなく文字色（ライトでは黒、ダークでは白）で塗る
            {
              props: { variant: "contained" },
              style: {
                backgroundColor: "var(--mui-palette-text-primary)",
                color: "var(--mui-palette-background-default)",
                "&:hover": { backgroundColor: "var(--mui-palette-primary-main)", color: "#fff" },
              },
            },
            {
              props: { variant: "outlined" },
              style: {
                borderColor: "var(--mui-palette-divider)",
                color: "var(--mui-palette-text-primary)",
                "&:hover": { borderColor: "var(--mui-palette-primary-main)", color: "var(--mui-palette-primary-main)" },
              },
            },
          ],
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 4 } },
    },
  },
});
