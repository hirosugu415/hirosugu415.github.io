import { Box } from "@mui/material";

// トップの一番上に敷く、作ったものの画面を並べた壁。4列が左右にゆっくり流れ続ける。
// 画像は public/assets/hero/ に置いた、高さ 400px の縮小版（重くならないように）。

const ROWS: { items: string[]; seconds: number; reverse?: boolean }[] = [
  { items: ["pinnote-pc", "changelog", "pinnote-phone", "api-docs", "slack-bot"], seconds: 90 },
  { items: ["rmemo", "responsive", "task-sheet", "login", "docs-tutorial"], seconds: 110, reverse: true },
  { items: ["search", "docs-history", "tables", "pinnote-phone", "pinnote-pc"], seconds: 100 },
  { items: ["slack-bot", "docs-tutorial", "rmemo", "changelog", "responsive"], seconds: 120, reverse: true },
];

export function HeroWall() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        // 少し傾けるので、四隅に隙間ができないよう外まで広げておく
        inset: "-20% -10%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: { xs: 1.5, md: 2.5 },
        transform: "rotate(-7deg)",
        "@keyframes hero-flow": { from: { transform: "translateX(0)" }, to: { transform: "translateX(calc(-100% / 3))" } },
      }}
    >
      {ROWS.map((row, i) => (
        <Box
          key={i}
          sx={{
            display: "flex",
            width: "max-content",
            // 間隔は gap ではなく右の余白で取る。gap だと幅が 3 で割り切れず、戻るときに少し跳ねるため
            "& > img": { mr: { xs: 1.5, md: 2.5 } },
            animation: `hero-flow ${row.seconds}s linear infinite`,
            animationDirection: row.reverse ? "reverse" : "normal",
            // 動きを減らす設定の人には止めて見せる
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        >
          {/* 同じ並びを3回つなげて、1回ぶん流れたところで最初に戻すと切れ目なく続く（広い画面でも端が空かないように3回） */}
          {[...row.items, ...row.items, ...row.items].map((name, j) => (
            <Box
              key={j}
              component="img"
              src={`assets/hero/${name}.jpg`}
              alt=""
              sx={{ display: "block", height: { xs: 190, md: 240 }, width: "auto", borderRadius: 1.5, flexShrink: 0 }}
            />
          ))}
        </Box>
      ))}
    </Box>
  );
}
