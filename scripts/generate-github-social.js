const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const photoPath = path.join(__dirname, "../public/images/profile.png");
let photoDataUri = "";
if (fs.existsSync(photoPath)) {
  const photoBase64 = fs.readFileSync(photoPath).toString("base64");
  photoDataUri = `data:image/png;base64,${photoBase64}`;
}

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      width: 1280px;
      height: 640px;
      background: #000000;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #ffffff;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
    }

    /* Subtle noise texture matching Hero.tsx (no stock grid) */
    .noise-layer {
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
      background-repeat: repeat;
      background-size: 256px;
      pointer-events: none;
      z-index: 0;
    }

    /* Signature BMW M Tricolor top edge from globals.css */
    .m-stripe {
      height: 4px;
      width: 100%;
      background: linear-gradient(
        to right,
        #0066b1 0%,
        #0066b1 33.3%,
        #1c69d4 33.3%,
        #1c69d4 66.6%,
        #e22718 66.6%,
        #e22718 100%
      );
      position: relative;
      z-index: 10;
      flex-shrink: 0;
    }

    /* Safe-zone container: >= 40pt (~54px) border on all sides */
    .safe-canvas {
      position: relative;
      z-index: 10;
      flex: 1;
      padding: 56px 60px;
      display: grid;
      grid-template-columns: 1fr 336px;
      gap: 48px;
      align-items: stretch;
    }

    /* Left Column: Editorial Hierarchy */
    .left-col {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-width: 0;
    }

    .repo-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #262626;
      padding-bottom: 16px;
    }

    .repo-slug {
      font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.6px;
      color: #60a5fa;
    }

    .repo-slug span {
      color: #9ca3af;
      font-weight: 400;
    }

    .repo-type {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #d1d5db;
    }

    .hero-block {
      margin: 20px 0;
    }

    .display-title {
      font-size: 62px;
      font-weight: 700;
      line-height: 0.96;
      letter-spacing: -0.025em;
      text-transform: uppercase;
      color: #ffffff;
      margin-bottom: 18px;
    }

    .subtitle {
      font-size: 20px;
      font-weight: 400;
      line-height: 1.4;
      color: #d1d5db;
      max-width: 680px;
    }

    /* Architectural Spec Strip (0px radius, 1px hairline, no glow) */
    .spec-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border: 1px solid #3c3c3c;
      background: #0d0d0d;
    }

    .spec-cell {
      padding: 16px 18px;
      border-right: 1px solid #262626;
    }

    .spec-cell:last-child {
      border-right: none;
    }

    .spec-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.8px;
      text-transform: uppercase;
      color: #9ca3af;
      margin-bottom: 6px;
    }

    .spec-value {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.25;
    }

    /* Right Column: Portrait Frame + Domain Plate */
    .right-col {
      display: flex;
      flex-direction: column;
      border: 1px solid #3c3c3c;
      background: #0d0d0d;
    }

    .portrait-wrap {
      position: relative;
      flex: 1;
      overflow: hidden;
      background: #000000;
    }

    .portrait-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }

    .portrait-fade {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, #0d0d0d 0%, rgba(13, 13, 13, 0.25) 28%, transparent 55%);
    }

    .plate-footer {
      padding: 14px 18px;
      border-top: 1px solid #3c3c3c;
      background: #0d0d0d;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .plate-domain {
      font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.8px;
      color: #ffffff;
    }

    .plate-loc {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: #9ca3af;
    }
  </style>
</head>
<body>
  <div class="noise-layer"></div>
  <div class="m-stripe"></div>

  <main class="safe-canvas">
    <div class="left-col">
      <div class="repo-header">
        <div class="repo-slug"><span>github.com/</span>ReyCannavaro/portofolio-reycannavaro-next</div>
        <div class="repo-type">Next.js 16 · Open Source</div>
      </div>

      <div class="hero-block">
        <h1 class="display-title">Reyjuno Al<br>Cannavaro</h1>
        <p class="subtitle">
          Fullstack Developer &amp; Software Engineer Portfolio — Enterprise ERP/HRIS architecture, climate-adaptive IoT, and predictive AI case studies.
        </p>
      </div>

      <div class="spec-strip">
        <div class="spec-cell">
          <div class="spec-label">Core Stack</div>
          <div class="spec-value">Next.js 16 &amp; React 19</div>
        </div>
        <div class="spec-cell">
          <div class="spec-label">Styling</div>
          <div class="spec-value">Tailwind CSS v4</div>
        </div>
        <div class="spec-cell">
          <div class="spec-label">Case Studies</div>
          <div class="spec-value">Quantum Leap &middot; UrbanGrow</div>
        </div>
      </div>
    </div>

    <aside class="right-col">
      <div class="portrait-wrap">
        ${photoDataUri ? `<img src="${photoDataUri}" alt="Reyjuno Al Cannavaro" class="portrait-img" />` : ""}
        <div class="portrait-fade"></div>
      </div>
      <div class="plate-footer">
        <span class="plate-domain">reycannavaro.dev</span>
        <span class="plate-loc">Sidoarjo, ID</span>
      </div>
    </aside>
  </main>
</body>
</html>
`;

const htmlPath = path.join(__dirname, "../public/github-social-preview.html");
const outputPath = path.join(__dirname, "../public/github-social-preview.png");
const rootOutputPath = path.join(__dirname, "../github-social-preview.png");

fs.writeFileSync(htmlPath, htmlContent, "utf8");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const cmd = `"${chromePath}" --headless=new --disable-gpu --window-size=1280,640 --screenshot="${outputPath}" "file:///${htmlPath.replace(/\\/g, "/")}"`;

console.log("Rendering 1280x640 GitHub Social Preview...");
execSync(cmd, { stdio: "inherit" });

fs.copyFileSync(outputPath, rootOutputPath);
console.log("Generated at:", outputPath);
console.log("Copied to root:", rootOutputPath);
