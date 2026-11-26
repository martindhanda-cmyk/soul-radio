# Soul Radio by Storytakeflow — MVP

**Live test link: https://martindhanda-cmyk.github.io/soul-radio/**

An installable web app (PWA) for Soul Radio: a Christian radio station playing only
Storytakeflow's own catalogue — worship, a daily kids' hour, Kariba Piano
instrumentals, Smooth Dance grooves and (in December) the Saxophone Christmas set.
Open the link on a phone and choose "Add to Home Screen" — it installs like an app
on both iPhone and Android. Native App Store / Google Play versions can wrap this
same app later through the existing Capacitor pipeline.

## Admin passcode

**2026** — open the app → More tab → Admin → enter the passcode. You can change it
inside the admin panel (Change Passcode → Save). In this MVP the passcode and all
admin settings are stored on the device you use; a real multi-device admin login
arrives with the streaming-server step.

## What works now

- **Live radio mode** — the app works out the current block from the station
  schedule (Detroit clock, Harare times shown alongside) and joins the block
  part-way through the current song, like real radio. Blocks: Morning Worship,
  Kids' Hour (daily 10:00 Detroit), Midday Instrumentals, Zim Prime Worship,
  Grooves Evening, Smooth Dance (Fri + Sat 19:00–21:00 Detroit), Sunday Worship,
  Saturday Family Hour, Sax Christmas (December, 18:00 Detroit). Off-schedule,
  Kariba Piano plays around the clock.
- **Low-data first** — the default stream is ~48 kbps AAC: about **22 MB for a
  whole hour** of radio. Quality toggle: Saver / Standard (both use the low-data
  encode; Saver also locks in with Data Saver on) / High (128 kbps, Premium).
  A Data Saver switch and an honest "data used this session" counter are on the
  player.
- **Offline, in-app only** — any song can be downloaded *inside the app* (stored
  in the app's own cache, never as a loose file on the phone) and played offline
  in the app. Storage used is shown; downloads can be deleted one by one or all
  at once.
- **On-demand library** — every block and track can be browsed and played
  directly, with favourites and recently played.
- **Programme guide** — Now / Next / today's schedule in Detroit + Harare times.
- **Premium (demo)** — a working "Preview Premium" switch in the More tab turns
  on the Premium badge, ad-free listening, offline downloads, high quality and
  early-access flags. **No real payments are wired** — Premium payments (Stripe /
  mobile money) are Martin's later tap.
- **Advert breaks** — Tengaikoko house adverts from the radio kit play between
  songs at track boundaries (default every 25 minutes of music), never mid-song.
- **Advertise page** — draft rate card (marked draft) plus an intake form
  (business, contact, block preference, message). Enquiries are saved on the
  device and can be sent on by email to mushandi-cxo@muse.ai.
- **Admin panel** (passcode-gated) — announcement banner, maintenance mode,
  schedule overview, per-device listener stats, premium feature toggles, advert
  controls (breaks on/off, frequency, which kit adverts play, house vs paid
  label), and the Live Control panel below.
- **Extras** — WhatsApp song request / dedication button (+1 771-222-2695),
  share-the-station on WhatsApp, sleep timer, block-start reminders (while the
  app is open), a rotating verse line on the player, English / Shona / Ndebele
  UI labels, and a Support button slot (disabled, "coming soon").

## What is stubbed — honestly

- **Go-Live toggles (TikTok / YouTube / Facebook):** the admin Live Control
  panel is fully wired — per-platform on/off, stream title, RTMP URL and stream
  key fields, all saved on the device. It does **not** push a stream yet: actual
  multi-platform pushing switches on when the streaming-server step is
  connected (a small always-on server running the radio feed into OBS/RTMP).
  The panel says this plainly in the app; no fake "live" state is shown.
- **Payments:** Premium and Support carry no payment wiring in the MVP.
- **Stats:** listener stats are per-device placeholders until the server step
  provides real audience numbers.
- **Catalogue:** only released/in-hand tracks are in the app. FYREWORD's
  *Don't Wait* (8 tracks) is listed as coming Dec 4, 2026; the kids' Christmas
  album and Kariba Piano 2 join on their releases.

## Audio

Two encodes per track, made with ffmpeg from the label masters:
`audio/low/` ≈ 48 kbps AAC (the low-data headline stream) and `audio/high/`
128 kbps AAC. Advert audio lives in `audio/ads/`, extracted from the kit's
Tengaikoko advert videos.

## Next steps

1. Streaming-server step: an always-on feed (e.g. AzuraCast/Icecast or OBS on
   the Mac) so the Go-Live toggles push for real to TikTok, YouTube, Facebook.
2. Premium payments: Stripe + mobile money, Martin's tap.
3. Add FYREWORD on Dec 4; add new albums as they release.
4. Native wrappers via Capacitor for the App Store / Google Play.
5. Real analytics + a shared admin login with the server step.

*Soul Radio by Storytakeflow · All songs by Storytakeflow · Excellence or nothing*
