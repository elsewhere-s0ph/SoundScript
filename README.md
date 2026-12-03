<a id="top"></a>

<div align="center">

<img src="public/og-banner.svg" alt="SoundScript banner" width="100%">

# 🎙️ SoundScript

**Turn voice notes into text and summaries — in your browser or as a native Android app.**
**Trasforma i vocali in testo e riassunti — nel browser o come app Android nativa.**

[**🇬🇧 English**](#english) · [**🇮🇹 Italiano**](#italiano)

[Live app](https://soundscript-app.pages.dev/) · [Landing page](https://soundscript-home.pages.dev/) · [Releases](../../releases) · [Download APK](https://github.com/elsewhere-s0ph/SoundScript/releases/latest/download/SoundScript.apk) · [Issues](../../issues)

![PWA](https://img.shields.io/badge/PWA-installable-4f46e5) ![Android](https://img.shields.io/badge/Android-Capacitor%20APK-3ddc84) ![Serverless](https://img.shields.io/badge/backend-none%20·%20serverless-success) ![Hosted on](https://img.shields.io/badge/hosted%20on-Cloudflare%20Pages-f38020) [![Release](https://img.shields.io/github/v/release/elsewhere-s0ph/SoundScript?label=APK&color=34d399)](../../releases/latest)

</div>

---

<a id="english"></a>
## 🇬🇧 English

> [!TIP]
> **Try it now:** [soundscript-app.pages.dev](https://soundscript-app.pages.dev/) — no signup, no server, no data leaving your device except the API calls you configure yourself. Or install the [Android APK](https://github.com/elsewhere-s0ph/SoundScript/releases/latest/download/SoundScript.apk).

### What is SoundScript?

SoundScript is a **privacy-first Progressive Web App** that transcribes voice messages (e.g. from WhatsApp) and produces tailored TL;DR summaries. It runs on a **smart provider chain**: your API keys are tried in order with retries and model fallbacks, and if everything fails — or you're offline — **on-device models** (Whisper + Qwen via Transformers.js) take over.

The same codebase ships as **two channels**: the web/PWA (instant updates) and a **native Android APK** built with Capacitor (bundled web, native share receiver, in-app self-update).

### Screenshots

| Desktop | Mobile |
|:---:|:---:|
| <img src="public/screenshots/wide-1280x720.png" alt="SoundScript on desktop" width="100%"> | <img src="public/screenshots/narrow-540x960.png" alt="SoundScript on mobile" width="270"> |

### Features

- 🎙️ **Transcription chain** — OpenAI, Groq, Google Gemini, Mistral, custom OpenAI-compatible endpoints; Anthropic for summaries. Automatic retries, suggested-model fallback, per-key error memory.
- 🧠 **On-device fallback** — Whisper (tiny/base) + Qwen2.5 run locally via WebGPU/WASM; fully offline once downloaded.
- 📝 **Custom TL;DR** — length, style (narrative / bullets / actions & deadlines / formal / friendly), language, custom instructions, saved presets; auto-generated for audio over 60 s.
- ▶️ **Built-in audio player** — play/pause, ±10 s, draggable seek, playback speed 0.75×–2×.
- 🗂️ **History** — auto-saved (last 20), full-text & date search, per-entry delete, clear-all, JSON / Markdown / TXT export and JSON import with dedupe.
- 🛡️ **Settings backup** — export/import with two modes: safe (no API keys) and full (with keys, explicit warning).
- 📤 **Export** — TXT, Markdown, and PDF (via a branded print sheet).
- 📲 **Share target** — share audio straight from WhatsApp: on the **Android APK** via a native intent receiver, on the web PWA via the service worker; on iOS use the Files workaround (see in-app FAQ).
- 🔄 **In-app self-update (APK)** — checks the latest release, downloads inside the app with SHA-256 verification, then opens the system installer; your data is preserved. Optional background check (~every 12 h) posts a notification that deep-links straight into the update dialog; opt-out toggle in Info.
- 🤖 **Native Android APK** — Capacitor WebView with the web bundle inside; native `ACTION_SEND` audio receiver; installs over previous versions keeping data.
- 📱 **Full PWA** — installable with icons, screenshots and home-screen shortcuts, offline support, silent background updates.
- 🛟 **QoL** — draft recovery after accidental reloads, paste-audio-from-clipboard, cancel button, API-key tester, manual theme, end-of-processing vibration/notifications, status badges.
- ♿ **Accessible** — visible focus rings, screen-reader live announcements, AA contrast, reduced-motion support.

### How it works

1. **Input** — drop a file, pick one, paste from clipboard, or share from WhatsApp.
2. **Transcribe** — providers are tried in your chain order; local models close the chain.
3. **Summarize** — TL;DR generated with your rules (auto for audio > 60 s).
4. **Use** — listen with the player, edit, copy, export, or find it later in History.

### Supported providers

| Provider | Transcription | Summary | Notes |
|---|:---:|:---:|---|
| OpenAI | ✅ | ✅ | |
| Groq | ✅ | ✅ | fast free tier |
| Google Gemini | ✅ | ✅ | audio inline |
| Mistral | ✅ | ✅ | Voxtral STT |
| Anthropic | ❌ | ✅ | chat-only: transcription skips to next in chain |
| Custom endpoint | ✅ | ✅ | any OpenAI-compatible URL |
| **Local (offline)** | ✅ | ✅ | Whisper + Qwen, WebGPU/WASM |

### Privacy & data

- **No backend, no database, no analytics.** The app is a static site; this repository is public so anyone can verify there is no telemetry.
- API keys, settings and history live **only in your browser** (localStorage/sessionStorage).
- Audio files are kept **in memory for the current session only**; they are never stored in history.
- Exports and printing happen **entirely client-side**.
- The Android APK stores its data under its own WebView origin (`https://localhost`), separate from the web app's origin — the two channels do not share history or cached models.
- The update check (manual or background) only reads the public latest-release tag from GitHub; no token, no account, no device identifier is sent.

### Two channels, one source

| | Web / PWA | Android APK (Capacitor) |
|---|---|---|
| Install | Chrome → "Install app" | download `SoundScript.apk` and install |
| Updates | instant, on every deploy | in-app self-update (SHA-256 verified) + optional background notification |
| Share audio | service worker → cache | native intent → plugin → cache |
| Offline | service worker + local models | bundle inside APK + local models |
| Storage | origin `pages.dev` | origin `https://localhost` (separate) |

The channels do not interfere: native-only modules activate inside the APK, web-only modules in the browser.

### Hosting & distribution

| What | Where |
|---|---|
| Live app (only official host) | `https://soundscript-app.pages.dev` — Cloudflare Pages |
| Landing page | `https://soundscript-home.pages.dev` — Cloudflare Pages |
| Android APK | [GitHub Releases](../../releases) — `SoundScript.apk` (+ SHA-256 checksum) |
| Source of truth | this public GitHub repository |

### Install as an app

- **Android (APK, recommended for sharing):** download [`SoundScript.apk`](https://github.com/elsewhere-s0ph/SoundScript/releases/latest/download/SoundScript.apk), open it, allow install from that source. Share a voice note from WhatsApp → transcription starts. Updates happen in-app: Info → *Check for updates*, or wait for the background notification; same package + signature, installs over the old one and keeps your data.
- **Android / Desktop Chrome-Edge (PWA):** install prompt with screenshots; long-press the icon for shortcuts. Updates arrive automatically.
- **iOS / iPadOS:** Safari → Share → *Add to Home Screen*.

> [!NOTE]
> iOS does not allow web apps in WhatsApp's share sheet (system limitation). Workaround: in WhatsApp long-press the audio → Share → **Save to Files**, then open SoundScript → **Choose audio**.

### Build from source

Stack: Vite · vanilla ES modules · [@huggingface/transformers](https://github.com/huggingface/transformers.js) · hand-rolled service worker · [Capacitor](https://capacitorjs.com) (Android).

    npm install
    npm run dev      # local dev server
    npm run build    # outputs dist/

### Performance & quality highlights

- Core bundle light; the ML library is a **separate chunk loaded on demand**.
- Self-hosted variable font with `preload` + `font-display: optional` → **zero layout shift**.
- Service worker: network-first navigations, cache-first assets, silent self-update.
- Lighthouse-optimized: AA contrast, focus management, live regions, semantic markup.
- APK bundles the web assets, so first launch works offline; models download once into the APK's own storage.

### Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `401/403` on a key | Key invalid or revoked — use the **Test** button before saving |
| `429` | Rate limit — the app retries once, then moves to the next provider |
| No WhatsApp share on iPhone | iOS limitation — use the Files workaround above |
| Local models slow first time | One-time download; use *Download local models now* on Wi-Fi |
| APK install blocked | Android setting — allow install from that source (browser/file manager) |
| APK not receiving audio | Install the latest APK over the old one (same signature); don't sideload a different build |
| APK shows old features | Use Info → *Check for updates* (in-app self-update), or install the newer release |
| No update notification | Android 13+ notification permission denied, or the background toggle is off in Info — the on-open check still works |

### Credits & license

Built with [Transformers.js](https://huggingface.co/docs/transformers.js), [Capacitor](https://capacitorjs.com), [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) and the public APIs of the providers listed above.
A [Little Elsewhere](https://littlelsewhere.pages.dev) project.
Personal project — all rights reserved unless a LICENSE file states otherwise.

[↑ Back to top](#top)

---

<a id="italiano"></a>
## 🇮🇹 Italiano

> [!TIP]
> **Provalo subito:** [soundscript-app.pages.dev](https://soundscript-app.pages.dev/) — nessuna registrazione, nessun server, nessun dato che lascia il dispositivo tranne le chiamate API che configuri tu. Oppure installa l'[APK Android](https://github.com/elsewhere-s0ph/SoundScript/releases/latest/download/SoundScript.apk).

### Cos'è SoundScript?

SoundScript è una **Progressive Web App privacy-first** che trascrive i messaggi vocali (es. da WhatsApp) e produce riassunti TL;DR su misura. Funziona con una **catena intelligente di provider**: le tue chiavi API vengono provate in ordine con retry e fallback di modello; se tutto fallisce — o sei offline — subentrano i **modelli on-device** (Whisper + Qwen via Transformers.js).

Lo stesso codice vive su **due canali**: web/PWA (aggiornamenti istantanei) e **APK Android nativo** costruito con Capacitor (web incluso, ricevitore di condivisione nativo, self-update in-app).

### Screenshot

| Desktop | Mobile |
|:---:|:---:|
| <img src="public/screenshots/wide-1280x720.png" alt="SoundScript su desktop" width="100%"> | <img src="public/screenshots/narrow-540x960.png" alt="SoundScript su mobile" width="270"> |

### Funzionalità

- 🎙️ **Catena di trascrizione** — OpenAI, Groq, Google Gemini, Mistral, endpoint custom compatibili OpenAI; Anthropic per i riassunti. Retry automatici, fallback sul modello suggerito, memoria errori per chiave.
- 🧠 **Fallback on-device** — Whisper (tiny/base) + Qwen2.5 in locale via WebGPU/WASM; completamente offline dopo il download.
- 📝 **TL;DR su misura** — lunghezza, stile (narrativo / elenco / azioni e scadenze / formale / amichevole), lingua, istruzioni personalizzate, preset salvati; automatico sopra i 60 s.
- ▶️ **Player audio integrato** — play/pausa, ±10 s, seek trascinabile, velocità 0,75×–2×.
- 🗂️ **Cronologia** — salvataggio automatico (ultime 20), ricerca su testo e data, elimina singola, svuota tutto, export JSON / Markdown / TXT e import JSON con deduplica.
- 🛡️ **Backup impostazioni** — export/import in due modalità: sicura (senza chiavi) e completa (con chiavi, avviso esplicito).
- 📤 **Export** — TXT, Markdown e PDF (foglio di stampa brandizzato).
- 📲 **Share target** — condividi l'audio direttamente da WhatsApp: sull'**APK Android** via intent nativo, sulla PWA web via service worker; su iOS usa il workaround File (vedi FAQ in-app).
- 🔄 **Self-update in-app (APK)** — controlla l'ultima release, scarica dentro l'app con verifica SHA-256, poi apre l'installer di sistema; i dati si conservano. Check background opzionale (~ogni 12 h) con notifica che porta direttamente al dialog di aggiornamento; toggle opt-out in Info.
- 🤖 **APK Android nativo** — WebView Capacitor con il bundle web incluso; ricevitore audio `ACTION_SEND` nativo; si installa sopra le versioni precedenti mantenendo i dati.
- 📱 **PWA completa** — installabile con icone, screenshot e scorciatoie home, supporto offline, aggiornamenti silenziosi in background.
- 🛟 **QoL** — recupero bozza dopo ricaricamenti accidentali, incolla-audio-dagli-appunti, pulsante annulla, tester chiavi API, tema manuale, vibrazione/notifiche a fine elaborazione, badge di stato.
- ♿ **Accessibile** — focus ring visibili, annunci live per screen reader, contrasto AA, supporto reduced-motion.

### Come funziona

1. **Input** — trascina un file, scegline uno, incolla dagli appunti o condividi da WhatsApp.
2. **Trascrivi** — i provider vengono provati nell'ordine della tua catena; i modelli locali chiudono la catena.
3. **Riassumi** — TL;DR generato con le tue regole (automatico per audio > 60 s).
4. **Usa** — riascolta col player, modifica, copia, esporta o ritrova in Cronologia.

### Provider supportati

| Provider | Trascrizione | Riassunto | Note |
|---|:---:|:---:|---|
| OpenAI | ✅ | ✅ | |
| Groq | ✅ | ✅ | tier gratuito veloce |
| Google Gemini | ✅ | ✅ | audio inline |
| Mistral | ✅ | ✅ | Voxtral STT |
| Anthropic | ❌ | ✅ | solo chat: la trascrizione salta al prossimo in catena |
| Endpoint custom | ✅ | ✅ | qualsiasi URL compatibile OpenAI |
| **Locale (offline)** | ✅ | ✅ | Whisper + Qwen, WebGPU/WASM |

### Privacy e dati

- **Nessun backend, nessun database, nessuna analytics.** L'app è un sito statico; questo repository è pubblico, chiunque può verificare che non c'è telemetria.
- Chiavi API, impostazioni e cronologia vivono **solo nel tuo browser** (localStorage/sessionStorage).
- I file audio restano **in memoria solo per la sessione corrente**; non vengono mai salvati in cronologia.
- Export e stampa avvengono **interamente client-side**.
- L'APK Android salva i dati sotto la propria origine WebView (`https://localhost`), separata da quella della web app: i due canali non condividono cronologia né modelli in cache.
- Il check aggiornamenti (manuale o background) legge solo il tag pubblico dell'ultima release da GitHub; nessun token, nessun account, nessun identificatore del dispositivo viene inviato.

### Due canali, una sorgente

| | Web / PWA | APK Android (Capacitor) |
|---|---|---|
| Installazione | Chrome → "Installa app" | scarica `SoundScript.apk` e installa |
| Aggiornamenti | istantanei, a ogni deploy | self-update in-app (verifica SHA-256) + notifica background opzionale |
| Condivisione audio | service worker → cache | intent nativo → plugin → cache |
| Offline | service worker + modelli locali | bundle dentro l'APK + modelli locali |
| Storage | origine `pages.dev` | origine `https://localhost` (separata) |

I canali non interferiscono: i moduli solo-nativi si attivano dentro l'APK, quelli solo-web nel browser.

### Hosting e distribuzione

| Cosa | Dove |
|---|---|
| App live (unico host ufficiale) | `https://soundscript-app.pages.dev` — Cloudflare Pages |
| Landing page | `https://soundscript-home.pages.dev` — Cloudflare Pages |
| APK Android | [GitHub Releases](../../releases) — `SoundScript.apk` (+ checksum SHA-256) |
| Sorgente di verità | questo repository GitHub pubblico |

### Installa come app

- **Android (APK, consigliato per la condivisione):** scarica [`SoundScript.apk`](https://github.com/elsewhere-s0ph/SoundScript/releases/latest/download/SoundScript.apk), aprilo, consenti l'installazione da quella origine. Condividi un vocale da WhatsApp → la trascrizione parte. Gli aggiornamenti avvengono in-app: Info → *Controlla aggiornamenti*, oppure attendi la notifica background; stesso package + firma, si installa sopra il vecchio e mantiene i dati.
- **Android / Desktop Chrome-Edge (PWA):** prompt di installazione con screenshot; tieni premuta l'icona per le scorciatoie. Gli aggiornamenti arrivano automaticamente.
- **iOS / iPadOS:** Safari → Condividi → *Aggiungi a Home*.

> [!NOTE]
> iOS non consente alle web app di comparire nel menu Condividi di WhatsApp (limite di sistema). Workaround: in WhatsApp tieni premuto l'audio → Condividi → **Salva su File**, poi apri SoundScript → **Scegli audio**.

### Build dal sorgente

Stack: Vite · moduli ES vanilla · [@huggingface/transformers](https://github.com/huggingface/transformers.js) · service worker artigianale · [Capacitor](https://capacitorjs.com) (Android).

    npm install
    npm run dev      # dev server locale
    npm run build    # produce dist/

### Performance e qualità

- Bundle core leggero; la libreria ML è un **chunk separato caricato on demand**.
- Font variabile self-hosted con `preload` + `font-display: optional` → **zero layout shift**.
- Service worker: navigazioni network-first, asset cache-first, auto-aggiornamento silenzioso.
- Ottimizzato Lighthouse: contrasto AA, gestione focus, live region, markup semantico.
- L'APK include gli asset web, quindi il primo avvio funziona offline; i modelli si scaricano una volta nello storage dell'APK.

### Risoluzione problemi

| Sintomo | Causa / fix |
|---|---|
| `401/403` su una chiave | Chiave non valida o revocata — usa il pulsante **Test** prima di salvare |
| `429` | Rate limit — l'app riprova una volta, poi passa al provider successivo |
| Niente condivisione WhatsApp su iPhone | Limite iOS — usa il workaround File qui sopra |
| Modelli locali lenti la prima volta | Download una tantum; usa *Scarica modelli locali ora* in Wi-Fi |
| Installazione APK bloccata | Impostazione Android — consenti l'installazione da quella origine (browser/file manager) |
| L'APK non riceve l'audio | Installa l'APK più recente sopra il vecchio (stessa firma); non sideloadare build diverse |
| L'APK mostra funzioni vecchie | Usa Info → *Controlla aggiornamenti* (self-update in-app), o installa la release più recente |
| Nessuna notifica di aggiornamento | Permesso notifiche negato (Android 13+), o toggle background spento in Info — il check all'apertura funziona comunque |

### Crediti e licenza

Costruito con [Transformers.js](https://huggingface.co/docs/transformers.js), [Capacitor](https://capacitorjs.com), [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) e le API pubbliche dei provider elencati sopra.
Un progetto [Little Elsewhere](https://littlelsewhere.pages.dev).
Progetto personale — tutti i diritti riservati salvo diversa indicazione in un file LICENSE.

[↑ Torna su](#top)
