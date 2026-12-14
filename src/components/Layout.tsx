import { useState, type ReactNode } from "react";
import { AppBar, Box, Container, CssBaseline, IconButton, Link, Menu, MenuItem, Stack, ThemeProvider, Toolbar, Typography } from "@mui/material";
import { DISPLAY, MONO, theme } from "../theme";
import { ext } from "./parts";

// "#about" のようなページ内リンクは、トップページ上のセクションを指す。work.html からは "./#about" のようにトップへ戻る。
const NAV = [
  ["#about", "About"],
  ["#work", "Work"],
  ["#writing", "Writing"],
  ["#contact", "Contact"],
] as const;

/** 外部のアカウント。フッターと、トップの Contact に並べる。[リンク, サービス名, アカウント名] */
export const SOCIAL = [
  ["https://github.com/hirosugu415", "GitHub", "hirosugu415"],
  ["https://zenn.dev/hiro_tech415", "Zenn", "hiro_tech415"],
  ["https://note.com/hirosugu", "note", "hirosugu"],
  ["https://x.com/hirosugu_0415", "X", "@hirosugu_0415"],
] as const;

/** wide のときの最大幅。詳細ページは画像を大きく見せたいので、トップより広くする */
const WIDE = 1440;

/**
 * この幅以下では、ナビが入りきらないのでハンバーガーメニューにまとめる。
 * 横スクロールで逃がすと、続きがあることに気づかれにくいので、入りきる幅まで余裕をもって切り替える
 */
const NARROW = "@media (max-width: 560px)";

export function Layout({ children, onTop, wide }: { children: ReactNode; onTop: boolean; wide?: boolean }) {
  const base = onTop ? "" : "./";
  const navHref = (href: string) => (href.startsWith("#") ? `${base}${href}` : href);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* PC では文字も画像も余白も、全部を均等にひとまわり大きくする。
          見出しは文節で折り返し、行の長さをそろえる（最後の1文字だけが次の行に落ちないように） */}
      <Box component="style">{"html { scroll-behavior: smooth; scroll-padding-top: 72px; } @media (min-width: 900px) { body { zoom: 1.1; } } h1, h2, h3, h4, .phrase { word-break: auto-phrase; text-wrap: balance; }"}</Box>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: "color-mix(in srgb, var(--mui-palette-background-default) 88%, transparent)",
          backdropFilter: "blur(10px)",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth={wide ? false : "lg"} sx={{ maxWidth: wide ? WIDE : undefined }}>
          <Toolbar disableGutters variant="dense" sx={{ minHeight: 56, gap: 2 }}>
            <Link href={onTop ? "#" : "./"} underline="none" color="textPrimary" sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontFamily: DISPLAY, fontWeight: 700, fontSize: 19, letterSpacing: "-0.02em" }}>
              <Box component="span" sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "primary.main" }} />
              Kanamori Hirosugu
            </Link>
            <Stack direction="row" spacing={3} sx={{ ml: "auto", [NARROW]: { display: "none" } }}>
              {NAV.map(([href, label]) => (
                <Link
                  key={href}
                  href={navHref(href)}
                  underline="none"
                  color="textSecondary"
                  sx={{ fontFamily: MONO, fontSize: 13, letterSpacing: "0.02em", whiteSpace: "nowrap", "&:hover": { color: "primary.main" } }}
                >
                  {label}
                </Link>
              ))}
            </Stack>
            {/* 狭い画面では、右端のボタンからメニューを開く */}
            <IconButton
              aria-label="メニューを開く"
              aria-controls={menuAnchor ? "nav-menu" : undefined}
              aria-expanded={menuAnchor ? "true" : undefined}
              onClick={(e) => setMenuAnchor(e.currentTarget)}
              edge="end"
              sx={{ display: "none", ml: "auto", color: "text.secondary", [NARROW]: { display: "inline-flex" } }}
            >
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 22, height: 22 }}>
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" fill="none" />
              </Box>
            </IconButton>
            <Menu
              id="nav-menu"
              anchorEl={menuAnchor}
              open={!!menuAnchor}
              onClose={() => setMenuAnchor(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              // 開いている間にスクロールを止めると、ページ内リンク（#projects など）へ移動できなくなるため止めない
              disableScrollLock
              slotProps={{ paper: { variant: "outlined", sx: { minWidth: 180, mt: 0.5 } } }}
            >
              {NAV.map(([href, label]) => (
                <MenuItem key={href} component="a" href={navHref(href)} onClick={() => setMenuAnchor(null)} sx={{ fontSize: 15 }}>
                  {label}
                </MenuItem>
              ))}
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main">{children}</Box>

      <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 4 }}>
        <Container maxWidth={wide ? false : "lg"} sx={{ maxWidth: wide ? WIDE : undefined }}>
          <Stack direction="row" sx={{ flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
            <Stack direction="row" spacing={2.25}>
              {SOCIAL.map(([href, label]) => (
                <Link key={href} href={href} {...ext(href)} underline="none" color="textSecondary" sx={{ fontFamily: MONO, fontSize: 13, "&:hover": { color: "primary.main" } }}>
                  {label}
                </Link>
              ))}
            </Stack>
            <Typography color="textSecondary" sx={{ fontFamily: MONO, fontSize: 13 }}>
              &copy; 2026 Kanamori Hirosugu
            </Typography>
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

/**
 * ページの大きな区切り。上に罫線を引く。backdrop を渡すと、中身の後ろに敷く。
 * index を渡すと、見出しの上に「01」のような番号を小さく出す。
 * first はページの一番上のセクション。すぐ上はヘッダーなので、上の余白を詰める。
 */
export function Section({ id, index, title, children, wide, backdrop, first }: { id?: string; index?: string; title?: ReactNode; children: ReactNode; wide?: boolean; backdrop?: ReactNode; first?: boolean }) {
  return (
    <Box
      component="section"
      id={id}
      // backdrop のはみ出しは clip で切る。hidden にすると、中の position: sticky（work.html の学年の目次）が効かなくなる
      sx={{ position: "relative", overflow: backdrop ? "clip" : undefined, py: { xs: 8, md: 11 }, ...(first && { pt: { xs: 3, md: 4 } }), "section + &": { borderTop: 1, borderColor: "divider" } }}
    >
      {backdrop}
      <Container maxWidth={wide ? false : "lg"} sx={{ position: "relative", maxWidth: wide ? WIDE : undefined }}>
        {title && (
          <Box sx={{ mb: { xs: 4.5, md: 6 } }}>
            {index && (
              <Typography sx={{ fontFamily: MONO, fontSize: 13, color: "primary.main", mb: 1 }}>
                {index}
              </Typography>
            )}
            <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3.2rem" }, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.03em" }}>
              {title}
            </Typography>
          </Box>
        )}
        {children}
      </Container>
    </Box>
  );
}
