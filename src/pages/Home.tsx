import { useEffect, useRef, useState, type ReactNode } from "react";
import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import { AboutBackdrop } from "../components/AboutBackdrop";
import { HeroWall } from "../components/HeroWall";
import { Section, SOCIAL } from "../components/Layout";
import { ext, Kbd, NEW_TAB, Prose } from "../components/parts";
import { WORK } from "../content/work";
import { DISPLAY, MONO } from "../theme";

/** 紹介ページ。タイトル・画像・ボタンのどれを押しても、ここへ飛ぶ */
const PINNOTE_SITE = "https://pinnote-2zw.pages.dev";
const RMEMO_SITE = "https://hirosugu415.github.io/Rmemo/";

/** 経歴の中の、社内システムの詳細ページやトップの項目へのリンク */
function To({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} {...ext(href)} underline="always" color="inherit" sx={{ textDecorationColor: "var(--mui-palette-divider)", textUnderlineOffset: "0.25em", "&:hover": { color: "primary.main" } }}>
      {children}
    </Link>
  );
}

const TIMELINE: [string, ReactNode][] = [
  ["出身", "鳥取県"],
  ["学部1年", "大阪大学 基礎工学部 化学応用化学科に入学。プログラマーのアルバイトを始める"],
  ["学部2年", <>秋に<To href="work.html">社内システム</To>の作り直しを提案し、<To href="work.html#login">ログイン</To>や<To href="work.html#ui">画面の設計</To>、<To href="work.html#server">本番サーバーの構築</To>を進める</>],
  ["学部3年", <><To href="work.html#changelog">CI/CD</To>や<To href="work.html#docs">ドキュメント</To>を整え、<To href="work.html#responsive">システム全体をスマホに対応</To>させる</>],
  ["学部4年", <>TOEIC 800点。大阪大学大学院 情報科学研究科に合格。<To href="#rmemo">Rmemo</To> と <To href="#pinnote">PINNOTE</To> を公開</>],
  ["2027年4月", "大阪大学大学院 情報科学研究科に進学予定"],
];

const SKILLS: [string, string[]][] = [
  ["実務", ["TypeScript", "React", "MUI", "PHP", "Laravel", "MySQL", "Docker", "nginx", "php-fpm", "GitHub Actions", "PWA", "Google Apps Script", "Slack API"]],
  ["個人開発", ["Rust", "Tauri 2", "CodeMirror 6", "Leaflet", "Supabase", "Redux Toolkit", "Express", "Prisma", "Firebase", "Cloudflare Pages"]],
  ["研究・学習", ["Python", "AWS", "競技プログラミング（Rust）"]],
];

const ZENN: [string, string][] = [
  ["https://zenn.dev/hiro_tech415/articles/7a797db27c54e4", "2体のClaudeエージェントで完全自動アプリ生成ハーネスを作成し、100サイクル分実験してみた"],
  ["https://zenn.dev/hiro_tech415/articles/bcda76ce48accf", "メモ帳を毎日使っていた僕が、保存のいらないメモアプリをRustで作ってMicrosoft Storeに出すまで"],
  ["https://zenn.dev/hiro_tech415/articles/9c8b10bb0e71ec", "Rust公式リファレンスは怖くない！「型サーフィン」でVec<String> に辿り着くまでの記録"],
  ["https://zenn.dev/hiro_tech415/articles/dcbfb4e92a083d", "Rustでlsコマンドを自作してみた：Rust特有の型に悩まされた話"],
  ["https://zenn.dev/hiro_tech415/articles/1dc0e7ce1a7cd0", "大学生がHHKBを購入！有線接続の罠とおすすめキーマップ設定"],
];

const NOTE: [string, string][] = [
  ["https://note.com/hirosugu/n/nc6c636e0bc71", "①化学科から情報科学研究科へ｜阪大情報科学研究科 外部合格記"],
  ["https://note.com/hirosugu/n/n698f760358f8", "②不安だったから、動くしかなかった｜阪大情報科学研究科 外部合格記"],
  ["https://note.com/hirosugu/n/n4a7cb4d45715", "【リーディング編】2週間でTOEIC710→800｜イメージで英語を「見る」TOEIC勉強法"],
  ["https://note.com/hirosugu/n/n6df19532cd12", "【リスニング編】ヤマカンで解いていた僕が、TOEICリスニング8割で安定するまで"],
];

/** 小さな等幅のラベル（番号や時期） */
function Label({ children, color = "text.secondary" }: { children: ReactNode; color?: string }) {
  return <Typography sx={{ fontFamily: MONO, fontSize: 12.5, letterSpacing: "0.02em", color, mb: 1.25 }}>{children}</Typography>;
}

/** 画面や写真を入れる枠。角は小さく、ふちは細い線だけ */
const frame = {
  display: "block",
  width: "100%",
  border: 1,
  borderColor: "divider",
  borderRadius: 2,
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;

/**
 * 個人開発のアプリ1つぶん。PC では画面を大きく片側に置き、もう片側に説明を置く。
 * reverse にすると画面を右に置く（交互に並べて単調にならないようにする）。
 */
function Feature({ id, no, media, reverse, first, children }: { id: string; no: string; media: ReactNode; reverse?: boolean; first?: boolean; children: ReactNode }) {
  return (
    <Box
      id={id}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: reverse ? "minmax(0, 5fr) minmax(0, 7fr)" : "minmax(0, 7fr) minmax(0, 5fr)" },
        gap: { xs: 3.5, md: 7 },
        alignItems: "center",
        scrollMarginTop: 80,
        // 2つ目からは、上の作品と離す
        mt: first ? 0 : { xs: 10, md: 16 },
      }}
    >
      <Box sx={{ order: { md: reverse ? 2 : 1 } }}>{media}</Box>
      <Box sx={{ order: { md: reverse ? 1 : 2 } }}>
        <Typography sx={{ fontFamily: DISPLAY, fontSize: { xs: 15, md: 16 }, fontWeight: 700, color: "primary.main", mb: 1.5 }}>{no}</Typography>
        {children}
      </Box>
    </Box>
  );
}

/** jp は日本語のタイトル。英字用の詰めた字間だと読みにくいので、小さめにして字間を戻す */
function FeatureTitle({ href, jp, children }: { href: string; jp?: boolean; children: ReactNode }) {
  return (
    <Typography
      variant="h3"
      sx={jp ? { fontSize: { xs: "1.6rem", md: "1.9rem" }, fontWeight: 900, lineHeight: 1.35, mb: 2 } : { fontSize: { xs: "2.4rem", md: "3.2rem" }, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.035em", mb: 2 }}
    >
      <Link href={href} {...ext(href)} underline="none" color="inherit" sx={{ "&:hover": { color: "primary.main" } }}>
        {children}
      </Link>
    </Typography>
  );
}

/** 使った技術を、点で区切って1行に並べる */
function TechLine({ items }: { items: string[] }) {
  return (
    <Typography sx={{ fontFamily: MONO, fontSize: 12.5, color: "text.secondary", lineHeight: 1.9, mt: 2.5 }}>
      {items.join("  ·  ")}
    </Typography>
  );
}

/**
 * PINNOTE の画面を、パソコンのモニターとスマホの枠に入れて見せる（ストアの紹介画像のように）。
 * 枠は画像ではなく CSS で描いている。モニターを大きく置き、スマホを右下に重ねる。
 */
function Devices() {
  const bezel = { bgcolor: "#111", border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 24px 50px rgba(0,0,0,.22)" } as const;
  return (
    <Link href={PINNOTE_SITE} {...NEW_TAB} aria-label="PINNOTE を開く" sx={{ position: "relative", display: "block", "&:hover .device": { transform: "translateY(-4px)" } }}>
      {/* モニター */}
      <Box sx={{ width: "86%" }}>
        <Box className="device" sx={{ ...bezel, p: { xs: "6px", md: "10px" }, borderRadius: { xs: "10px", md: "14px" }, transition: "transform .3s ease" }}>
          <Box component="img" src="assets/pinnote/pc.jpg" alt="パソコンで、東京駅に立てたピンの投稿を開いている画面" sx={{ display: "block", width: "100%", aspectRatio: "1376 / 983", borderRadius: "3px" }} />
        </Box>
        {/* 首と台 */}
        <Box sx={{ mx: "auto", width: "14%", aspectRatio: "2 / 1", bgcolor: "#bdb9b1", clipPath: "polygon(12% 0, 88% 0, 100% 100%, 0 100%)" }} />
        <Box sx={{ mx: "auto", width: "34%", height: { xs: 5, md: 8 }, bgcolor: "#a9a59d", borderRadius: "4px 4px 2px 2px" }} />
      </Box>
      {/* スマホ */}
      <Box
        className="device"
        sx={{ ...bezel, position: "absolute", right: 0, bottom: 0, width: "26%", p: { xs: "4px", md: "7px" }, borderRadius: { xs: "16px", md: "28px" }, transition: "transform .3s ease .05s" }}
      >
        <Box component="img" src="assets/pinnote/screen.jpg" alt="スマホで、東京駅に立てたピンの投稿を開いている画面" sx={{ display: "block", width: "100%", aspectRatio: "720 / 1246", borderRadius: { xs: "12px", md: "22px" } }} />
      </Box>
    </Link>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** 社内システムのスライドを、自動で次へ送る間隔 */
const AUTOPLAY_MS = 4000;

/**
 * 社内システムでやったことを、写真とタイトルの組で1枚ずつ見せる（新しい順）。
 * 4秒ごとに自動で次へ送る。横にスワイプするか、右下の矢印でも送れる。1枚押すと work.html のその項目へ飛ぶ。
 */
function WorkSlides() {
  const items = [...WORK].reverse();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  /** マウスを乗せている・触っている・キーボードで選んでいる間は、自動で送らない */
  const [held, setHeld] = useState(false);
  /** 画面に映っている間だけ、自動で送る */
  const [visible, setVisible] = useState(false);
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + items.length) % items.length;
    // スクロールのイベントを待たずに番号を進めておく（自動で送る間隔の数え直しが、イベントに左右されないように）
    setIndex(next);
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // AUTOPLAY_MS ごとに次へ送る。index が変わるたびに数え直すので、手で送ったあともそこから数える
  useEffect(() => {
    if (held || !visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, held, visible]);
  const arrow = (dir: -1 | 1) => (
    <Box
      component="button"
      type="button"
      aria-label={dir < 0 ? "前へ" : "次へ"}
      onClick={() => go(index + dir)}
      sx={{
        width: 40,
        height: 40,
        display: "grid",
        placeItems: "center",
        border: 1,
        borderColor: "divider",
        borderRadius: "50%",
        bgcolor: "transparent",
        color: "text.primary",
        font: "inherit",
        fontSize: 16,
        cursor: "pointer",
        transition: "border-color .2s, color .2s",
        "&:hover": { borderColor: "primary.main", color: "primary.main" },
      }}
    >
      {dir < 0 ? "←" : "→"}
    </Box>
  );

  return (
    <Box
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <Box
        ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        sx={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}
      >
        {items.map((w) => {
          const shot = w.shots![0];
          // 詳細ページと同じ「見せたい部分を切り抜いた画像」があればそれを使う。動画は再生前の画像にする
          // ただしテストは、GIF の最初が空のターミナルなので、結果をまとめた図（SVG）を使う
          const src = shot.thumbSrc?.endsWith(".svg") ? shot.thumbSrc : (shot.view ?? (shot.src.endsWith(".mp4") ? (shot.poster ?? shot.thumbSrc!) : shot.src));
          // 縦長の画面や図は、切らずに全体を収める
          const contain = shot.phone || src.endsWith(".svg");
          return (
            <Link
              key={w.id}
              href={`work.html#${w.id}`}
              underline="none"
              color="inherit"
              sx={{ flex: "0 0 100%", minWidth: 0, scrollSnapAlign: "start", display: "block", "&:hover .slide-title": { color: "primary.main" } }}
            >
              <Box sx={{ ...frame, aspectRatio: "16 / 10" }}>
                <Box
                  component="img"
                  src={src}
                  alt=""
                  loading="lazy"
                  sx={{ display: "block", width: "100%", height: "100%", objectFit: contain ? "contain" : "cover", objectPosition: shot.thumbPos ?? "top", p: contain ? 2 : 0 }}
                />
              </Box>
              <Typography sx={{ fontFamily: MONO, fontSize: 12, color: "text.secondary", mt: 2 }}>{w.when ?? w.period}</Typography>
              <Typography className="slide-title" sx={{ fontSize: { xs: 15, md: 17 }, fontWeight: 700, lineHeight: 1.6, mt: 0.25, transition: "color .2s" }}>
                {w.title}
              </Typography>
            </Link>
          );
        })}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2.5 }}>
        <Typography sx={{ fontFamily: MONO, fontSize: 13, color: "text.secondary", mr: "auto" }}>
          {pad(index + 1)} / {pad(items.length)}
        </Typography>
        {arrow(-1)}
        {arrow(1)}
      </Box>
    </Box>
  );
}

/** 連絡先のメールアドレス。収集ツールに拾われにくいように、ソースには @ の前後を分けて書き、表示するときに組み立てる */
const MAIL = ["hirosugu.dev", "gmail.com"].join("@");

function ArticleList({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <Box>
      <Label>{name}</Label>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderTop: 1, borderColor: "divider" }}>
        {items.map(([href, title]) => (
          <Box component="li" key={href} sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Link
              href={href} {...ext(href)}
              underline="none"
              color="textPrimary"
              sx={{ display: "flex", gap: 2, justifyContent: "space-between", py: 2, "&:hover": { color: "primary.main" }, "&:hover .arrow": { transform: "translateX(4px)" } }}
            >
              <span>{title}</span>
              <Box component="span" className="arrow" sx={{ fontFamily: MONO, color: "primary.main", transition: "transform .2s" }}>
                →
              </Box>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export function Home() {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(MAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <>
      {/* ============ Hero ============ */}
      {/* 画面いっぱいに作ったものの画面を流し、名前だけを置く。紹介はスクロールした先に出す */}
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          // ヘッダーの下から画面の下まで。PC では body を 1.1 倍にしているので、そのぶん割り戻す
          height: { xs: "calc(100svh - 56px)", md: "calc(100svh / 1.1 - 56px)" },
          minHeight: 480,
          bgcolor: "#0e0e0d",
          color: "#fff",
        }}
      >
        <HeroWall />
        {/* 文字が読めるように、画面を暗く落とす（下ほど濃く） */}
        <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,14,13,.96) 0%, rgba(14,14,13,.72) 45%, rgba(14,14,13,.5) 100%)" }} />
        <Container maxWidth="lg" sx={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", pb: { xs: 6, md: 9 } }}>
          <Typography sx={{ fontFamily: MONO, fontSize: 12.5, letterSpacing: "0.08em", color: "rgba(255,255,255,.6)", mb: 2 }}>PORTFOLIO</Typography>
          <Typography component="h1" sx={{ fontSize: { xs: "2.2rem", md: "3rem" }, fontWeight: 700, lineHeight: 1.2, letterSpacing: "0.04em" }}>
            金森 大直
          </Typography>
          <Typography sx={{ fontFamily: DISPLAY, fontSize: { xs: 15, md: 17 }, fontWeight: 500, color: "rgba(255,255,255,.7)", mt: 1, letterSpacing: "0.02em" }}>
            Kanamori Hirosugu
          </Typography>
          <Box
            component="a"
            href="#about"
            sx={{
              position: "absolute",
              right: { xs: 16, sm: 24 },
              bottom: { xs: 48, md: 72 },
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: "0.08em",
              color: "rgba(255,255,255,.7)",
              textDecoration: "none",
              "&:hover": { color: "#fff" },
            }}
          >
            SCROLL
            <Box component="span" sx={{ width: 40, height: "1px", bgcolor: "currentColor" }} />
          </Box>
        </Container>
      </Box>

      {/* ============ About ============ */}
      <Section id="about" index="01" title="About" backdrop={<AboutBackdrop />}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "280px minmax(0, 1fr)" }, gap: { xs: 4, md: 8 }, alignItems: "start" }}>
          <Box
            component="img"
            src="assets/me/profile.jpg"
            alt="金森 大直の写真"
            sx={{ display: "block", width: { xs: 200, md: "100%" }, aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 2, position: { md: "sticky" }, top: 96 }}
          />
          <Box>
            <Box sx={{ maxWidth: "40em" }}>
              <Typography component="p" className="phrase" sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, fontWeight: 700, lineHeight: 1.5 }}>
                化学科から、情報科学研究科へ。
              </Typography>
              <Typography sx={{ mt: 1, mb: { xs: 3.5, md: 4.5 }, fontSize: { xs: "1rem", md: "1.1rem" }, color: "text.secondary" }}>
                社内システムを3年間開発し、個人では地図のSNSとメモアプリを公開しました。
              </Typography>
              <Prose>
                <p>大阪大学 基礎工学部 化学応用化学科の4年生です。2027年4月から、大阪大学大学院 情報科学研究科に進学します。</p>
                <p>大学では化学を専攻していて、研究では Python で機械学習力場を使ったシミュレーションをしています。その一方で、1年生のときからプログラマーのアルバイトを続け、部品を扱う会社の社内システムを3人のチームで開発・運用してきました。情報系の授業は一度も受けていませんが、大学院は独学で受験して、308人中35位で合格しました。</p>
                <p>普段使っていて不便だなと思ったものは、自分で作って公開するようにしています。</p>
              </Prose>
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1.15fr) minmax(0, 1fr)" }, gap: { xs: 5, md: 6 }, mt: { xs: 6, md: 8 } }}>
              <Box>
                <Label>History</Label>
                <Box component="dl" sx={{ m: 0, borderTop: 1, borderColor: "divider" }}>
                  {TIMELINE.map(([when, what]) => (
                    <Box key={when} sx={{ display: "grid", gridTemplateColumns: "6.5em minmax(0, 1fr)", gap: 2, py: 1.5, borderBottom: 1, borderColor: "divider" }}>
                      <Box component="dt" sx={{ fontFamily: MONO, fontSize: 12.5, color: "text.secondary", pt: "0.3em" }}>
                        {when}
                      </Box>
                      <Box component="dd" sx={{ m: 0, fontSize: 14.5, lineHeight: 1.8 }}>
                        {what}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
              <Box>
                <Label>Skills</Label>
                <Box sx={{ borderTop: 1, borderColor: "divider" }}>
                  {SKILLS.map(([group, items]) => (
                    <Box key={group} sx={{ py: 1.5, borderBottom: 1, borderColor: "divider" }}>
                      <Typography sx={{ fontSize: 13, fontWeight: 700, mb: 0.5 }}>{group}</Typography>
                      <Typography sx={{ fontSize: 14, lineHeight: 1.85, color: "text.secondary" }}>{items.join(" / ")}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Section>

      {/* ============ Work ============ */}
      <Section id="work" index="02" title="Work">
        {/* ---------- PINNOTE ---------- */}
        <Feature
          id="pinnote"
          no="Web App"
          first
          media={
            <Devices />
          }
        >
          <Label>個人開発 ／ 2026年12月 公開</Label>
          <FeatureTitle href={PINNOTE_SITE}>PINNOTE</FeatureTitle>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 700, lineHeight: 1.7, mb: 2 }}>
            写真を撮った場所に残していく、地図のSNS。
          </Typography>
          <Prose>
            <p>撮った写真とひとことを、地図の上にピンとして残せます。友達とつながればお互いのピンが見られて、グループを作れば旅行やイベントの思い出をみんなで1枚の地図にまとめられます。地図は標準の地図から航空写真まで切り替えられます。</p>
          </Prose>
          <TechLine items={["React", "MUI", "Redux Toolkit", "Leaflet", "Supabase", "Cloudflare Pages"]} />
          <Button href={PINNOTE_SITE} {...NEW_TAB} variant="contained" sx={{ mt: 3 }}>
            PINNOTE を開く →
          </Button>
        </Feature>

        {/* ---------- Rmemo ---------- */}
        <Feature
          id="rmemo"
          no="Windows App"
          reverse
          media={
            <Box component="figure" sx={{ m: 0 }}>
              <Link href={RMEMO_SITE} {...NEW_TAB} aria-label="Rmemo の紹介ページを見る" sx={{ display: "block" }}>
                <Box component="video" src="assets/rmemo/demo.mp4" poster="assets/rmemo/demo-poster.jpg" autoPlay muted loop playsInline sx={frame} />
              </Link>
              <Typography component="figcaption" sx={{ mt: 1.25, fontSize: 13, color: "text.secondary" }}>
                Wikipedia を読みながら <Kbd>Ctrl</Kbd> + <Kbd>N</Kbd> でメモ
              </Typography>
            </Box>
          }
        >
          <Label>個人開発 ／ 2026年10月 公開 ／ Microsoft Store</Label>
          <FeatureTitle href={RMEMO_SITE}>
            <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
              <Box component="img" src="assets/rmemo/icon.png" alt="" sx={{ width: "0.8em", height: "0.8em" }} />
              Rmemo
            </Box>
          </FeatureTitle>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 700, lineHeight: 1.7, mb: 2 }}>
            保存のいらない、メモ帳のかわり。
          </Typography>
          <Prose>
            <p>
              どの画面にいても <Kbd>Ctrl</Kbd> + <Kbd>N</Kbd> で一瞬で開いて、書いたら勝手に保存されます。常駐アプリが重いと本末転倒なので Rust で作り、MSIX のパッケージを作るスクリプトを自作して Microsoft Store に出すところまでやりました。
            </p>
          </Prose>
          <TechLine items={["Rust", "Tauri 2", "React", "TypeScript", "CodeMirror 6"]} />
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mt: 3 }}>
            <Button href={RMEMO_SITE} {...NEW_TAB} variant="contained">
              紹介ページ →
            </Button>
            <Button href="https://apps.microsoft.com/detail/9n2mdp1460w3?hl=ja-JP&gl=JP" {...NEW_TAB} variant="outlined">
              Microsoft Store
            </Button>
            <Button href="https://github.com/hirosugu415/Rmemo" {...NEW_TAB} variant="outlined">
              GitHub
            </Button>
            <Button href="https://zenn.dev/hiro_tech415/articles/bcda76ce48accf" {...NEW_TAB} variant="outlined">
              Zenn の記事
            </Button>
          </Stack>
        </Feature>

        {/* ---------- 社内システム ---------- */}
        <Feature id="company" no="Internal System" media={<WorkSlides />}>
          <Label>アルバイト ／ 学部2年の秋〜現在 ／ 開発者3人</Label>
          <FeatureTitle href="work.html" jp>
            部品を扱う会社の社内システム
          </FeatureTitle>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 700, lineHeight: 1.7, mb: 2 }}>
            社内での呼び名は LARASERVER。
          </Typography>
          <Prose>
            <p>住所録、部品の検索、発注管理、部品収集などができる社内システムです。学部2年の秋に作り直しを提案して始まり、設計、フロント、バック、インフラ、運用まで携わってきました。</p>
          </Prose>
          <TechLine items={["React", "TypeScript", "MUI", "Laravel", "MySQL", "Docker", "nginx", "GitHub Actions"]} />
          <Button href="work.html" variant="contained" sx={{ mt: 3 }}>
            やってきたことを全部見る →
          </Button>
          <Typography sx={{ mt: 2.5, fontSize: 12.5, color: "text.secondary" }}>
            ※ 画像の中の会社名、人の名前、住所などは、すべてダミーデータです。
          </Typography>
        </Feature>

        {/* ---------- 実験（Hibiki） ---------- */}
        {/* 作品ではなく実験として、小さく載せる。アプリのコードはエージェントが書いたもので、自分が作ったのは仕組み */}
        <Box
          id="experiment"
          sx={{
            mt: { xs: 10, md: 14 },
            pt: { xs: 5, md: 6 },
            borderTop: 1,
            borderColor: "divider",
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 5fr) minmax(0, 7fr)" },
            gap: { xs: 2.5, md: 7 },
            scrollMarginTop: 80,
          }}
        >
          <Box>
            <Typography sx={{ fontFamily: DISPLAY, fontSize: { xs: 15, md: 16 }, fontWeight: 700, color: "primary.main", mb: 1.5 }}>Experiment</Typography>
            <Label>個人の実験 ／ 2026年11月</Label>
            <Typography variant="h3" sx={{ fontFamily: "inherit", fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 900, lineHeight: 1.45 }}>
              2体の Claude エージェントで、アプリを自動で育てる
            </Typography>
          </Box>
          <Box>
            <Prose>
              <p>Claude Code を2体（作業役と司令塔）交代で動かし、人間が仕様を渡さずに Web アプリを100サイクル育てる仕組みを作りました。約36時間・338コミットの実験の流れと、評価が頭打ちになった理由を記事にまとめています。</p>
            </Prose>
            <Typography sx={{ mt: 1.5, fontSize: 13.5, color: "text.secondary", lineHeight: 1.8 }}>
              できあがった「響（Hibiki）」のコードはエージェントが書いたものです。僕が作ったのは、2体を動かす仕組みとプロンプトです。
            </Typography>
            <TechLine items={["Claude Code", "Node.js", "Playwright", "Vite"]} />
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mt: 2.5 }}>
              <Button href="https://zenn.dev/hiro_tech415/articles/7a797db27c54e4" {...NEW_TAB} variant="contained">
                Zenn の記事 →
              </Button>
              <Button href="https://hirosugu415.github.io/hibiki/" {...NEW_TAB} variant="outlined">
                響を開く
              </Button>
              <Button href="https://hirosugu415.github.io/hibiki/timelapse/" {...NEW_TAB} variant="outlined">
                制作過程
              </Button>
              <Button href="https://github.com/hirosugu415/hibiki" {...NEW_TAB} variant="outlined">
                GitHub
              </Button>
            </Stack>
          </Box>
        </Box>
      </Section>

      {/* ============ Writing ============ */}
      <Section id="writing" index="03" title="Writing">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" }, gap: { xs: 5, md: 6 } }}>
          <ArticleList name="Zenn — 技術記事" items={ZENN} />
          <ArticleList name="note — 院試と英語" items={NOTE} />
        </Box>
      </Section>

      {/* ============ Contact ============ */}
      <Section id="contact" index="04" title="Contact">
        <Typography sx={{ color: "text.secondary", mb: 3 }}>研究のことや、インターン・開発のお話など、お気軽にご連絡ください。</Typography>
        <Link
          href={`mailto:${MAIL}`}
          underline="none"
          color="textPrimary"
          sx={{ display: "inline-block", fontFamily: DISPLAY, fontSize: { xs: "1.6rem", sm: "2.4rem", md: "3.6rem" }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2, wordBreak: "break-all", "&:hover": { color: "primary.main" } }}
        >
          {MAIL}
        </Link>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mt: 3 }}>
          <Button href={`mailto:${MAIL}`} variant="contained">
            メールを送る
          </Button>
          <Button onClick={copy} variant="outlined" aria-live="polite">
            {copied ? "コピーしました" : "アドレスをコピー"}
          </Button>
        </Stack>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, mt: { xs: 6, md: 8 }, borderTop: 1, borderColor: "divider" }}>
          {SOCIAL.map(([href, label, handle]) => (
            <Link key={href} href={href} {...ext(href)} underline="none" color="textPrimary" sx={{ display: "block", py: 2.25, pr: 2, "&:hover": { color: "primary.main" } }}>
              <Typography sx={{ fontFamily: MONO, fontSize: 12, color: "text.secondary" }}>{label}</Typography>
              <Typography sx={{ fontSize: 15.5, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{handle} ↗</Typography>
            </Link>
          ))}
        </Box>
      </Section>
    </>
  );
}
