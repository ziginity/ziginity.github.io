# Ziginity brand assets

The mark is the **Orbital Spear-Z (1D)**: a bold circular ring (`R_out = 43`,
`R_in = 28`) pierced diagonally at `48°` by a curved-arm spear **Z**. The Z's
upper and lower arms follow the exact concentric curve of the ring before
flaring tangentially into twin sharp points; two flanking arcs embrace the
blade across crisp diagonal channels.

## Color & usage

- **Light web UI** (`components/ui/logo.tsx`, `components/hero-home.tsx`):
  monochrome ink (`#1d1d1f`) mark + geometric **Sora** bold wordmark across
  header, hero, and footer so the site chrome stays gallery-neutral and game
  art owns all color.
- **Favicon, app icon & dark brand assets** (`app/icon.svg`, `app/favicon.ico`,
  `app/apple-icon.png`, `ziginity-avatar`, `ziginity-yt-banner`): flat
  **Orbital Cyan** — **`#22d3ee`** over a deep cool obsidian
  (`#080b0e`–`#13232a`) studio canvas for icons, avatars, and banners, and
  **`#0891b2`** on light browser tabs (adaptive via `prefers-color-scheme` in
  `app/icon.svg`).

## Master geometry

Drawn centered at `(60, 60)` in a `120×120` coordinate space (tight crop
`viewBox="6 6 108 108"` for UI/favicon; `viewBox="-22 -22 164 164"` for
circle-safe avatars and square app icons):

```xml
<!-- Spear Z -->
<path d="M34.73 25.21A43 43 0 0 1 59.18 17.01L109.81 16.04L47.62 85.11A28 28 0 0 0 79.45 80.14L85.27 94.79A43 43 0 0 1 60.82 102.99L10.19 103.96L72.38 34.89A28 28 0 0 0 40.55 39.86Z"/>
<!-- Left flanking arc -->
<path d="M29.77 29.42A43 43 0 0 0 22.34 80.75L33.33 68.54A28 28 0 0 1 36.44 44.87Z"/>
<!-- Right flanking arc -->
<path d="M90.23 90.58A43 43 0 0 0 97.66 39.25L86.67 51.46A28 28 0 0 1 83.56 75.13Z"/>
```

| File | Use | Source |
|---|---|---|
| `components/ui/logo.tsx` | Site header/footer/hero monochrome (`#1d1d1f`) mark + Sora wordmark | inline SVG |
| `app/icon.svg` | Vector browser favicon (Orbital Cyan `#0891b2` / `#22d3ee`) | standalone SVG |
| `app/favicon.ico` | Multi-size (16/32/48px) ICO favicon | `app/icon.svg` |
| `app/apple-icon.png` | 180×180 iOS touch icon on deep obsidian | `ziginity-avatar.svg` |
| `ziginity-avatar.png` | 1024×1024 dark social avatar (YouTube, TikTok); safe for circle crops | `ziginity-avatar.svg` |
| `ziginity-avatar-light.png` | 1024×1024 light social avatar (`#0891b2` on soft studio white) | `ziginity-avatar-light.svg` |
| `ziginity-avatar-duotone.png` | 1024×1024 dark two-tone avatar (cyan spear-Z + white orbital arcs) | `ziginity-avatar-duotone.svg` |
| `ziginity-mark-transparent.png` | 1024×1024 transparent Orbital Cyan mark for overlays & watermarks | `ziginity-mark-transparent.svg` |
| `ziginity-yt-banner.png` | 2560×1440 YouTube banner; logo and tagline sit in the 1546×423 all-devices area | `ziginity-yt-banner.html` |
| `ziginity-play-icon.png` | 512×512 32-bit PNG Google Play Developer icon (≤ 1 MB) | `ziginity-avatar.svg` |
| `ziginity-play-header.png` | 4096×2304 24-bit PNG (no alpha, ≤ 1 MB) Google Play Developer header image | `ziginity-play-header.html` |

## Re-rendering

```sh
# 1024x1024 social avatars & transparent mark
rsvg-convert -w 1024 -h 1024 ziginity-avatar.svg -o ziginity-avatar.png
rsvg-convert -w 1024 -h 1024 ziginity-avatar-light.svg -o ziginity-avatar-light.png
rsvg-convert -w 1024 -h 1024 ziginity-avatar-duotone.svg -o ziginity-avatar-duotone.png
rsvg-convert -w 1024 -h 1024 ziginity-mark-transparent.svg -o ziginity-mark-transparent.png

# 180x180 Apple touch icon
rsvg-convert -w 180 -h 180 ziginity-avatar.svg -o ../../../app/apple-icon.png

# multi-resolution favicon.ico (16, 32, 48)
rsvg-convert -w 16 -h 16 ../../../app/icon.svg -o /tmp/fav16.png
rsvg-convert -w 32 -h 32 ../../../app/icon.svg -o /tmp/fav32.png
rsvg-convert -w 48 -h 48 ../../../app/icon.svg -o /tmp/fav48.png
magick /tmp/fav16.png /tmp/fav32.png /tmp/fav48.png ../../../app/favicon.ico

# 2560x1440 YouTube banner (loads Inter from Google Fonts)
google-chrome-stable --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=2560,1440 --virtual-time-budget=5000 \
  --screenshot=ziginity-yt-banner.png "file://$PWD/ziginity-yt-banner.html"

# 512x512 32-bit PNG Google Play Developer icon
rsvg-convert -w 512 -h 512 ziginity-avatar.svg -o /tmp/play-icon.png
magick /tmp/play-icon.png PNG32:ziginity-play-icon.png

# 4096x2304 24-bit PNG (no alpha, <= 1 MB) Google Play Developer header image
google-chrome-stable --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=4096,2304 --virtual-time-budget=5000 \
  --screenshot=/tmp/play-header-raw.png "file://$PWD/ziginity-play-header.html"
magick /tmp/play-header-raw.png -background "#080b0e" -alpha remove -alpha off -strip PNG24:ziginity-play-header.png
```
