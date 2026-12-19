/* ============================================================
 * KIFlowstate – Video Resources Data
 * ============================================================
 *
 *  HOW TO ADD A NEW VIDEO
 *  ----------------------
 *  1. Copy the YouTube video ID from the URL.
 *       https://www.youtube.com/watch?v=ABC123xyz   →  id: "ABC123xyz"
 *  2. Paste a new entry at the TOP of the VIDEOS array (newest first).
 *  3. Fill in title / publishedAt / description / sections.
 *  4. Title and description can be a plain string OR an object
 *     { de: "…", en: "…" } if you want both languages.
 *  5. Each video lives at:    /resources.html#<id>
 *     – exactly the URL you paste in your YouTube comments.
 *
 *  SECTION TYPES
 *  -------------
 *  • "prompts"  — copy-able prompt cards.
 *                 items: [{ title, content }]
 *  • "links"    — labeled outbound links.
 *                 items: [{ label, url, description? }]
 *  • "text"     — free-form HTML paragraph(s).
 *                 items: [{ html }]   (HTML is rendered as-is)
 *
 *  Thumbnails are local files: after adding a video run
 *      python scripts/fetch-self-hosted-assets.py thumbs
 *  It saves images/yt/<id>.jpg and <id>-sm.jpg. Nothing loads from YouTube until play.
 * ============================================================
 */

const VIDEOS = [
  {
    // Serie "KI schneidet deine Videos" (Teile und Ressourcen-Gate, rein datengetrieben).
    // Alle Platzhalter sind mit TODO(release) markiert; die Reihenfolge der
    // Release-Schritte steht in Videos/Video Studio Agent Tutorial/PROJECT.md.
    // Ein neuer Teil braucht nur einen weiteren Eintrag in "parts" (id "teil-N")
    // und, wenn er einen eigenen Code bekommt, einen Hash in firestore.rules.
    "id": "videostudio",
    "aliases": [
      "video-studio-agent",
      "videostudio-serie",
      "videostudio-teil-1",
      "videostudio-teil-2",
      "videostudio-teil-3"
    ],
    "series": true,
    // Veröffentlichung von Teil 1. Mit Uhrzeit, damit Startseite und
    // Ressourcenseite von selbst umschalten, ohne zweiten Deploy.
    "publishedAt": "2026-11-15T09:00:00+01:00",
    "youtubeId": "vilBacIGMvI",
    // Thumbnail von Teil 1 (Thumbnails/Vid24.png, 1280x720). Die Promo-Variante ist 1000x563.
    "thumbnailUrl": "images/vid24-ki-editiert-alles.jpg",
    "promoThumbnailUrl": "images/youtube-promo/videostudio.webp",
    "title": {
      "de": "KI schneidet deine Videos: die Serie",
      "en": "AI edits your videos: the series"
    },
    "description": {
      "de": "Drei Teile, ein Ziel: KI-Agenten schneiden deine Videos. Teil 1 baut deinen eigenen Video-Studio-Agenten für Longform, Teil 2 baut deine automatisierte Shorts-Fabrik, Teil 3 erzeugt Cinematic-Clips über Video-APIs. Zu jedem Teil gibt es ein kostenloses Ressourcenpaket; der Code dafür steht im Video.",
      "en": "Three parts, one goal: AI agents edit your videos. Part 1 builds your own video studio agent for longform, part 2 builds your automated shorts factory, part 3 creates cinematic clips through video APIs. Each part comes with a free resource pack; the unlock code is shown in the video."
    },
    "gate": {
      "id": "videostudio",
      // TODO(release): Teaser-Stichpunkte (3 bis 5, DE und EN) an den finalen Paketinhalt anpassen.
      "teaser": {
        "de": [
          "Setup-Prompt für Codex oder Claude Code, mit dem dein Agent das Studio in einem neuen Ordner aufbaut",
          "Ordnerstruktur und Anleitung für ein wiederverwendbares Video-Studio mit deiner eigenen Marke",
          "Links zu Hyperframes, ElevenLabs, OBS-Audiospuren und den Agenten-Dokumentationen",
          "Zugriff auf alle drei Teile der Serie, auch auf die Pakete, die noch kommen"
        ],
        "en": [
          "Setup prompt for Codex or Claude Code that lets your agent build the studio in a fresh folder",
          "Folder structure and guide for a reusable video studio with your own brand",
          "Links to Hyperframes, ElevenLabs, OBS audio tracks and the agent documentation",
          "Access to all three parts of the series, including the packs still to come"
        ]
      }
    },
    "parts": [
      {
        "id": "teil-1",
        "label": { "de": "Teil 1", "en": "Part 1" },
        "title": {
          "de": "Dein eigener Video-Studio-Agent (Longform)",
          "en": "Your own video studio agent (longform)"
        },
        "status": "published",
        "youtubeId": "vilBacIGMvI",
        "summary": {
          "de": "Du richtest in einem leeren Ordner einen Agenten ein, der deine Marke kennt, Motion-Graphics rendert, deine Aufnahme schneidet und das fertige MP4 prüft. Das Paket enthält den Setup-Prompt, den Aufbau des Starter-Pakets und alle Werkzeuge aus dem Video.",
          "en": "You set up an agent in an empty folder that knows your brand, renders motion graphics, edits your recording and checks the finished MP4. The pack contains the setup prompt, the starter package layout and every tool shown in the video."
        },
        "sections": [
          {
            "heading": { "de": "Setup-Prompt", "en": "Setup prompt" },
            "type": "prompts",
            "items": [
              {
                "title": {
                  "de": "Onboarding-Prompt: dein Video-Studio im Starter-Paket einrichten",
                  "en": "Onboarding prompt: set up your video studio from the starter package"
                },
                // Wörtlich aus ONBOARDING-PROMPT.md des Starter-Pakets
                // (github.com/JulianKarge/LFVideo-Studio-Agent_KIFlowstate, Stand f68004f plus Klon-Schritt 0, im Paket lokal ergänzt).
                // Bei Änderungen am Paket hier mitziehen.
                "content": `Hilf mir, in diesem Ordner mein eigenes, wiederverwendbares KI-Video-Studio einzurichten.
Ich nutze bereits Claude Code oder Codex.

0. Starter-Paket holen: Liegt in diesem Ordner noch keine AGENTS.md, dann klone zuerst das Paket.
   Ist der Ordner leer, direkt hier hinein:
   git clone https://github.com/JulianKarge/LFVideo-Studio-Agent_KIFlowstate.git .
   Ist er nicht leer, klone in den Unterordner my-video-studio und arbeite ab dann nur dort.
   Fehlt Git, zeig mir den Installationsbefehl oder den ZIP-Download von GitHub. Überschreibe
   keine vorhandenen Dateien. Liegt das Paket schon hier, überspring diesen Schritt.

Lies danach AGENTS.md. Die Skills liegen als Dateien unter .claude/skills/<name>/SKILL.md
(für Codex unter .agents/skills/). Lies die jeweilige SKILL.md direkt, falls der Skill in
dieser Sitzung noch nicht geladen ist. Arbeite die Skills in dieser Reihenfolge ab und prüfe
jeden Schritt, bevor du ihn als erledigt meldest:

1. Skill studio-setup: Prüfe Betriebssystem, Node, FFmpeg und die gepinnte Hyperframes-Version
   mit scripts/check-setup.mjs. Installiere nichts selbst, zeig mir stattdessen die fehlenden
   Befehle. Installiere die offiziellen Hyperframes-Skills nach dem aktuell dokumentierten Weg
   und rendere den 2-Sekunden-Funktionstest. Sag mir, was der erste Render herunterlädt.

2. Skill brand-interview: Frag mich kompakt nach Marke, Zielgruppe, Ton, Farben, Schriften und
   Beispielen, die mir gefallen. Die mitgelieferte Marke "Fjordlicht" ist nur eine Demo; meine
   Antworten ersetzen sie in brand/tokens.json, identity.md und motion.md. Wenn ich noch keine
   Identität habe, schlag mir zwei bis drei klare Richtungen vor. Erzeuge danach tokens.css.

3. Skill motion-library: Rendere die drei Beispiele (lower-third, point-graphic,
   floating-preview) mit meiner Marke, zeig mir je ein Vorschaubild, nimm mein Feedback auf
   und setze freigegebene Beispiele in library/index.json auf approved.

4. Optional: Biete ElevenLabs als Audio-Modul an. Erkläre Nutzen und Kostenart, bevor etwas
   kostet. Der Schlüssel kommt nur in .env, nie in den Chat. Meine eigene Stimme bleibt;
   Transkripte und Zeitmarken sind der Standardnutzen.

5. Skill edit-recording: Führe mich zu einer kurzen Testaufnahme (20 bis 40 Sekunden) mit
   getrennter Kamera- und Bildschirm-Datei und separatem Mikrofon. Miss den Versatz, lege
   projects/first-video an, plane den Schnitt (Kamera voll, Kamera klein oben rechts, eine
   Punkt-Grafik, Abschluss) und liefere ein geprüftes MP4 mit Ton.

6. Speichere nur ausdrücklich bestätigte Vorlieben in brand/preferences.md. Projektbezogene
   Korrekturen bleiben im Projekt. Schreib am Ende in PROJECT.md, was fertig ist und was als
   Nächstes kommt.

Frag nur nach Angaben, die das Ergebnis wesentlich verändern. Behaupte keine Installation,
Verbindung oder Prüfung, die du nicht tatsächlich durchgeführt hast. Beginne jetzt mit dem
Skill studio-setup.`
              }
            ]
          },
          {
            "heading": {
              "de": "So ist das Starter-Paket aufgebaut",
              "en": "How the starter package is structured"
            },
            "type": "text",
            "items": [
              {
                // Ordnerbaum aus README.md (Abschnitt "Was im Paket ist") des Starter-Pakets, Stand f68004f.
                "html": {
                  "de": `<p>So sieht das Starter-Paket aus, wenn du es herunterlädst. Marke, Vorlieben und freigegebene Vorlagen liegen zentral, jede neue Produktion startet als Kopie von <code>projects/_template</code>. Die mitgelieferte Marke „Fjordlicht“ ist nur eine Demo; im Onboarding ersetzt dein Agent sie durch deine eigene.</p>
<pre class="resource-tree">my-video-studio/
  README.md
  AGENTS.md
  CLAUDE.md
  ONBOARDING-PROMPT.md
  LICENSE
  LICENSES.md
  package.json
  brand/
    tokens.json
    tokens.css
    identity.md
    motion.md
    preferences.md
    examples/
  library/
    index.json
    lower-third/
    point-graphic/
    floating-preview/
  projects/
    _template/
  .claude/skills/
  .agents/skills/
  scripts/
    check-setup.mjs
    render.mjs
    build-tokens.mjs
    sync-offset.mjs
    mini-render/
  .env.example
  .gitignore</pre>
<p>AGENTS.md ist der Arbeitsvertrag deines Agenten, CLAUDE.md bindet ihn für Claude Code ein, und die vier Skills liegen für Claude Code und Codex bei. Jedes Beispiel in <code>library/</code> trägt seine Marken-Tokens direkt in der eigenen index.html; <code>scripts/build-tokens.mjs</code> aktualisiert sie aus <code>brand/tokens.json</code>. API-Schlüssel gehören nur in die lokale .env, nie in den Chat und nie ins Repo.</p>`,
                  "en": `<p>This is what the starter package looks like when you download it. Brand, preferences and approved templates live in one place, every new production starts as a copy of <code>projects/_template</code>. The bundled brand “Fjordlicht” is only a demo; during onboarding your agent replaces it with your own.</p>
<pre class="resource-tree">my-video-studio/
  README.md
  AGENTS.md
  CLAUDE.md
  ONBOARDING-PROMPT.md
  LICENSE
  LICENSES.md
  package.json
  brand/
    tokens.json
    tokens.css
    identity.md
    motion.md
    preferences.md
    examples/
  library/
    index.json
    lower-third/
    point-graphic/
    floating-preview/
  projects/
    _template/
  .claude/skills/
  .agents/skills/
  scripts/
    check-setup.mjs
    render.mjs
    build-tokens.mjs
    sync-offset.mjs
    mini-render/
  .env.example
  .gitignore</pre>
<p>AGENTS.md is your agent’s working contract, CLAUDE.md wires it into Claude Code, and the four skills ship for both Claude Code and Codex. Every example in <code>library/</code> carries its brand tokens directly in its own index.html; <code>scripts/build-tokens.mjs</code> updates them from <code>brand/tokens.json</code>. API keys belong in the local .env only, never in the chat and never in the repo.</p>`
                }
              }
            ]
          },
          {
            "heading": { "de": "Werkzeuge", "en": "Tools" },
            "type": "links",
            "items": [
              {
                "label": "Hyperframes auf GitHub",
                "url": "https://github.com/heygen-com/hyperframes",
                "description": {
                  "de": "Der Renderer, mit dem dein Agent HTML zu Video macht. Mit offiziellen Skills für Codex und Claude Code.",
                  "en": "The renderer your agent uses to turn HTML into video. Comes with official skills for Codex and Claude Code."
                }
              },
              {
                "label": "ElevenLabs",
                "url": "https://elevenlabs.io/",
                "description": {
                  "de": "Optionales Audio-Modul für Sprachausgabe und Stimmen. Kostenpflichtig; der API-Schlüssel gehört in eine lokale Umgebungsdatei.",
                  "en": "Optional audio module for speech and voices. Paid; the API key belongs in a local environment file."
                }
              },
              {
                "label": { "de": "OBS: Audio-Mixer-Guide (Spuren zuweisen)", "en": "OBS: Audio Mixer Guide (assigning tracks)" },
                "url": "https://obsproject.com/kb/audio-mixer-guide",
                "description": {
                  "de": "So landen Mikrofon und Systemton auf getrennten Spuren, damit der Agent sauber schneiden kann.",
                  "en": "How to put microphone and system audio on separate tracks so the agent can edit cleanly."
                }
              },
              {
                "label": { "de": "Claude Code: Dokumentation", "en": "Claude Code: documentation" },
                "url": "https://code.claude.com/docs/en/overview",
                "description": {
                  "de": "Einstieg, Skills und Projektanweisungen für Claude Code.",
                  "en": "Getting started, skills and project instructions for Claude Code."
                }
              },
              {
                "label": { "de": "Codex: AGENTS.md verstehen", "en": "Codex: understanding AGENTS.md" },
                "url": "https://learn.chatgpt.com/docs/agent-configuration/agents-md",
                "description": {
                  "de": "Wie Codex die Projektanweisungen aus AGENTS.md liest und anwendet.",
                  "en": "How Codex reads and applies the project instructions in AGENTS.md."
                }
              }
            ]
          },
          {
            "heading": { "de": "Starter-Paket herunterladen", "en": "Download the starter package" },
            "type": "links",
            "icon": "fa-box-open",
            "items": [
              {
                "label": { "de": "Starter-Paket auf GitHub", "en": "Starter package on GitHub" },
                // Öffentliches Starter-Paket (MIT), veröffentlicht 2026-11-12.
                "url": "https://github.com/JulianKarge/LFVideo-Studio-Agent_KIFlowstate",
                "description": {
                  "de": "Der komplette Studio-Ordner: AGENTS.md, vier Skills für Claude Code und Codex, drei Motion-Beispiele und Prüfskripte. Kostenlos unter MIT-Lizenz.",
                  "en": "The complete studio folder: AGENTS.md, four skills for Claude Code and Codex, three motion examples and check scripts. Free under the MIT license."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "teil-2",
        "label": { "de": "Teil 2", "en": "Part 2" },
        "title": {
          "de": "So baust du deine automatisierte Shorts-Fabrik",
          "en": "How to build your automated shorts factory"
        },
        // TODO(release Teil 2): youtubeId eintragen, sobald das Video hochgeladen ist. Code-Hash steht seit 2026-12-19 in firestore.rules.
        "status": "published",
        "youtubeId": null,
        // Thumbnail von Teil 2 (Thumbnails/Vid25.png, 1280x720).
        "thumbnailUrl": "images/vid25-shorts-fabrik.jpg",
        "summary": {
          "de": "Du legst Handy-Clips in einen Ordner, sagst per Sprachnachricht, was du willst, und dein Agent baut daraus ein fertiges 9:16-Short: Schnitt auf den Beat, Zeitraffer, Grafiken neben der Person, Zähler, Untertitel und ein Posting-Paket. Das Paket erweitert das Studio aus Teil 1 und holt es sich in einem leeren Ordner selbst.",
          "en": "You drop phone clips into a folder, say what you want in a voice message, and your agent builds a finished 9:16 short: cuts on the beat, time-lapses, graphics next to the person, counters, captions and a posting package. The pack extends the studio from part 1 and fetches it by itself in an empty folder."
        },
        "sections": [
          {
            "heading": { "de": "Shortform-Prompt", "en": "Shortform prompt" },
            "type": "prompts",
            "items": [
              {
                "title": {
                  "de": "Shortform-Prompt: dein Studio um die Shorts-Maschine erweitern",
                  "en": "Shortform prompt: add the shorts machine to your studio"
                },
                // Wörtlich aus SHORTFORM-PROMPT.md des Shorts-Pakets
                // (github.com/JulianKarge/SFVideo-Studio-Agent_KIFlowstate). Bei Änderungen am Paket hier mitziehen.
                "content": `Erweitere mein Video-Studio um eine Shorts-Maschine: Ich lege Clips in einen Ordner, sage per
Sprachnachricht oder kurzem Text, was ich will, und du baust daraus ein fertiges Hochformat-Short
mit Schnitt, Musik, Grafiken, Untertiteln und optional meiner Stimme.

0. Studio finden: Liegt hier eine AGENTS.md mit brand/tokens.json, ist das mein Studio aus Teil 1.
   Ist der Ordner leer, klone zuerst Teil 1 hierher:
   git clone https://github.com/JulianKarge/LFVideo-Studio-Agent_KIFlowstate.git .
   und fuehre aus dessen ONBOARDING-PROMPT.md nur die Skills studio-setup und brand-interview aus.
   Ueberschreibe keine vorhandenen Dateien.

1. Erweiterung holen und installieren:
   git clone https://github.com/JulianKarge/SFVideo-Studio-Agent_KIFlowstate.git .shortform-pack
   node .shortform-pack/install.mjs .            (zeigt nur, was passiert)
   node .shortform-pack/install.mjs . --apply    (installiert, ueberschreibt nichts)
   Danach node scripts/build-tokens.mjs. Lies AGENTS.md neu und die Skills unter
   .claude/skills/shortform*/SKILL.md (fuer Codex .agents/skills/).

2. Skill shortform-setup: node scripts/shorts/doctor.mjs, dann frag mich in einem Block nach
   Sprache und Anrede, Standardformat (sport, tutorial, news oder ein eigenes), Outro-Text und
   Stimme (meine eigenen Aufnahmen, eine ElevenLabs-Stimme oder keine). Schluessel trage ich selbst
   in .env ein, nie im Chat. Erklaere vorher, was ElevenLabs und Pexels kosten oder nicht kosten.
   Hilf mir, zwei, drei lizenzfreie Musiktracks mit Lizenzzeile in resources/music/catalog.json
   einzutragen. Rendere die sechs Shorts-Vorlagen in meiner Marke und zeig sie als Kontaktbogen.

3. Erstes Short mit dem Skill shortform: Leg projects/<datum>_<name>/ aus shorts/_template an und
   sag mir, wohin ich Clips und meine Sprachnachricht (brief.m4a) legen soll. Dann: intake,
   Kontaktboegen ansehen, clips.json und edl.json schreiben,
   Musik waehlen und die Schnitte auf den Beat legen, check.mjs, und zeig mir den Plan
   (edit/plan.md) bevor du schneidest. Nach meinem Ok: Stimme, Untertitel, bauen, mit verify.mjs
   pruefen, jeden Bildstreifen ansehen, Posting-Paket schreiben.

4. Speichere nur Regeln, die ich ausdruecklich fuer immer will, in brand/preferences.md.
   Korrekturen an einem Short bleiben in dessen PROJECT.md.

Frag nur nach Dingen, die das Ergebnis wesentlich veraendern. Behaupte keine Installation,
Verbindung oder Pruefung, die du nicht ausgefuehrt hast. Nutze nur Musik mit Lizenzeintrag und
fremdes Videomaterial nur ueber Pexels. Beginne jetzt mit Schritt 0.`
              }
            ]
          },
          {
            "heading": {
              "de": "Das kommt in dein Studio",
              "en": "What gets added to your studio"
            },
            "type": "text",
            "items": [
              {
                // Ordnerbaum aus README.md (Abschnitt "Was installiert wird") des Shorts-Pakets.
                "html": {
                  "de": `<p>Die Erweiterung überschreibt nichts in deinem Studio. Sie legt drei Skills, die Werkzeuge für Shorts, drei Formate und sechs Vorlagen in deiner Marke dazu. Jedes neue Short startet als Kopie von <code>shorts/_template</code>.</p>
<pre class="resource-tree">dein-studio/
  .claude/skills/ und .agents/skills/
    shortform/            vom Ordner zum fertigen Short
    shortform-setup/      einmalig einrichten: Stimme, Musik, Format, Vorlagen
    shortform-sources/    fremdes Material (Pexels), Musik und Rechte
  scripts/shorts/
    doctor.mjs            kann das Studio Shorts bauen?
    intake.mjs            Clips messen, Sprachnachricht transkribieren
    sheets.mjs            Kontaktbögen: der Agent sieht dein Material wirklich an
    check.mjs             Schnittliste prüfen, Plan in Klartext
    music.mjs             Tempo erkennen, Schnitte auf den Beat
    voice.mjs             ElevenLabs-Stimme oder eigene Aufnahme
    captions.mjs          Untertitel im Sprechrhythmus
    build.mjs             schneiden, mischen, rendern
    verify.mjs            Selbstprüfung mit Bildstreifen um jeden Schnitt
    broll.mjs             Pexels-Videos lizenzsauber laden
    package.mjs           Titel, Beschreibung, Hashtags, Lizenzen
  shorts/
    config.example.json   Sprache, Format, Stimme, Outro
    formats/              sport, tutorial, news
    _template/            neues Short-Projekt
  library/short-*/        Hook, Karte, Zähler, Punkte, Untertitel, Outro
  resources/music/catalog.json   Musik nur mit Lizenzeintrag</pre>
<p>Der Agent ist das Gehirn, die Skripte sind Werkzeuge: Er sieht sich jeden Clip an, plant den Schnitt und zeigt dir den Plan in Klartext, bevor er baut. Gerendert wird lokal und kostenlos. Kosten entstehen nur, wenn du ElevenLabs einschaltest. API-Schlüssel gehören nur in die lokale .env, nie in den Chat.</p>`,
                  "en": `<p>The add-on overwrites nothing in your studio. It adds three skills, the tools for shorts, three formats and six templates in your brand. Every new short starts as a copy of <code>shorts/_template</code>.</p>
<pre class="resource-tree">your-studio/
  .claude/skills/ and .agents/skills/
    shortform/            from folder to finished short
    shortform-setup/      one-time setup: voice, music, format, templates
    shortform-sources/    third-party footage (Pexels), music and rights
  scripts/shorts/
    doctor.mjs            can the studio build shorts?
    intake.mjs            measure clips, transcribe the voice message
    sheets.mjs            contact sheets: the agent really looks at your footage
    check.mjs             check the cut list, plan in plain language
    music.mjs             detect tempo, put cuts on the beat
    voice.mjs             ElevenLabs voice or your own recording
    captions.mjs          captions in speech rhythm
    build.mjs             cut, mix, render
    verify.mjs            self-check with frame strips around every cut
    broll.mjs             load Pexels videos with clean licensing
    package.mjs           title, description, hashtags, licenses
  shorts/
    config.example.json   language, format, voice, outro
    formats/              sport, tutorial, news
    _template/            new short project
  library/short-*/        hook, label, counter, points, captions, outro
  resources/music/catalog.json   music only with a license entry</pre>
<p>The agent is the brain, the scripts are tools: it looks at every clip, plans the cut and shows you the plan in plain language before it builds. Rendering is local and free. Costs only arise if you switch on ElevenLabs. API keys belong in the local .env only, never in the chat.</p>`
                }
              }
            ]
          },
          {
            "heading": { "de": "Werkzeuge", "en": "Tools" },
            "type": "links",
            "items": [
              {
                "label": { "de": "Mixkit: freie Musik", "en": "Mixkit: free music" },
                "url": "https://mixkit.co/free-stock-music/",
                "description": {
                  "de": "Musik mit freier Lizenz für YouTube, Instagram und TikTok, ohne Namensnennung. Jeder Track bekommt eine Lizenzzeile in deinem Katalog.",
                  "en": "Music with a free license for YouTube, Instagram and TikTok, no attribution needed. Every track gets a license line in your catalog."
                }
              },
              {
                "label": "ElevenLabs",
                "url": "https://elevenlabs.io/",
                "description": {
                  "de": "Optional: deine Stimme für Erklär-Shorts und die Transkription deiner Sprachnachricht. Kostenpflichtig; der Schlüssel gehört in die lokale .env.",
                  "en": "Optional: your voice for explainer shorts and transcription of your voice message. Paid; the key belongs in the local .env."
                }
              },
              {
                "label": { "de": "Pexels: freies Videomaterial", "en": "Pexels: free stock footage" },
                "url": "https://www.pexels.com/api/",
                "description": {
                  "de": "Optional: kostenloser API-Schlüssel für fremdes Videomaterial, zum Beispiel im Format news.",
                  "en": "Optional: free API key for third-party footage, for example in the news format."
                }
              },
              {
                "label": "Hyperframes auf GitHub",
                "url": "https://github.com/heygen-com/hyperframes",
                "description": {
                  "de": "Der Renderer aus Teil 1, mit dem dein Agent die Grafiken und das fertige Short baut.",
                  "en": "The renderer from part 1 your agent uses to build the graphics and the finished short."
                }
              }
            ]
          },
          {
            "heading": { "de": "Shorts-Paket herunterladen", "en": "Download the shorts pack" },
            "type": "links",
            "icon": "fa-box-open",
            "items": [
              {
                "label": { "de": "Shorts-Paket auf GitHub", "en": "Shorts pack on GitHub" },
                // Öffentliches Shorts-Paket (MIT), veröffentlicht 2026-11-28.
                "url": "https://github.com/JulianKarge/SFVideo-Studio-Agent_KIFlowstate",
                "description": {
                  "de": "Drei Skills für Claude Code und Codex, die Werkzeuge für Shorts, drei Formate und sechs Vorlagen. Kostenlos unter MIT-Lizenz. Braucht das Studio aus Teil 1, Node.js 22 und FFmpeg.",
                  "en": "Three skills for Claude Code and Codex, the tools for shorts, three formats and six templates. Free under the MIT license. Needs the studio from part 1, Node.js 22 and FFmpeg."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "teil-3",
        "label": { "de": "Teil 3", "en": "Part 3" },
        "title": {
          "de": "Cinematic-Clips über Video-APIs (Movie-Tool)",
          "en": "Cinematic clips through video APIs (movie tool)"
        },
        // TODO(release Teil 3): status "published", youtubeId, sections füllen und den Code-Hash in firestore.rules eintragen.
        "status": "coming-soon",
        "youtubeId": null,
        "summary": {
          "de": "Slow-Mo, Themes und Übergänge als Cinematic-Clips, erzeugt über Video-APIs wie Higgsfield und gesteuert aus Claude Code. Das Paket folgt mit dem Video.",
          "en": "Slow-mo, themes and transitions as cinematic clips, generated through video APIs such as Higgsfield and controlled from Claude Code. The pack follows with the video."
        },
        "sections": []
      }
    ]
  },
  {
    "id": "jev",
    "aliases": [
      "typesafe-jev",
      "jev-decision-models"
    ],
    "youtubeId": "6mu-Y7eSLPs",
    "thumbnailUrl": "images/jev-thumbnail.jpg",
    "promoThumbnailUrl": "images/youtube-promo/jev.webp",
    "title": {
      "de": "Jev von TypeSafe: KI-Entscheidungen in der Praxis",
      "en": "TypeSafe Jev: AI decisions in practice"
    },
    "publishedAt": "2026-10-17",
    "description": {
      "de": "Alle Referenzlinks zum Jev-Video: TypeSafe, API-Einrichtung, Studien, Modellgrenzen und Alternativen. Dazu das gezeigte AdBlocker-Projekt und die im Video erwähnten Tools.",
      "en": "Reference links for the Jev video: TypeSafe, API setup, research, model limitations and alternatives. Also includes the AdBlocker project shown in the video and the other tools mentioned."
    },
    "groups": [
      {
        "id": "start",
        "title": {
          "de": "Jev ausprobieren",
          "en": "Try Jev"
        },
        "subtitle": {
          "de": "Anbieter, API-Konsole und Dokumentation für deinen Einstieg.",
          "en": "The provider, API console and documentation to get started."
        },
        "icon": "fa-bolt",
        "open": true
      },
      {
        "id": "quellen",
        "title": {
          "de": "Hintergrund, Studie und Grenzen",
          "en": "Background, study and limitations"
        },
        "subtitle": {
          "de": "Originalquellen zu den Erklärungen und Zahlen im Video.",
          "en": "Original sources behind the explanations and figures in the video."
        },
        "icon": "fa-book-open"
      },
      {
        "id": "alternativen",
        "title": {
          "de": "Alternativen zu Jev",
          "en": "Alternatives to Jev"
        },
        "subtitle": {
          "de": "Clef, Clef-flash und Microsoft-Decision-1 direkt bei den Anbietern.",
          "en": "Clef, Clef-flash and Microsoft-Decision-1, directly from their providers."
        },
        "icon": "fa-code-compare"
      },
      {
        "id": "projekte",
        "title": {
          "de": "Gezeigtes Projekt und weitere Tools",
          "en": "Featured project and other tools"
        },
        "subtitle": {
          "de": "Der Jev-AdBlocker sowie Claude, n8n und Make aus dem Video.",
          "en": "The Jev AdBlocker plus Claude, n8n and Make, as mentioned in the video."
        },
        "icon": "fa-link"
      }
    ],
    "sections": [
      {
        "heading": {
          "de": "Links zum Video",
          "en": "Links for the video"
        },
        "type": "text",
        "items": [
          {
            "html": {
              "de": "<p>Hier findest du die Referenzen zu den Beispielen mit Emoji-Suche, Kommentaren, Support-Anfragen, Lead Scoring und Vertragssuche. Die Quellen sind nach Thema sortiert. Stand der Linkprüfung: 17.10.2026.</p><p>Preise und Modelle können sich ändern. Schau für den aktuellen Stand in die verlinkten Anbieterquellen. Herstellerangaben und Ergebnisse einer einzelnen Studie sind keine Garantie für deinen eigenen Anwendungsfall.</p>",
              "en": "<p>Find the references behind the emoji search, comment sorting, support routing, lead scoring and contract search examples. Sources are grouped by topic. Links checked on October 17, 2026.</p><p>Prices and models can change. Check the linked provider pages for current information. Vendor claims and results from a single study do not guarantee performance on your own task.</p>"
            }
          }
        ]
      },
      {
        "group": "start",
        "heading": {
          "de": "TypeSafe und API-Einstieg",
          "en": "TypeSafe and API setup"
        },
        "type": "links",
        "items": [
          {
            "label": "TypeSafe AI / Jev",
            "url": "https://typesafe.ai/",
            "description": {
              "de": "Die offizielle Website des Anbieters und Ausgangspunkt für Jev.",
              "en": "The provider's official website and starting point for Jev."
            }
          },
          {
            "label": {
              "de": "TypeSafe API-Konsole",
              "en": "TypeSafe API console"
            },
            "url": "https://console.typesafe.ai/",
            "description": {
              "de": "Account und API-Zugang einrichten, wie im Video gezeigt. Anmeldung erforderlich.",
              "en": "Set up your account and API access, as shown in the video. Sign-in required."
            }
          },
          {
            "label": {
              "de": "Jev-Dokumentation: Introduction",
              "en": "Jev documentation: Introduction"
            },
            "url": "https://docs.typesafe.ai/introduction",
            "description": {
              "de": "State und typisierte Fragen mit choice, score und noul: die Grundlage hinter den gezeigten Entscheidungen.",
              "en": "State and typed questions with choice, score and noul: the foundation of the decisions demonstrated."
            }
          }
        ]
      },
      {
        "group": "quellen",
        "heading": {
          "de": "Originalquellen und Einordnung",
          "en": "Original sources and context"
        },
        "type": "sources",
        "items": [
          {
            "ref": "JEV-01",
            "title": "Introducing System One Models & Jev",
            "publisher": "TypeSafe AI / Diogo Almeida",
            "published": {
              "de": "15. September 2026",
              "en": "September 15, 2026"
            },
            "usedFor": {
              "de": "System-One-Konzept, Gründerhintergrund, Preis- und Geschwindigkeitsangaben.",
              "en": "System One concept, founder background, pricing and latency claims."
            },
            "description": {
              "de": "Die ursprüngliche Vorstellung von Jev und der Unterschied zu Modellen, die freien Text erzeugen.",
              "en": "The original Jev announcement and how it differs from models that generate free-form text."
            },
            "note": {
              "de": "Herstellerquelle. Die genannten Vorteile hängen vom konkreten Workflow ab.",
              "en": "Vendor source. The reported benefits depend on the specific workflow."
            },
            "url": "https://typesafe.ai/blog/introducing-system-one-models-and-jev"
          },
          {
            "ref": "JEV-02",
            "title": "TypeSafe emerges from stealth with a new way of doing AI",
            "publisher": "DCVC / James Hardiman",
            "published": {
              "de": "15. September 2026",
              "en": "September 15, 2026"
            },
            "usedFor": {
              "de": "Die im Video erwähnte Seed-Finanzierung über 40 Millionen US-Dollar und der Unternehmenshintergrund.",
              "en": "The $40 million seed round mentioned in the video and company background."
            },
            "note": {
              "de": "Bericht des beteiligten Investors über diese Finanzierungsrunde.",
              "en": "A participating investor's account of that financing round."
            },
            "url": "https://www.dcvc.com/news-insights/typesafe-emerges-from-stealth-with-a-new-way-of-doing-ai/"
          },
          {
            "ref": "JEV-03",
            "title": "Fast Models, Slow Evidence: A Paired and Self-Audited Evaluation of System-1 Decision Models for LLM Agent Harnesses",
            "publisher": "Jiawei Li / arXiv",
            "published": {
              "de": "1. Oktober 2026, Version 1",
              "en": "October 1, 2026, version 1"
            },
            "usedFor": {
              "de": "Die Studienergebnisse zu Tool-Auswahl, Injection-Erkennung, Support-Routing sowie Grenzen und Kosten von Entscheidungskaskaden.",
              "en": "Study results on tool selection, injection detection, support routing, and the limitations and costs of decision cascades."
            },
            "description": {
              "de": "Vergleich von Jev und Laya an elf Entscheidungspunkten in Agenten-Systemen.",
              "en": "A comparison of Jev and Laya across eleven decision points in agent systems."
            },
            "note": {
              "de": "Preprint. Prozentwerte gelten für die jeweiligen Testaufgaben und Teilmengen, nicht für jede Anwendung.",
              "en": "Preprint. Percentages apply to the particular test tasks and subsets, not to every application."
            },
            "url": "https://arxiv.org/html/2610.02267v1"
          },
          {
            "ref": "JEV-04",
            "title": {
              "de": "sys1-eval: Code und Daten zur Studie",
              "en": "sys1-eval: study code and data"
            },
            "publisher": "David-DL-Space / GitHub",
            "usedFor": {
              "de": "Ergänzung zur Studie: Versuchsaufbau, Rohdaten und Auswertung nachvollziehen.",
              "en": "Supporting material for the study: inspect the protocol, raw data and analysis."
            },
            "url": "https://github.com/David-DL-Space/sys1-eval"
          },
          {
            "ref": "JEV-05",
            "title": "Jev 1.13 jaggedness",
            "publisher": "TypeSafe Docs",
            "usedFor": {
              "de": "Bekannte Modellgrenzen und Fälle, die du vor einer Automatisierung selbst prüfen solltest.",
              "en": "Known model limitations and cases to test before automating a workflow."
            },
            "description": {
              "de": "Die dokumentierten Schwächen von Jev 1.13 ergänzen den Abschnitt zu Grenzen und menschlicher Prüfung im Video.",
              "en": "The documented weaknesses of Jev 1.13 complement the video's discussion of limitations and human review."
            },
            "url": "https://docs.typesafe.ai/model-jaggedness/jev-1.13"
          }
        ]
      },
      {
        "group": "alternativen",
        "heading": {
          "de": "Die genannten Alternativen",
          "en": "The alternatives mentioned"
        },
        "type": "links",
        "items": [
          {
            "label": "Cloudflare: Clef und Clef-flash",
            "url": "https://blog.cloudflare.com/clef-decision-models/",
            "description": {
              "de": "Offizielle Vorstellung der offenen Decision-Modelle von Cloudflare.",
              "en": "Cloudflare's official introduction to its open decision models."
            }
          },
          {
            "label": {
              "de": "Cloudflare: Update zu Clef und Clef-flash",
              "en": "Cloudflare: Clef and Clef-flash update"
            },
            "url": "https://blog.cloudflare.com/clef-faster-cheaper-multimodal/",
            "description": {
              "de": "Ergänzung für den Vergleich: Aktualisierungen zu Geschwindigkeit, Preisen und Multimodalität.",
              "en": "Additional context for the comparison: updates to speed, pricing and multimodality."
            }
          },
          {
            "label": "Microsoft-Decision-1",
            "url": "https://commandline.microsoft.com/microsoft-decision-1-model-foundry/",
            "description": {
              "de": "Microsofts offizielle Vorstellung des im Vergleich genannten Decision-Modells.",
              "en": "Microsoft's official announcement of the decision model mentioned in the comparison."
            }
          }
        ]
      },
      {
        "group": "projekte",
        "heading": {
          "de": "Das AdBlocker-Projekt aus dem Video",
          "en": "The AdBlocker project from the video"
        },
        "type": "links",
        "items": [
          {
            "label": "TypeSafe Fun AdBlocker / realZachi",
            "url": "https://github.com/realZachi/typesafe-adblock",
            "description": {
              "de": "Das gezeigte Chrome-Experiment: Jev bewertet, ob ausgewählte Seitenelemente Werbung sind. Laut Autor ein Demo-Projekt. Es benötigt deinen eigenen TypeSafe-Key, verursacht API-Kosten und ersetzt keinen vollständigen Werbe- oder Trackingblocker.",
              "en": "The Chrome experiment shown: Jev judges whether selected page elements are ads. The author describes it as a demo project. It requires your own TypeSafe key, incurs API costs and does not replace a full ad or tracking blocker."
            }
          }
        ]
      },
      {
        "group": "projekte",
        "heading": {
          "de": "Weitere im Video erwähnte Tools",
          "en": "Other tools mentioned in the video"
        },
        "type": "links",
        "items": [
          {
            "label": {
              "de": "Claude: Preise",
              "en": "Claude: pricing"
            },
            "url": "https://claude.com/pricing",
            "description": {
              "de": "Anbieterreferenz zu Claude und den Preisen für den LLM-Vergleich. Die Kosten pro Entscheidung hängen zusätzlich von Eingabe, Ausgabe und Nutzung ab.",
              "en": "Provider reference for Claude and pricing in the LLM comparison. Per-decision cost also depends on input, output and usage."
            }
          },
          {
            "label": "n8n",
            "url": "https://n8n.io/",
            "description": {
              "de": "Das im Beispielkommentar erwähnte Werkzeug für Automatisierungs-Workflows.",
              "en": "The workflow automation tool mentioned in the example comment."
            }
          },
          {
            "label": "Make",
            "url": "https://www.make.com/",
            "description": {
              "de": "Das zweite im Beispielkommentar erwähnte Automatisierungswerkzeug.",
              "en": "The other automation tool mentioned in the example comment."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "8j_BGdhi5w0",
    "aliases": [
      "claude-vs-codex",
      "sam-gegen-dario"
    ],
    "title": {
      "de": "Claude Code vs. Codex: Welcher KI-Coding-Stack gewinnt 2026?",
      "en": "Claude Code vs. Codex: which AI coding stack wins in 2026?"
    },
    "publishedAt": "2026-10-05",
    "thumbnailUrl": "images/claude-vs-codex-thumbnail.png",
    "description": {
      "de": "Drei Coding-Aufgaben, vier Modelle: 3D-Shooter, Erde und Jetpack-Spiel. Hier findest du die Original-Prompts, zwölf Testergebnisse mit Laufzeit und API-Kostenschätzung sowie Quellen zum Vergleich von Claude Code und Codex.",
      "en": "Three coding tasks, four models: a 3D shooter, Earth and a jetpack game. Find the original prompts, twelve results with runtimes and estimated API costs, plus sources for the Claude Code–Codex comparison."
    },
    "groups": [
      {
        "id": "ergebnisse",
        "shortTitle": {
          "de": "Testergebnisse",
          "en": "Test results"
        },
        "title": {
          "de": "Qualität, Laufzeit & Kosten",
          "en": "Quality, runtime & cost"
        },
        "subtitle": {
          "de": "Zwölf Ergebnisse aus dem Video, einschließlich der ausgewiesenen Kostenspannen.",
          "en": "Twelve results from the video, including the reported cost ranges."
        },
        "icon": "fa-chart-simple",
        "open": true
      },
      {
        "id": "prompts",
        "shortTitle": {
          "de": "Original-Prompts",
          "en": "Original prompts"
        },
        "title": {
          "de": "Die drei Test-Prompts",
          "en": "The three test prompts"
        },
        "subtitle": {
          "de": "Unverändert auf Englisch – direkt kopieren und selbst ausprobieren.",
          "en": "Unchanged English originals – copy them and run your own tests."
        },
        "icon": "fa-wand-magic-sparkles",
        "open": false
      },
      {
        "id": "quellen",
        "shortTitle": {
          "de": "Quellen",
          "en": "Sources"
        },
        "title": {
          "de": "Preise, Tools & Unternehmensdebatte",
          "en": "Pricing, tools & the company debate"
        },
        "subtitle": {
          "de": "Offizielle Quellen zum Nachlesen und zur Einordnung.",
          "en": "Official sources for reference and context."
        },
        "icon": "fa-book-open",
        "open": false
      }
    ],
    "sections": [
      {
        "heading": {
          "de": "Der Vergleich auf einen Blick",
          "en": "The comparison at a glance"
        },
        "type": "text",
        "items": [
          {
            "html": {
              "de": "<p>Claude Code gegen Codex: Drei kreative Coding-Aufgaben zeigen, was Opus 5.5, Sonnet 5.5, Sol 6.1 und Astra praktisch liefern. Im Video werden die Ergebnisse auf einer Skala von 1 bis 10 bewertet und zusammen mit Laufzeit, Kosten und dem jeweiligen Ökosystem eingeordnet.</p><p>Das Fazit aus diesem Praxistest: Sol ist beim Preis-Leistungs-Verhältnis stark, die Claude-Modelle überzeugen häufig beim Ergebnis. Bei der Wahl zählen außerdem die Werkzeuge und Arbeitsabläufe, die zum eigenen Alltag passen.</p>",
              "en": "<p>Claude Code versus Codex: three creative coding tasks show what Opus 5.5, Sonnet 5.5, Sol 6.1 and Astra deliver in practice. The video rates results from 1 to 10 and compares runtime, cost and each provider’s ecosystem.</p><p>The takeaway from this practical test: Sol offers strong value, while Claude models often deliver stronger results. The tools and workflows that fit your own work also matter.</p>"
            }
          }
        ]
      },
      {
        "group": "ergebnisse",
        "heading": {
          "de": "Vier Modelle. Drei Aufgaben. Dein Vergleich.",
          "en": "Four models. Three tasks. Your comparison."
        },
        "type": "benchmark",
        "items": [
          {
            "model": "Opus 5.5",
            "task": "3D-Shooter",
            "seconds": 2279,
            "score": 9,
            "low": 8.5,
            "high": 8.5,
            "tokens": 9532691
          },
          {
            "model": "Opus 5.5",
            "task": "3D-Erde",
            "seconds": 1984,
            "score": 7,
            "low": 8.97,
            "high": 8.97,
            "tokens": 8299917
          },
          {
            "model": "Opus 5.5",
            "task": "Jetpack",
            "seconds": 2115,
            "score": 9,
            "low": 8.34,
            "high": 8.34,
            "tokens": 11260104
          },
          {
            "model": "Sonnet 5.5",
            "task": "3D-Shooter",
            "seconds": 2276,
            "score": 8,
            "low": 7.87,
            "high": 8.83,
            "tokens": 18921543
          },
          {
            "model": "Sonnet 5.5",
            "task": "3D-Erde",
            "seconds": 1974,
            "score": 7,
            "low": 6.56,
            "high": 6.56,
            "tokens": 13307307
          },
          {
            "model": "Sonnet 5.5",
            "task": "Jetpack",
            "seconds": 2277,
            "score": 8,
            "low": 6.81,
            "high": 6.81,
            "tokens": 17109591
          },
          {
            "model": "Sol 6.1",
            "task": "3D-Shooter",
            "seconds": 1463,
            "score": 6,
            "low": 0.8,
            "high": 0.87,
            "tokens": 1760328
          },
          {
            "model": "Sol 6.1",
            "task": "3D-Erde",
            "seconds": 1539,
            "score": 8,
            "low": 0.87,
            "high": 0.93,
            "tokens": 3024041
          },
          {
            "model": "Sol 6.1",
            "task": "Jetpack",
            "seconds": 1948,
            "score": 9,
            "low": 0.98,
            "high": 1.05,
            "tokens": 3088387
          },
          {
            "model": "Astra",
            "task": "3D-Shooter",
            "seconds": 1414,
            "score": 7,
            "low": 3.8,
            "high": 3.98,
            "tokens": 1568278
          },
          {
            "model": "Astra",
            "task": "3D-Erde",
            "seconds": 1037,
            "score": 6,
            "low": 3.03,
            "high": 3.16,
            "tokens": 1493757
          },
          {
            "model": "Astra",
            "task": "Jetpack",
            "seconds": 1145,
            "score": 6,
            "low": 3.55,
            "high": 3.72,
            "tokens": 1647644
          }
        ]
      },
      {
        "group": "ergebnisse",
        "heading": {
          "de": "Dateien zum Mitnehmen",
          "en": "Download the data"
        },
        "type": "links",
        "items": [
          {
            "label": {
              "de": "Alle zwölf Testergebnisse als CSV",
              "en": "All twelve results as CSV"
            },
            "url": "media/claude-vs-codex/testergebnisse.csv",
            "description": {
              "de": "Modell, Aufgabe, Laufzeit, Punkte, Kostenspanne und Tokenzahl.",
              "en": "Model, task, runtime, score, cost range and token count."
            }
          },
          {
            "label": {
              "de": "Alle drei Original-Prompts als TXT",
              "en": "All three original prompts as TXT"
            },
            "url": "media/claude-vs-codex/original-prompts.txt",
            "description": {
              "de": "Die unveränderten englischen Prompts in einer Textdatei.",
              "en": "The unchanged English prompts in one text file."
            }
          }
        ]
      },
      {
        "group": "prompts",
        "heading": {
          "de": "Hinweise zum Nachbauen",
          "en": "Reproducing the tests"
        },
        "type": "text",
        "items": [
          {
            "html": {
              "de": "<p>Die folgenden Original-Prompts stammen aus den Testprojekten. Sie bleiben bewusst auf Englisch, damit beim Kopieren keine übersetzte Variante verwendet wird. Die drei Aufgaben: ein Battle-Royale-Spiel mit Bau-Mechanik, eine interaktive Erde und ein Jetpack-Spiel mit wechselnden Themenwelten.</p><p>Für deinen eigenen Vergleich dokumentiere Modell, Einstellungen, Laufzeit und eventuelle Fortsetzungen. Gleiche Aufgaben können bei einem neuen Durchlauf andere Ergebnisse liefern.</p>",
              "en": "<p>These original prompts come from the test projects. They remain in English so that copying preserves the original wording. The tasks cover a battle-royale game with building mechanics, an interactive Earth and a jetpack game with changing visual worlds.</p><p>For your own comparison, record the model, settings, runtime and any continuations. Repeating a task can produce different results.</p>"
            }
          }
        ]
      },
      {
        "group": "prompts",
        "heading": {
          "de": "Prompts zum Kopieren",
          "en": "Copy the prompts"
        },
        "type": "prompts",
        "items": [
          {
            "title": {
              "de": "3D-Shooter mit Bau-Mechanik",
              "en": "3D shooter with building mechanics"
            },
            "content": "Build a complete, playable third-person 3D battle-royale-style shooter as ONE self-contained HTML file. Three.js via CDN is allowed; no other external assets. All models, textures and sounds must be generated procedurally in code.\n\nRequirements:\n- Bright, cartoonish low-poly look. Original characters, names and logos only (no copyrighted IP).\n- Island map with at least 4 distinct zones, a shrinking storm circle, and a sky gradient.\n- Player: WASD move, mouse look, jump, sprint, crouch, shoot, reload. Third-person camera that does not clip through walls.\n- Building mechanic: place walls, floors and ramps on a grid. They block bullets and can be destroyed.\n- At least 3 weapon types that feel different (fire rate, spread, damage), ground pickups, ammo and health/shield HUD.\n- 10+ AI opponents that loot, move, shoot and avoid the storm. Kill feed, players-alive counter, minimap, win/lose screen with restart.\n- Hit markers, muzzle flash, particles, procedural Web Audio sound effects.\n- Target 60 fps on a mid-range laptop.\nMake all decisions yourself and do not ask questions. Output only the finished index.html plus 3 lines on how to play."
          },
          {
            "title": {
              "de": "Interaktive 3D-Erde mit Wettersimulation",
              "en": "Interactive 3D Earth weather simulation"
            },
            "content": "Build an interactive 3D Earth weather simulator as ONE self-contained HTML file. Three.js via CDN is allowed; no external textures, so generate continents and oceans procedurally.\n\n- Draggable, zoomable, rotating globe with atmosphere glow, day/night terminator, starfield and an animated cloud layer.\n- Control panel with live sliders: global temperature, humidity, wind speed, wind direction, cloud cover, precipitation, CO2 level, axial tilt (season), time of day, sea level, simulation speed.\n- Visible, plausible response: clouds thicken and drift, cyclones form over warm oceans, rain or snow depends on local temperature, ice caps grow and shrink, coastlines flood with sea level, vegetation and deserts shift color.\n- Click any location for a tooltip with local temperature, wind, humidity and precipitation.\n- Presets: Ice Age, Hothouse Earth, Hurricane Season, Normal.\n- Legend, FPS counter, reset button. Keep 60 fps.\nPrefer physical plausibility over randomness. Make all decisions yourself and do not ask questions."
          },
          {
            "title": {
              "de": "Jetpack-Spiel mit sieben Themenwelten",
              "en": "Jetpack game with seven themed worlds"
            },
            "content": "Create a 2D side-scrolling browser game as ONE self-contained HTML file (canvas, no external assets, everything drawn and animated in code).\n\nConcept: a jetpack character flies through a long sequence of scene panels. Each time he crosses the portal between two panels, the ENTIRE visual theme changes: art style, palette, background layers, obstacles, character outfit, particle effects, UI font and sound vibe.\n\nRules:\n- Choose at least 7 themes yourself. They must be strongly different in art style and each must be internally consistent. Do not reuse a theme. No copyrighted characters, brands or logos.\n- One overall tone (whimsical, adventurous) must tie them together so it feels like one game, not 7 demos.\n- Hold to thrust, release to fall, plus one special move. Fuel meter, collectibles and obstacles that fit each theme.\n- Each transition must be animated (morph, wipe, shatter, etc.) and different from the others. Show the theme name briefly.\n- Parallax backgrounds, particle trails, screen shake, score/distance HUD, game over and restart.\n- Procedural Web Audio music/SFX that changes per theme.\nMake all decisions yourself and do not ask questions."
          }
        ]
      },
      {
        "group": "quellen",
        "heading": {
          "de": "Offizielle Preisübersichten",
          "en": "Official pricing"
        },
        "type": "links",
        "items": [
          {
            "label": "Claude: Pro & Max",
            "url": "https://claude.com/pricing",
            "description": {
              "de": "Abo-Stufen, enthaltene Funktionen und Nutzungshinweise.",
              "en": "Subscription tiers, included features and usage notes."
            }
          },
          {
            "label": "ChatGPT: Plus & Pro",
            "url": "https://chatgpt.com/pricing/",
            "description": {
              "de": "Aktuelle Abos und Leistungsumfang.",
              "en": "Current subscriptions and included capabilities."
            }
          },
          {
            "label": "Claude: API-Preise",
            "url": "https://platform.claude.com/docs/en/about-claude/pricing",
            "description": {
              "de": "Preise für Input, Output und Prompt-Caching.",
              "en": "Input, output and prompt-caching prices."
            }
          },
          {
            "label": "OpenAI: API-Preise",
            "url": "https://developers.openai.com/api/docs/pricing",
            "description": {
              "de": "Modellabhängige Preise, Cache-Raten und weitere Kostenfaktoren.",
              "en": "Model-specific prices, caching rates and other cost factors."
            }
          }
        ]
      },
      {
        "group": "quellen",
        "heading": {
          "de": "Die Debatte um militärische Nutzung",
          "en": "The military-use debate"
        },
        "type": "sources",
        "items": [
          {
            "ref": "Q1",
            "title": "Anthropic: Statement from Dario Amodei on our discussions with the Department of War",
            "publisher": "Anthropic",
            "published": "26.02.2026",
            "url": "https://www.anthropic.com/news/statement-department-of-war",
            "usedFor": {
              "de": "Anthropics erklärte Grenzen bei inländischer Massenüberwachung und vollautonomen Waffen.",
              "en": "Anthropic’s stated limits on domestic mass surveillance and fully autonomous weapons."
            },
            "note": {
              "de": "Primärquelle zur Position des Unternehmens, keine unabhängige Bewertung.",
              "en": "A primary source for the company’s position, not an independent assessment."
            }
          },
          {
            "ref": "Q2",
            "title": "OpenAI: Our agreement with the Department of War",
            "publisher": "OpenAI",
            "published": "28.02.2026 · Update 02.03.2026",
            "url": "https://openai.com/index/our-agreement-with-the-department-of-war/",
            "usedFor": {
              "de": "OpenAIs Darstellung des Abkommens und seiner Schutzvorgaben.",
              "en": "OpenAI’s account of the agreement and its safeguards."
            },
            "note": {
              "de": "OpenAI nennt ebenfalls Grenzen bei Massenüberwachung und autonomen Waffen. Die ethische Gesamtbewertung im Video ist Julians persönliche Einschätzung.",
              "en": "OpenAI also states limits on mass surveillance and autonomous weapons. The overall ethical judgement in the video is Julian’s personal assessment."
            }
          }
        ]
      }
    ]
  },
  {
    id: "KwY-WioBPvc",
    aliases: ["ki-video-setup"],
    title: {
      de: "ChatGPT hat dieses Video zu 100% erstellt",
      en: "ChatGPT created 100% of this video"
    },
    publishedAt: "2026-10-04",
    description: {
      de: "Eine eigene Aufnahme, den Rest übernimmt KI: Schnitt, Animationen, Motion Graphics und MP4-Export. Der kurze Showcase zeigt den Workflow mit ChatGPT, HyperFrames und ElevenLabs. Stimme ab, ob du das vollständige Setup als Tutorial sehen möchtest.",
      en: "An original recording, with AI handling the rest: editing, animations, motion graphics, and MP4 export. This short showcase presents a workflow with ChatGPT, HyperFrames, and ElevenLabs. Vote on whether you want a tutorial covering the full setup."
    },
    poll: {
      id: "KwY-WioBPvc-full-setup",
      question: {
        de: "Willst du ein Video zum vollständigen Setup?",
        en: "Would you like a video covering the full setup?"
      },
      description: {
        de: "Von der Aufnahme zum fertigen Video: mit deinem Branddesign, deinen Inhalten und deinen bevorzugten Animationen. Deine Stimme hilft mir zu entscheiden, ob ich dazu ein ausführliches Tutorial mache.",
        en: "From your recording to a finished video: with your branding, your content, and your preferred animations. Your vote helps me decide whether to make an in-depth tutorial."
      }
    },
    sections: [
      {
        heading: { de: "Was du im Video siehst", en: "What you see in the video" },
        type: "text",
        icon: "fa-film",
        items: [{ html: {
          de: `<p>Ich nehme das Ausgangsvideo selbst auf und übergebe die MP4 an den KI-Agenten. Das eingerichtete System übernimmt die weitere Bearbeitung: Schnitt, passende Animationen, ergänzende Clips und den Export des fertigen Videos.</p><p>Im Showcase siehst du unter anderem eine Erklärung zum KI-Agenten-Harness, eine animierte Auflistung und drei Motion Graphics im KIFlowstate-Stil. Als Werkzeuge nenne ich ChatGPT, HyperFrames und ElevenLabs. Das vollständige Setup ist noch kein veröffentlichtes Tutorial – mit dem Voting oben kannst du dein Interesse daran zeigen.</p>`,
          en: `<p>I record the original video myself and give the MP4 to the AI agent. The configured system handles the remaining production: editing, suitable animations, additional clips, and exporting the finished video.</p><p>The showcase includes an explanation of an AI agent harness, an animated list, and three motion graphics in the KIFlowstate style. The tools mentioned are ChatGPT, HyperFrames, and ElevenLabs. The full setup tutorial has not been published yet – use the vote above to show your interest.</p>`
        }}]
      },
      {
        heading: { de: "Tools & weiterführende Ressourcen", en: "Tools & related resources" },
        type: "links",
        items: [{
          label: { de: "HyperFrames (GitHub)", en: "HyperFrames (GitHub)" },
          url: "https://github.com/heygen-com/hyperframes",
          description: { de: "Das Framework für Animationen und MP4-Rendering aus HTML, CSS und Medien.", en: "The framework for animations and MP4 rendering from HTML, CSS, and media." }
        }, {
          label: { de: "Motion Graphics mit ChatGPT: erstes Tutorial", en: "Motion graphics with ChatGPT: introductory tutorial" },
          url: "resources.html#f2ZTBqFPG3c",
          description: { de: "Mein bisheriges Video zu Motion Graphics mit HyperFrames und KI-Agenten.", en: "My earlier video about motion graphics with HyperFrames and AI agents." }
        }, {
          label: { de: "ChatGPT 6 Astra: Projekte & Agenten-Workflow", en: "ChatGPT 6 Astra: projects & agent workflow" },
          url: "resources.html#gALQMcffwrw",
          description: { de: "Der vorherige Showcase mit weiteren Beispielen und Ressourcen.", en: "The previous showcase with more examples and resources." }
        }, {
          label: { de: "ElevenLabs", en: "ElevenLabs" },
          url: "https://elevenlabs.io/",
          description: { de: "Das im Video erwähnte Werkzeug für die Arbeit mit Audio und Sprache.", en: "The audio and voice tool mentioned in the video." }
        }]
      }
    ]
  },
  {
    id: "gALQMcffwrw",
    aliases: ["chatgpt-6-astra"],
    title: {
      de: "ChatGPT 6 Astra ist absolut verrückt",
      en: "ChatGPT 6 Astra is absolutely wild"
    },
    publishedAt: "2026-09-07",
    description: {
      de: "Ein Praxis-Showcase zu GPT-6 Astra in ChatGPT und Codex: interaktive 3D-Welten, ein per Sprache beauftragter Planetensimulator, selbstständig arbeitende Agenten und ein Video-Workflow mit externen APIs. Dazu die wichtige Gegenperspektive: Kosten, Berechtigungen und die Sicherheitsrisiken, wenn ein Agent zu viel Zugriff auf Browser, Dateien oder den ganzen Rechner bekommt.",
      en: "A hands-on showcase of GPT-6 Astra in ChatGPT and Codex: interactive 3D worlds, a voice-requested planet simulator, increasingly autonomous agents, and a video workflow using external APIs. It also covers the essential counterpoint: cost, permissions, and the safety risks of giving an agent broad access to your browser, files, or entire computer."
    },
    sections: [
      {
        heading: { de: "Was du im Video siehst", en: "What you see in the video" },
        type: "text",
        icon: "fa-wand-magic-sparkles",
        items: [
          {
            html: {
              de: `<p>Der Showcase startet mit interaktiven 3D-Projekten und führt dann durch einen vollständigen Agenten-Workflow: In ChatGPT/Codex wird Astra per Sprache beauftragt, ein drehbares Sonnensystem mit einzeln auswählbaren Planeten und einem KIFlowstate-Planeten zu bauen. Das Ergebnis läuft anschließend direkt im Browser.</p>
<p>Außerdem zeigt das Video einen Video-Agenten, der ElevenLabs für Sprache und perspektivisch HeyGen für einen Avatar anbinden kann. Solche Automationen verbrauchen Tokens und können teuer werden. Gib Agenten deshalb nur die Berechtigungen, die sie für die konkrete Aufgabe wirklich brauchen, und prüfe Aktionen mit Browser-, Datei- oder Kontozugriff.</p>`,
              en: `<p>The showcase begins with interactive 3D projects and then walks through a complete agent workflow: Astra is asked by voice in ChatGPT/Codex to build a rotatable solar system with individually selectable planets and a custom KIFlowstate planet. The result then runs directly in the browser.</p>
<p>The video also shows a video agent that can connect ElevenLabs for speech and potentially HeyGen for an avatar. These automations consume tokens and can become expensive. Give agents only the permissions they need for the specific task, and review actions involving browser, file, or account access.</p>`
            }
          }
        ]
      },
      {
        heading: { de: "ChatGPT & GPT-6 Astra", en: "ChatGPT & GPT-6 Astra" },
        type: "links",
        icon: "fa-rocket",
        items: [
          {
            label: { de: "ChatGPT herunterladen", en: "Download ChatGPT" },
            url: "https://chatgpt.com/download/",
            description: {
              de: "Offizielle Download-Seite für die ChatGPT-Desktop- und Mobile-Apps.",
              en: "Official download page for the ChatGPT desktop and mobile apps."
            }
          },
          {
            label: { de: "GPT-6-Astra-Modellübersicht", en: "GPT-6 Astra model overview" },
            url: "https://developers.openai.com/api/docs/models/gpt-6-astra",
            description: {
              de: "Offizielle OpenAI-Dokumentation zu Fähigkeiten, Kontextfenster und API-Details.",
              en: "Official OpenAI documentation covering capabilities, context window, and API details."
            }
          },
          {
            label: { de: "GPT-6 Astra richtig einsetzen", en: "Using GPT-6 Astra" },
            url: "https://developers.openai.com/api/docs/guides/latest-model",
            description: {
              de: "Prompting-Empfehlungen, neue Funktionen und Hinweise für längere Agenten-Workflows.",
              en: "Prompting recommendations, new capabilities, and guidance for longer agent workflows."
            }
          },
          {
            label: { de: "Computersteuerung mit ChatGPT", en: "Use your computer with ChatGPT" },
            url: "https://learn.chatgpt.com/de-DE/use-cases/use-your-computer-with-codex",
            description: {
              de: "Offizieller Einstieg in Computer Use mit Hinweisen zu Freigaben und kontrollierten Aufgaben.",
              en: "Official introduction to computer use, including permissions and bounded tasks."
            }
          }
        ]
      },
      {
        heading: { de: "Die Warnung hinter ‚An Alien Mind‘", en: "The warning behind ‘An Alien Mind’" },
        type: "text",
        icon: "fa-shield-halved",
        items: [
          {
            html: {
              de: `<p><strong>Einordnung:</strong> „Alien“ meint hier keine außerirdische Technologie. OpenAI-Chefwissenschaftler Jakub Pachocki beschreibt eine maschinelle Intelligenz, deren Entstehung und Verhalten wir nicht vollständig verstehen. Er warnt, dass kein Labor Alignment und Monitoring bereits gut genug gelöst habe, um auf Dauer mit maximalem Tempo weiterzuskalieren, und fordert gemeinsame Sicherheitsstandards sowie internationale Koordination.</p>`,
              en: `<p><strong>Context:</strong> “Alien” does not mean extraterrestrial technology here. OpenAI Chief Scientist Jakub Pachocki uses it to describe machine intelligence whose development and behavior we do not fully understand. He warns that no lab has solved alignment and monitoring well enough to keep scaling at maximum speed indefinitely, and calls for shared safety standards and international coordination.</p>`
            }
          }
        ]
      },
      {
        heading: { de: "Originalquellen zur Sicherheitsdebatte", en: "Primary sources on the safety debate" },
        type: "sources",
        icon: "fa-book-open",
        items: [
          {
            ref: "S1",
            title: "An Alien Mind",
            publisher: "OpenAI · Jakub Pachocki",
            published: { de: "6. September 2026", en: "September 6, 2026" },
            usedFor: {
              de: "Warnung vor unzureichendem Alignment, schwächer werdendem Monitoring und ungebremstem Wettrennen",
              en: "Warning about unresolved alignment, weakening monitoring, and an unchecked race"
            },
            description: {
              de: "Der Originalartikel des OpenAI-Chefwissenschaftlers über immer leistungsfähigere Systeme, rekursive Selbstverbesserung und die Notwendigkeit gemeinsamer Sicherheitsgrenzen.",
              en: "The OpenAI Chief Scientist's original essay on increasingly capable systems, recursive self-improvement, and the need for shared safety thresholds."
            },
            access: { de: "Frei auf der OpenAI-Website lesbar.", en: "Free to read on OpenAI's website." },
            url: "https://openai.com/index/an-alien-mind/"
          },
          {
            ref: "S2",
            title: { de: "Jakub Pachockis Originalpost auf X", en: "Jakub Pachocki's original post on X" },
            publisher: "Jakub Pachocki (@merettm)",
            published: { de: "6. September 2026", en: "September 6, 2026" },
            usedFor: {
              de: "Direkte Ankündigung des Artikels und seine Sorge um die nächsten Jahre",
              en: "Direct announcement of the essay and his concern about the next few years"
            },
            description: {
              de: "Pachocki schreibt, es gehe um den Zustand der KI und die Entscheidungen, die nötig seien, damit die Zukunft in menschlicher Hand bleibt.",
              en: "Pachocki says the essay is about the state of AI and the choices needed to keep the future in humanity's hands."
            },
            access: { de: "Direkter X-Link.", en: "Direct X link." },
            url: "https://x.com/merettm/status/2096630018495377464"
          },
          {
            ref: "S3",
            title: { de: "Sam Altman: „An important post from Jakub“", en: "Sam Altman: “An important post from Jakub”" },
            publisher: "Sam Altman (@sama)",
            published: { de: "6. September 2026", en: "September 6, 2026" },
            usedFor: {
              de: "Bestätigung, dass Sam Altman den Warnartikel öffentlich hervorgehoben hat",
              en: "Confirmation that Sam Altman publicly highlighted the warning essay"
            },
            description: {
              de: "Sam Altman teilte Pachockis Beitrag und bezeichnete ihn als wichtigen Post.",
              en: "Sam Altman shared Pachocki's post and called it important."
            },
            access: { de: "Direkter X-Link.", en: "Direct X link." },
            url: "https://x.com/sama/status/2096647371983880383"
          }
        ]
      },
      {
        heading: { de: "Im Video erwähnte Schnittstellen", en: "APIs mentioned in the video" },
        type: "links",
        icon: "fa-plug",
        items: [
          {
            label: "ElevenLabs API",
            url: "https://elevenlabs.io/docs/api-reference/introduction",
            description: {
              de: "Dokumentation für Sprachgenerierung und Voice-Workflows wie beim gezeigten Video-Agenten.",
              en: "Documentation for speech generation and voice workflows like the video agent shown."
            }
          },
          {
            label: "HeyGen API",
            url: "https://developers.heygen.com/",
            description: {
              de: "Entwickler-Dokumentation für Avatar- und Videogenerierung.",
              en: "Developer documentation for avatar and video generation."
            }
          }
        ]
      }
    ]
  },
  {
    id: "rcug4k3Nd5U",
    aliases: ["ki-agenten-kostenlos"],
    title: {
      de: "Zahle nie wieder für KI Agenten",
      en: "Never pay for AI agents again"
    },
    publishedAt: "2026-09-06",
    description: {
      de: "Drei Wege zu einem KI-Agenten, ohne monatliches Abo: Hermes lokal auf deiner eigenen Hardware mit Ollama, Claude Code über den Free-Claude-Code-Proxy, und OpenCode als offener Agent für Terminal und Desktop. Such dir unten einen Weg aus, die komplette Anleitung klappt darunter auf.",
      en: "Three ways to run an AI agent without a monthly subscription: Hermes locally on your own hardware with Ollama, Claude Code through the Free Claude Code proxy, and OpenCode as an open agent for terminal and desktop. Pick a route below and the full walkthrough unfolds underneath."
    },
    thumbnailUrl: "images/vid19-agenten-kostenlos.png",
    groups: [
      {
        id: "lokal",
        shortTitle: { de: "Hermes lokal", en: "Local Hermes" },
        icon: "fa-house-laptop",
        title: { de: "Hermes lokal mit Ollama", en: "Hermes locally with Ollama" },
        subtitle: {
          de: "Für eigene Hardware: Das Modell rechnet lokal, ohne API-Gebühren. Eine passende GPU macht die Antworten schneller.",
          en: "For your own hardware: the model runs locally without API fees. A suitable GPU makes responses faster."
        },
        tags: [
          { de: "Lokales Modell", en: "Local model" },
          { de: "GPU empfohlen", en: "GPU recommended" },
          { de: "Hardware-Tabelle", en: "Hardware table" }
        ]
      },
      {
        id: "free-claude-code",
        shortTitle: { de: "Claude Code + Proxy", en: "Claude Code + proxy" },
        icon: "fa-key",
        title: { de: "Claude Code mit kostenlosem Modell", en: "Claude Code with a free model" },
        subtitle: {
          de: "Du behältst Claude Code als Oberfläche, ein lokaler Proxy schickt die Anfragen an ein kostenloses Modell. Kein Abo, nur ein Gratis-API-Key.",
          en: "You keep Claude Code as the interface while a local proxy sends the requests to a free model. No subscription, just a free API key."
        },
        tags: [
          { de: "Kein Abo", en: "No subscription" },
          { de: "Setup-Prompt", en: "Setup prompt" },
          { de: "Gratis-Kontingente", en: "Free tiers" }
        ]
      },
      {
        id: "opencode",
        shortTitle: "OpenCode",
        icon: "fa-cube",
        title: { de: "OpenCode als offener Agent", en: "OpenCode as an open agent" },
        subtitle: {
          de: "Quelloffener Coding-Agent für Terminal, Desktop und IDE. Du entscheidest selbst, welches Modell dahinter hängt.",
          en: "Open source coding agent for terminal, desktop, and IDE. You decide which model sits behind it."
        },
        tags: [
          { de: "Desktop-App", en: "Desktop app" },
          { de: "Anbieter frei wählbar", en: "Any provider" },
          { de: "Plan-Modus", en: "Plan mode" }
        ]
      }
    ],
    sections: [
      {
        heading: { de: "Drei Wege, du entscheidest", en: "Three routes, your choice" },
        type: "text",
        icon: "fa-route",
        items: [
          {
            html: {
              de: `<p>Klapp den Weg auf, der zu dir passt. Alle drei lassen sich ohne Abo nutzen: lokal mit Hardware- und Stromkosten, in der Cloud innerhalb der Gratis-Kontingente. Wähle auch für Fallbacks ausdrücklich kostenlose Modelle.</p>`,
              en: `<p>Open the route that fits you. All three can work without a subscription: locally with hardware and electricity costs, or in the cloud within free-tier limits. Explicitly choose free models for fallbacks too.</p>`
            }
          }
        ]
      },

      {
        group: "lokal",
        heading: { de: "So läuft der lokale Weg", en: "How the local route works" },
        type: "text",
        icon: "fa-house-laptop",
        items: [
          {
            html: {
              de: `<p>Ollama ist die Laufzeitumgebung für Open-Source-Modelle auf deinem eigenen Rechner. Hermes Agent von Nous Research setzt darauf auf: ein Agent mit eigenem Gedächtnis über Sessions hinweg, der sich selbst neue Skills schreibt. Ollama verbindet beide automatisch über einen OpenAI-kompatiblen Endpoint unter <code>http://127.0.0.1:11434/v1</code>.</p>
<p>Wähle für diesen Weg ein lokales Modell ohne Cloud-Endung. Die Modellanfragen bleiben auf dem Rechner; Websuche, Messenger und andere externe Tools können Daten übertragen.</p>
<ol>
  <li><strong>Ollama installieren.</strong> Über <a href="https://ollama.com/download" target="_blank" rel="noopener">ollama.com/download</a> oder direkt im Terminal.</li>
  <li><strong>Modell laden.</strong> Nimm ein Modell, das in deinen Grafikspeicher passt. Welches das ist, steht in der Tabelle weiter unten.</li>
  <li><strong>Hermes starten.</strong> Ein einziger Befehl, <code>ollama launch hermes</code>. Ollama installiert Hermes bei Bedarf, lässt dich das Modell auswählen und richtet die Verbindung selbst ein.</li>
</ol>`,
              en: `<p>Ollama is the runtime for open-source models on your own machine. Hermes Agent by Nous Research sits on top of it: an agent with memory across sessions that writes its own new skills. Ollama connects the two automatically through an OpenAI-compatible endpoint at <code>http://127.0.0.1:11434/v1</code>.</p>
<p>Choose a local model without a cloud suffix for this route. Model requests stay on your machine; web search, messaging, and other external tools can transmit data.</p>
<ol>
  <li><strong>Install Ollama.</strong> Via <a href="https://ollama.com/download" target="_blank" rel="noopener">ollama.com/download</a> or straight from the terminal.</li>
  <li><strong>Pull a model.</strong> Pick one that fits your video memory. The table below tells you which.</li>
  <li><strong>Launch Hermes.</strong> One command, <code>ollama launch hermes</code>. Ollama installs Hermes if needed, lets you pick the model, and wires up the connection itself.</li>
</ol>`
            }
          }
        ]
      },

      {
        group: "lokal",
        heading: { de: "Schritt 1 und 2: Ollama installieren, Modell laden", en: "Step 1 and 2: install Ollama, pull a model" },
        type: "prompts",
        icon: "fa-terminal",
        items: [
          {
            title: {
              de: "Option A: Download im Browser",
              en: "Option A: browser download"
            },
            content: `https://ollama.com/download`
          },
          {
            title: {
              de: "Option B: Installation im Terminal",
              en: "Option B: terminal install"
            },
            content: `# Linux / WSL
curl -fsSL https://ollama.com/install.sh | sh

# macOS: https://ollama.com/download/mac
# Windows: https://ollama.com/download/windows`
          },
          {
            title: {
              de: "Modell laden und testen",
              en: "Pull a model and test it"
            },
            content: `# Interaktives Menue oeffnen
ollama

# Oder direkt ein Modell starten (Beispiel: 4B, passt auf 8 GB VRAM)
ollama run qwen3.5:4b

# Chat wieder verlassen
/bye`
          }
        ]
      },

      {
        group: "lokal",
        heading: { de: "Schritt 3: Hermes starten", en: "Step 3: launch Hermes" },
        type: "prompts",
        icon: "fa-robot",
        items: [
          {
            title: {
              de: "Der einzige Befehl, den du brauchst",
              en: "The only command you need"
            },
            content: `ollama launch hermes`
          },
          {
            title: {
              de: "Was Ollama dabei automatisch macht",
              en: "What Ollama does automatically"
            },
            content: `1. Installiert Hermes, falls es noch nicht da ist
2. Laesst dich ein Modell auswaehlen (lokal oder Cloud)
3. Traegt Ollama als Provider ein: http://127.0.0.1:11434/v1
4. Verbindet optional Telegram, Discord, Slack, WhatsApp, Signal oder E-Mail`
          }
        ]
      },

      {
        group: "lokal",
        heading: { de: "Welches Modell passt auf deine Hardware?", en: "Which model fits your hardware?" },
        type: "text",
        icon: "fa-microchip",
        items: [
          {
            html: {
              de: `<p>Die Tabelle ist eine <strong>Orientierung anhand der Modelldateien, keine Garantie für den Speicherbedarf.</strong> Kontext, Bilder und parallele Anfragen brauchen zusätzlichen Speicher, bei langen Agenten-Sessions auch deutlich mehr als 1 bis 2 GB. Passt nicht alles in den Grafikspeicher, kann Ollama auf Arbeitsspeicher und CPU ausweichen, das macht Antworten langsamer. Kleine Chatmodelle eignen sich zum Einstieg, beherrschen aber nicht automatisch zuverlässige Tool-Aufrufe für Hermes.</p>
<div class="table-scroll">
<table class="routing-table hw-table">
  <thead>
    <tr>
      <th>Grafikspeicher</th>
      <th>Typische GPUs</th>
      <th>Modell-Dateigrößen zur Orientierung</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">4 GB</th>
      <td>GTX 1650, RTX 3050 Laptop</td>
      <td><span class="hw-model"><em>gemma3:1b</em> 815 MB</span> <span class="hw-model"><em>qwen3.5:2b</em> 2,7 GB</span></td>
    </tr>
    <tr>
      <th scope="row">8 GB</th>
      <td>RTX 4060, RTX 5060</td>
      <td><span class="hw-model"><em>gemma3:4b</em> 3,3 GB</span> <span class="hw-model"><em>qwen3.5:4b</em> 3,4 GB</span></td>
    </tr>
    <tr>
      <th scope="row">12 GB</th>
      <td>RTX 3060 12 GB, RTX 4070, RTX 5070</td>
      <td><span class="hw-model"><em>qwen3.5:9b</em> 6,6 GB</span> <span class="hw-model"><em>gemma4:12b</em> 7,6 GB</span> <span class="hw-model"><em>gemma3:12b</em> 8,1 GB</span></td>
    </tr>
    <tr>
      <th scope="row">16 GB</th>
      <td>RTX 4060 Ti 16 GB, RTX 4080, RTX 5060 Ti 16 GB, RTX 5080</td>
      <td><span class="hw-model"><em>gpt-oss:20b</em> 14 GB</span></td>
    </tr>
    <tr>
      <th scope="row">24 GB</th>
      <td>RTX 3090, RTX 4090</td>
      <td><span class="hw-model"><em>qwen3.5:27b</em> 17 GB</span> <span class="hw-model"><em>gemma3:27b</em> 17 GB</span> <span class="hw-model"><em>qwen3.8:27b</em> 18 GB</span> <span class="hw-model"><em>gemma4:26b</em> 19 GB</span></td>
    </tr>
    <tr>
      <th scope="row">32 GB</th>
      <td>RTX 5090</td>
      <td><span class="hw-model"><em>qwen3.5:35b</em> 24 GB</span></td>
    </tr>
    <tr>
      <th scope="row">96 GB und mehr</th>
      <td>RTX PRO 6000 Blackwell, mehrere GPUs, Mac Studio</td>
      <td><span class="hw-model"><em>gpt-oss:120b</em> 65 GB</span> <span class="hw-model"><em>qwen3.5:122b</em> 81 GB</span></td>
    </tr>
  </tbody>
</table>
</div>
<p><strong>Apple Silicon.</strong> M-Chips haben keinen getrennten Grafikspeicher, CPU und GPU teilen sich denselben Arbeitsspeicher. Wie viel davon für das Modell verfügbar ist, hängt von macOS, laufenden Apps und dem Kontext ab. Plane ausreichend Reserve ein, statt den gesamten Arbeitsspeicher mit Modellgewichten zu füllen. Metal-Beschleunigung ist auf jedem Apple-Silicon-Mac ohne Konfiguration aktiv.</p>
<p><strong>Voraussetzungen bei Nvidia und AMD.</strong> Ollama unterstützt Nvidia-Karten ab Compute Capability 5.0 und Treiber 550 oder neuer. Bei AMD läuft es über ROCm, unter Windows brauchst du einen ROCm-v7-fähigen Treiber. Die vollständigen Listen mit allen unterstützten Karten stehen in der <a href="https://docs.ollama.com/gpu" target="_blank" rel="noopener">Hardware-Übersicht von Ollama</a>.</p>
<p><strong>Ohne GPU?</strong> Geht auch. Ollama läuft dann auf der CPU, du solltest aber bei sehr kleinen Modellen bleiben und mit deutlich langsameren Antworten rechnen.</p>
<p class="table-note">Alle Größenangaben stammen direkt aus der Ollama-Modellbibliothek, geprüft am 6. September 2026. <a href="https://docs.ollama.com/context-length" target="_blank" rel="noopener noreferrer">Mehr zum Kontext und Speicherbedarf</a>.</p>`,
              en: `<p>This table is <strong>a guide based on model file sizes, not a guarantee of memory requirements.</strong> Context, images, and parallel requests need extra memory, potentially much more than 1 to 2 GB for long agent sessions. Ollama can offload to system RAM and the CPU when video memory runs out, which slows responses. Small chat models are useful for getting started but do not necessarily support reliable tool calls for Hermes.</p>
<div class="table-scroll">
<table class="routing-table hw-table">
  <thead>
    <tr>
      <th>Video memory</th>
      <th>Typical GPUs</th>
      <th>Model file sizes for reference</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">4 GB</th>
      <td>GTX 1650, RTX 3050 laptop</td>
      <td><span class="hw-model"><em>gemma3:1b</em> 815 MB</span> <span class="hw-model"><em>qwen3.5:2b</em> 2.7 GB</span></td>
    </tr>
    <tr>
      <th scope="row">8 GB</th>
      <td>RTX 4060, RTX 5060</td>
      <td><span class="hw-model"><em>gemma3:4b</em> 3.3 GB</span> <span class="hw-model"><em>qwen3.5:4b</em> 3.4 GB</span></td>
    </tr>
    <tr>
      <th scope="row">12 GB</th>
      <td>RTX 3060 12 GB, RTX 4070, RTX 5070</td>
      <td><span class="hw-model"><em>qwen3.5:9b</em> 6.6 GB</span> <span class="hw-model"><em>gemma4:12b</em> 7.6 GB</span> <span class="hw-model"><em>gemma3:12b</em> 8.1 GB</span></td>
    </tr>
    <tr>
      <th scope="row">16 GB</th>
      <td>RTX 4060 Ti 16 GB, RTX 4080, RTX 5060 Ti 16 GB, RTX 5080</td>
      <td><span class="hw-model"><em>gpt-oss:20b</em> 14 GB</span></td>
    </tr>
    <tr>
      <th scope="row">24 GB</th>
      <td>RTX 3090, RTX 4090</td>
      <td><span class="hw-model"><em>qwen3.5:27b</em> 17 GB</span> <span class="hw-model"><em>gemma3:27b</em> 17 GB</span> <span class="hw-model"><em>qwen3.8:27b</em> 18 GB</span> <span class="hw-model"><em>gemma4:26b</em> 19 GB</span></td>
    </tr>
    <tr>
      <th scope="row">32 GB</th>
      <td>RTX 5090</td>
      <td><span class="hw-model"><em>qwen3.5:35b</em> 24 GB</span></td>
    </tr>
    <tr>
      <th scope="row">96 GB and up</th>
      <td>RTX PRO 6000 Blackwell, multi-GPU, Mac Studio</td>
      <td><span class="hw-model"><em>gpt-oss:120b</em> 65 GB</span> <span class="hw-model"><em>qwen3.5:122b</em> 81 GB</span></td>
    </tr>
  </tbody>
</table>
</div>
<p><strong>Apple Silicon.</strong> M-series chips have no separate video memory, CPU and GPU share the same RAM. Memory available to the model depends on macOS, running apps, and context. Leave enough headroom instead of filling all system memory with model weights. Metal acceleration is active on every Apple Silicon Mac with no configuration.</p>
<p><strong>Nvidia and AMD requirements.</strong> Ollama supports Nvidia cards from compute capability 5.0 and driver 550 or newer. AMD runs through ROCm, and on Windows you need a ROCm v7 capable driver. The full lists of supported cards are in <a href="https://docs.ollama.com/gpu" target="_blank" rel="noopener">Ollama's hardware overview</a>.</p>
<p><strong>No GPU?</strong> Still works. Ollama falls back to the CPU, but stay with very small models and expect much slower answers.</p>
<p class="table-note">All sizes come straight from the Ollama model library, checked on September 6, 2026. <a href="https://docs.ollama.com/context-length" target="_blank" rel="noopener noreferrer">More on context and memory requirements</a>.</p>`
            }
          }
        ]
      },

      {
        group: "free-claude-code",
        heading: { de: "So läuft der Proxy-Weg", en: "How the proxy route works" },
        type: "text",
        icon: "fa-key",
        items: [
          {
            html: {
              de: `<p>Free Claude Code, kurz FCC, ist ein lokaler Proxy. Claude Code bleibt genau die Oberfläche, die du kennst, aber die Anfragen laufen nicht mehr zu Anthropic, sondern an einen Anbieter mit kostenlosem Kontingent, zum Beispiel NVIDIA NIM, OpenRouter oder Groq. Der Proxy hört auf Port <code>8082</code> und bringt eine eigene Admin-Oberfläche mit, in der du Key, Modell und Fallback-Modelle einträgst.</p>
<ol>
  <li><strong>Installieren.</strong> Ein Installer für macOS, Linux und Windows. Wenn er fragt, welchen Agenten du willst, wähle Claude Code.</li>
  <li><strong>Proxy starten.</strong> Mit <code>fcc-server</code>, danach öffnet sich die Admin-Oberfläche von selbst.</li>
  <li><strong>Key eintragen.</strong> Einen kostenlosen Key holen, zum Beispiel bei <a href="https://build.nvidia.com/settings/api-keys" target="_blank" rel="noopener">build.nvidia.com</a>, in der Admin-Oberfläche einfügen, Modell auswählen, ein Fallback-Modell ergänzen, Apply drücken.</li>
  <li><strong>Session starten.</strong> Mit <code>fcc-claude</code> statt <code>claude</code>.</li>
</ol>
<p><strong>Dein An- und Aus-Schalter:</strong> <code>fcc-claude</code> läuft über den Proxy, das normale <code>claude</code> läuft weiter direkt zu Anthropic. Beides funktioniert gleichzeitig in zwei Terminals. Trag <code>ANTHROPIC_BASE_URL</code> deshalb niemals in deine globalen Einstellungen ein.</p>
<p><strong>Und einmal nachprüfen:</strong> frag die Session etwas Belangloses und schau danach ins Anfrage-Log des Proxys, welcher Anbieter und welches Modell wirklich geantwortet haben. Modelle innerhalb der Claude-Code-Umgebung behaupten gern, sie seien Claude. Das ist Kostüm, nicht Beleg.</p>`,
              en: `<p>Free Claude Code, FCC for short, is a local proxy. Claude Code stays exactly the interface you know, but the requests no longer go to Anthropic. They go to a provider with a free tier instead, for example NVIDIA NIM, OpenRouter, or Groq. The proxy listens on port <code>8082</code> and ships its own admin UI where you enter the key, the model, and fallback models.</p>
<ol>
  <li><strong>Install.</strong> One installer for macOS, Linux, and Windows. When it asks which agent you want, pick Claude Code.</li>
  <li><strong>Start the proxy.</strong> With <code>fcc-server</code>, after which the admin UI opens by itself.</li>
  <li><strong>Add the key.</strong> Grab a free key, for example at <a href="https://build.nvidia.com/settings/api-keys" target="_blank" rel="noopener">build.nvidia.com</a>, paste it into the admin UI, pick a model, add one free fallback model, hit Apply.</li>
  <li><strong>Start a session.</strong> With <code>fcc-claude</code> instead of <code>claude</code>.</li>
</ol>
<p><strong>Your on/off switch:</strong> <code>fcc-claude</code> goes through the proxy, plain <code>claude</code> still goes straight to Anthropic. Both work at the same time in two terminals. So never put <code>ANTHROPIC_BASE_URL</code> into your global settings.</p>
<p><strong>And verify once:</strong> ask the session something trivial, then read the proxy request log to see which provider and model actually answered. Models inside the Claude Code harness like to claim they are Claude. That is costume, not proof.</p>`
            }
          }
        ]
      },

      {
        group: "free-claude-code",
        heading: { de: "Free Claude Code installieren", en: "Install Free Claude Code" },
        type: "prompts",
        icon: "fa-terminal",
        items: [
          {
            title: {
              de: "macOS / Linux",
              en: "macOS / Linux"
            },
            content: `curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh`
          },
          {
            title: {
              de: "Windows PowerShell",
              en: "Windows PowerShell"
            },
            content: `& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.ps1")))`
          },
          {
            title: {
              de: "Danach: starten und routen",
              en: "Then: start and route"
            },
            content: `# Proxy starten, Terminal offen lassen. Die Admin-Oberflaeche oeffnet sich selbst.
fcc-server

# In einem zweiten Terminal: geroutete Claude-Code-Session
fcc-claude

# Entspricht manuell:
# ANTHROPIC_BASE_URL=http://localhost:8082 ANTHROPIC_AUTH_TOKEN=freecc claude

# Normale Session, direkt zu Anthropic, laeuft parallel weiter:
claude`
          }
        ]
      },

      {
        group: "free-claude-code",
        heading: { de: "Setup-Prompt: FCC von Anfang bis Ende einrichten", en: "Setup prompt: set up FCC end to end" },
        type: "prompts",
        items: [
          {
            title: {
              de: "In eine bestehende Claude-Code-Session einfügen",
              en: "Paste into an existing Claude Code session"
            },
            content: {
              de: `Richte free-claude-code fuer mich ein, von Anfang bis Ende:

1. Pruefe mein Betriebssystem. Der folgende Befehl gilt fuer macOS/Linux;
   unter Windows nutze den PowerShell-Installer aus der offiziellen README.
   Zeig mir den passenden Befehl und fuehr ihn nach meiner Bestaetigung aus.
   Waehle Claude Code, wenn er danach fragt:
   curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh

2. Starte den Proxy mit fcc-server und oeffne die Admin-Oberflaeche,
   die er ausliefert (Port 8082).

3. Halt an und sag mir, dass ich einen kostenlosen Provider-Key in die
   Admin-Oberflaeche einfuegen soll, zum Beispiel von
   build.nvidia.com/settings/api-keys. Ich waehle ein Modell, ergaenze ein
   kostenloses Fallback-Modell und druecke Apply. Warte, bis ich fertig sage.

4. Starte eine geroutete Session mit fcc-claude (entspricht:
   ANTHROPIC_BASE_URL=http://localhost:8082 ANTHROPIC_AUTH_TOKEN=freecc claude).

5. Pruef das Ergebnis mit einem Beleg, niemals mit dem Wort des Modells:
   stell der gerouteten Session eine belanglose Frage, lies danach das
   Anfrage-Log des Proxys und sag mir, welcher Provider und welches Modell
   sie TATSAECHLICH beantwortet haben. Modelle innerhalb der
   Claude-Code-Umgebung behaupten, sie seien Claude. Das ist Kostuem,
   ignorier es.

6. Sag mir meinen An- und Aus-Schalter: fcc-claude = ueber deinen gewaehlten Provider geroutet,
   normales claude = echtes Anthropic. Beides laeuft gleichzeitig in
   verschiedenen Terminals. Trag ANTHROPIC_BASE_URL niemals in die
   globalen Einstellungen ein.`,
              en: `Set up free-claude-code for me, end to end:

1. Check my operating system. The command below is for macOS/Linux; on
   Windows use the PowerShell installer from the official README. Show me
   the matching command and run it after I confirm. Pick Claude Code:
   curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh

2. Start the proxy with fcc-server and open the Admin UI it serves
   (port 8082).

3. Pause and tell me to paste a free provider key into the Admin UI,
   e.g. from build.nvidia.com/settings/api-keys, pick a model, add one
   free fallback model, hit Apply. Wait for me to say done.

4. Launch a routed session with fcc-claude (equivalent to:
   ANTHROPIC_BASE_URL=http://localhost:8082 ANTHROPIC_AUTH_TOKEN=freecc claude).

5. Verify with a receipt, never the model's word: ask the routed session a
   trivial question, then read the proxy's request log and report which
   provider and model ACTUALLY served it. Models inside Claude's harness
   will claim to be Claude, that is cosplay, ignore it.

6. Tell me my on/off switch: fcc-claude = routed through your chosen provider, plain claude = real
   Anthropic. Both work at the same time in different terminals. Never put
   ANTHROPIC_BASE_URL in global settings.`
            }
          }
        ]
      },

      {
        group: "opencode",
        heading: { de: "Was OpenCode kann", en: "What OpenCode does" },
        type: "text",
        icon: "fa-cube",
        items: [
          {
            html: {
              de: `<p>OpenCode ist ein quelloffener KI-Coding-Agent, den es in drei Varianten gibt: als Terminal-Oberfläche, als Desktop-App und als Erweiterung für VS Code, Cursor, Zed, Windsurf und VSCodium. Dazu kommen Anbindungen an GitHub und GitLab.</p>
<p>Was ihn hier interessant macht: OpenCode ist an keinen Anbieter gebunden. Du hinterlegst den API-Key des Modells, das du nutzen willst, und arbeitest damit weiter. OpenCode Zen bietet eine vom Team getestete Auswahl mit kostenlosen und kostenpflichtigen Modellen. Wähle für diesen Weg ausdrücklich ein als kostenlos markiertes Modell und prüfe dessen Limits.</p>
<p>Im Alltag am nützlichsten ist der Plan-Modus: mit der Tab-Taste schaltest du den Agenten so um, dass er zunächst plant; Dateiänderungen und Shell-Befehle benötigen in diesem Modus standardmäßig deine Freigabe. Du gibst Feedback, verfeinerst den Plan und lässt ihn erst danach schreiben. Bilder kannst du per Drag-and-drop direkt in den Prompt ziehen, zum Beispiel als Design-Vorlage. Die Desktop-App legt zusätzlich mehrere Sessions in Tabs nebeneinander, damit parallele Aufgaben nicht durcheinanderlaufen.</p>
<p><strong>Download:</strong> <a href="https://opencode.ai/download" target="_blank" rel="noopener">opencode.ai/download</a> mit Paketen für macOS mit Apple Silicon und Intel, Windows und Linux als .deb oder .rpm.</p>`,
              en: `<p>OpenCode is an open source AI coding agent available in three shapes: a terminal interface, a desktop app, and an extension for VS Code, Cursor, Zed, Windsurf, and VSCodium. There are also integrations for GitHub and GitLab.</p>
<p>What makes it interesting here: OpenCode is not tied to a single vendor. You add the API key of whichever model you want and keep working. OpenCode Zen offers a curated selection of free and paid models. For this route, explicitly select a model marked as free and check its limits.</p>
<p>The most useful thing day to day is plan mode: the Tab key switches the agent into a planning mode where file edits and shell commands require your approval by default. You give feedback, refine the plan, and only then let it write. Images can be dragged straight into the prompt, for example as a design reference. The desktop app additionally keeps several sessions side by side in tabs so parallel tasks stay separate.</p>
<p><strong>Download:</strong> <a href="https://opencode.ai/download" target="_blank" rel="noopener">opencode.ai/download</a> with packages for macOS on Apple Silicon and Intel, Windows, and Linux as .deb or .rpm.</p>`
            }
          }
        ]
      },

      {
        group: "opencode",
        heading: { de: "OpenCode installieren", en: "Install OpenCode" },
        type: "prompts",
        icon: "fa-terminal",
        items: [
          {
            title: {
              de: "Desktop-App im Browser laden",
              en: "Get the desktop app in the browser"
            },
            content: `https://opencode.ai/download`
          },
          {
            title: {
              de: "Terminal-Version",
              en: "Terminal version"
            },
            content: `# macOS / Linux
curl -fsSL https://opencode.ai/install | bash

# Mit npm, plattformunabhaengig
npm install -g opencode-ai

# Windows: Chocolatey oder Scoop
choco install opencode
scoop install opencode

# Desktop-App per Homebrew
brew install --cask opencode-desktop`
          },
          {
            title: {
              de: "Erste Schritte im Terminal",
              en: "First steps in the terminal"
            },
            content: `# Starten
opencode

# Modell-Anbieter verbinden
/connect

# Plan-Modus an- und ausschalten: Tab-Taste
# Einmalige Frage ohne Oberflaeche:
opencode run "Erklaer mir diese Codebase in fuenf Saetzen"`
          }
        ]
      },

      {
        heading: { de: "Links & Ressourcen", en: "Links & resources" },
        type: "links",
        items: [
          {
            label: "Ollama Download",
            url: "https://ollama.com/download",
            description: {
              de: "Installer für Windows, macOS und Linux.",
              en: "Installer for Windows, macOS, and Linux."
            }
          },
          {
            label: "Ollama Hardware-Übersicht",
            url: "https://docs.ollama.com/gpu",
            description: {
              de: "Offizielle Liste aller unterstützten Nvidia-, AMD- und Intel-GPUs samt Treiber-Voraussetzungen.",
              en: "Official list of every supported Nvidia, AMD, and Intel GPU including driver requirements."
            }
          },
          {
            label: "Ollama Modellbibliothek",
            url: "https://ollama.com/search",
            description: {
              de: "Alle Modelle mit Dateigröße und Kontextfenster. Die Quelle für die Tabelle oben.",
              en: "Every model with file size and context window. The source for the table above."
            }
          },
          {
            label: "Ollama Hermes Integration",
            url: "https://docs.ollama.com/integrations/hermes",
            description: {
              de: "Offizielle Anleitung zu ollama launch hermes, inklusive empfohlener Modelle.",
              en: "Official guide for ollama launch hermes, including recommended models."
            }
          },
          {
            label: "free-claude-code",
            url: "https://github.com/Alishahryar1/free-claude-code",
            description: {
              de: "Das GitHub-Repository des Proxys. Enthält den Installer, die Provider-Liste und alle Client-Anleitungen.",
              en: "The proxy's GitHub repository. Contains the installer, the provider list, and every client guide."
            }
          },
          {
            label: "NVIDIA NIM API-Keys",
            url: "https://build.nvidia.com/settings/api-keys",
            description: {
              de: "Kostenloser Key für Free Claude Code. Free-Kontingente legt jeder Anbieter selbst fest und ändert sie auch mal.",
              en: "Free key for Free Claude Code. Each provider sets its own free tier and does change it from time to time."
            }
          },
          {
            label: "OpenRouter Keys",
            url: "https://openrouter.ai/keys",
            description: {
              de: "Alternative Key-Quelle für den Proxy, falls du nicht bei NVIDIA landen willst.",
              en: "Alternative key source for the proxy if you would rather not go with NVIDIA."
            }
          },
          {
            label: "OpenCode Download",
            url: "https://opencode.ai/download",
            description: {
              de: "Desktop-App, Terminal-Version, IDE-Erweiterungen und Integrationen an einer Stelle.",
              en: "Desktop app, terminal version, IDE extensions, and integrations in one place."
            }
          },
          {
            label: "OpenCode Doku",
            url: "https://opencode.ai/docs/",
            description: {
              de: "Einstieg, Provider-Konfiguration und Plan-Modus.",
              en: "Getting started, provider configuration, and plan mode."
            }
          }
        ]
      }
    ]
  },
  {
    id: "CQGqd_9pm4k",
    title: {
      de: "Fable 5.1 ist besser und günstiger, als jemals zuvor",
      en: "Fable 5.1 is better and cheaper than ever"
    },
    publishedAt: "2026-09-01",
    description: {
      de: "Das neue Modell von Anthropic ist online und hat mich von den Socken gehauen. Price to performance ist wirklich insane – und zum Glück auch noch Teil des Abos.",
      en: "Anthropic's new model is live and its price-to-performance ratio is genuinely impressive — while still being included in the subscription."
    },
    sections: []
  },
  {
    id: "Sgp9r4ZOn6k",
    title: {
      de: "Hat Europa im KI-Rennen überhaupt noch eine Chance?",
      en: "Does Europe still stand a chance in the AI race?"
    },
    publishedAt: "2026-08-21",
    description: {
      de: "Welche Rolle spielt Europa im KI-Rennen? Ich schaue mir an, an welchen Stellen Europa gerade komplett abgehängt wird und wo echte Chancen liegen, in Zukunft vorne mit dabei zu sein.",
      en: "What role does Europe actually play in the AI race? I look at where Europe is falling behind completely, and where the real chances are to stay in front in the future."
    },
    thumbnailUrl: "images/europa-ki-rennen-thumbnail.png",
    sections: [
      {
        heading: { de: "Zu den Quellen", en: "About these sources" },
        type: "text",
        items: [
          {
            html: {
              de: `
                <p>
                  Alle Zahlen aus dem Video kommen aus öffentlich zugänglichen Quellen.
                  Klapp eine Karte auf und du siehst, wer die Quelle herausgibt, wofür ich
                  sie im Video verwendet habe und wie du selbst drankommst.
                </p>
              `,
              en: `
                <p>
                  Every number in the video comes from a publicly available source.
                  Open a card to see who published it, what I used it for in the video,
                  and how you can access it yourself.
                </p>
              `
            }
          }
        ]
      },
      {
        heading: { de: "Modelle: USA, China, Europa", en: "Models: US, China, Europe" },
        type: "sources",
        icon: "fa-brain",
        items: [
          {
            ref: "S1",
            title: {
              de: "Stanford AI Index 2026, Kapitel Research and Development",
              en: "Stanford AI Index 2026, Research and Development chapter"
            },
            publisher: "Stanford HAI",
            published: "2026",
            usedFor: {
              de: "59 bedeutende KI-Modelle in den USA, 35 in China, 2 in Europa",
              en: "59 notable AI models in the US, 35 in China, 2 in Europe"
            },
            description: {
              de: "Der AI Index ist eine der umfangreichsten jährlichen Datensammlungen zur KI-Entwicklung. Dieses Kapitel untersucht, wo bedeutende KI-Modelle entstehen. Die zugrunde liegenden Modelldaten stammen von Epoch AI.",
              en: "The AI Index is one of the most comprehensive annual data collections on AI development. This chapter looks at where notable AI models are built. The underlying model data comes from Epoch AI."
            },
            note: {
              de: "Notable AI Models ist eine kuratierte Auswahl besonders relevanter Modelle, nicht ausschließlich Sprachmodelle und keine vollständige Zählung aller Veröffentlichungen.",
              en: "Notable AI Models is a curated selection of especially relevant models, not only language models and not a complete count of everything published."
            },
            access: {
              de: "Frei im Browser lesbar, kein Login. Das vollständige PDF gibt es auf derselben Seite.",
              en: "Free to read in the browser, no login. The full PDF is on the same page."
            },
            url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/research-and-development"
          },
          {
            ref: "S2",
            title: {
              de: "Stanford AI Index 2026, Kapitel Technical Performance",
              en: "Stanford AI Index 2026, Technical Performance chapter"
            },
            publisher: "Stanford HAI",
            published: "2026",
            usedFor: {
              de: "Abstand zwischen bestem US- und bestem chinesischem Modell, rund 2,7 Prozent im März 2026",
              en: "Gap between the best US and the best Chinese model, about 2.7 percent in March 2026"
            },
            description: {
              de: "Dieses Kapitel misst nicht die Anzahl der Modelle, sondern ihre Leistung. Der Vergleich zwischen amerikanischen und chinesischen Systemen zeigt, dass die früher große Lücke inzwischen sehr klein geworden ist.",
              en: "This chapter measures capability rather than volume. The comparison between American and Chinese systems shows that the formerly wide performance gap has become very small."
            },
            access: {
              de: "Frei im Browser lesbar, kein Login.",
              en: "Free to read in the browser, no login."
            },
            url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance"
          },
          {
            ref: "S3",
            title: { de: "Mistral AI: Mistral Medium 3.5", en: "Mistral AI: Mistral Medium 3.5" },
            publisher: "Mistral AI",
            published: "2026",
            usedFor: {
              de: "Europas sichtbarstes General-Purpose-Labor, 128 Milliarden Parameter, 256k Kontext",
              en: "Europe's most visible general-purpose lab, 128 billion parameters, 256k context"
            },
            description: {
              de: "Der offizielle Launch-Artikel beschreibt Architektur, Kontextlänge, Lizenzierung und Self-Hosting des Modells mit offenen Gewichten. Ideal für die technischen Daten.",
              en: "The official launch post covers architecture, context length, licensing and self-hosting of the open-weight model. Ideal for the technical specs."
            },
            note: {
              de: "Die 77,6 Prozent auf SWE-Bench Verified sind eine Herstellerangabe von Mistral, kein unabhängiges Ranking.",
              en: "The 77.6 percent on SWE-Bench Verified is a vendor-reported number from Mistral, not an independent ranking."
            },
            access: {
              de: "Frei lesbar. Die vollständigen Modelldaten stehen zusätzlich in der Mistral-Dokumentation.",
              en: "Free to read. The full model card is also in the Mistral documentation."
            },
            url: "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5/"
          },
          {
            ref: "E1",
            title: { de: "Alibaba Qwen: Qwen3.5", en: "Alibaba Qwen: Qwen3.5" },
            publisher: "Alibaba Cloud, Qwen Team",
            published: { de: "Februar 2026", en: "February 2026" },
            usedFor: {
              de: "Beleg, dass Alibaba eigene Modelle entwickelt und nicht nur in KI investiert",
              en: "Evidence that Alibaba builds its own models rather than only investing in AI"
            },
            description: {
              de: "Offizieller Artikel zur multimodalen, agentischen Modellfamilie Qwen3.5. Gutes Beispiel dafür, dass China mehrere voneinander unabhängige Modellfamilien besitzt.",
              en: "Official article on the multimodal, agentic Qwen3.5 family. A good example of China having several independent model families."
            },
            access: {
              de: "Frei lesbar auf dem Alibaba-Cloud-Blog, Englisch.",
              en: "Free to read on the Alibaba Cloud blog, in English."
            },
            url: "https://www.alibabacloud.com/blog/qwen3-5-towards-native-multimodal-agents_602894"
          },
          {
            ref: "E2",
            title: { de: "ByteDance Seed: Seed2.1", en: "ByteDance Seed: Seed2.1" },
            publisher: "ByteDance Seed",
            published: { de: "Juni 2026", en: "June 2026" },
            usedFor: {
              de: "ByteDance betreibt ein eigenes KI-Forschungslabor",
              en: "ByteDance runs its own AI research lab"
            },
            description: {
              de: "Seed2.1 wurde 2026 als neue Generation agentischer Modelle für komplexe Arbeitsabläufe veröffentlicht.",
              en: "Seed2.1 launched in 2026 as a new generation of agentic models for complex workflows."
            },
            access: {
              de: "Frei lesbar auf der Seed-Seite von ByteDance, Englisch.",
              en: "Free to read on ByteDance's Seed site, in English."
            },
            url: "https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity"
          },
          {
            ref: "E3",
            title: { de: "Tencent Hunyuan: Hy3", en: "Tencent Hunyuan: Hy3" },
            publisher: "Tencent",
            published: { de: "Juli 2026", en: "July 2026" },
            usedFor: {
              de: "Tencent entwickelt mit Hunyuan eine eigene Modellfamilie",
              en: "Tencent develops its own model family under the Hunyuan name"
            },
            description: {
              de: "Offizielle Ankündigung zu Hy3. Das Modell wird bereits in mehreren Tencent-Produkten und über Tencent Cloud eingesetzt.",
              en: "Official Hy3 announcement. The model is already used across several Tencent products and via Tencent Cloud."
            },
            access: {
              de: "Frei lesbar auf tencent.com, Englisch.",
              en: "Free to read on tencent.com, in English."
            },
            url: "https://www.tencent.com/en-us/articles/2202386.html"
          },
          {
            ref: "E4",
            title: { de: "Moonshot AI: Kimi K3", en: "Moonshot AI: Kimi K3" },
            publisher: "Moonshot AI",
            published: { de: "Juli 2026", en: "July 2026" },
            usedFor: {
              de: "Kimi K3 als Flaggschiff für Coding, Reasoning und agentische Anwendungen",
              en: "Kimi K3 as a flagship for coding, reasoning and agentic work"
            },
            description: {
              de: "Moonshot AI entwickelt die Kimi-Modellfamilie. Die Entwicklerseite beschreibt K3 mit Kontextfenster, Fähigkeiten und Zugriff über die API.",
              en: "Moonshot AI builds the Kimi model family. The developer page describes K3 with its context window, capabilities and API access."
            },
            access: {
              de: "Frei lesbar auf der Kimi-Entwicklerplattform, Englisch.",
              en: "Free to read on the Kimi developer platform, in English."
            },
            url: "https://platform.kimi.ai/docs/guide/kimi-k3-quickstart"
          }
        ]
      },
      {
        heading: { de: "Chips, EUV und Fertigung", en: "Chips, EUV and manufacturing" },
        type: "sources",
        icon: "fa-microchip",
        items: [
          {
            ref: "S4",
            title: {
              de: "McKinsey: Time to place our bets, Europe's AI opportunity",
              en: "McKinsey: Time to place our bets, Europe's AI opportunity"
            },
            publisher: "McKinsey Global Institute",
            published: "2024",
            usedFor: {
              de: "Europas Anteil am Design KI-fähiger Logik-Halbleiter unter 2 Prozent",
              en: "Europe's share of AI-capable logic semiconductor design below 2 percent"
            },
            description: {
              de: "Die Studie zerlegt die Wertschöpfungskette generativer KI in einzelne Ebenen. Europa hat beim Chipdesign und bei der Fertigung moderner Logik-Chips nur geringe Anteile, steht bei Fertigungsanlagen für Halbleiter dagegen außergewöhnlich stark da.",
              en: "The study breaks the generative AI value chain into layers. Europe holds small shares in chip design and leading-edge logic manufacturing, but an unusually strong position in semiconductor manufacturing equipment."
            },
            note: {
              de: "Datenstand 2023. Die Zahl zeigt eine strukturelle Schwäche, keinen tagesaktuellen Marktanteil.",
              en: "Data as of 2023. The figure shows a structural weakness, not a current market share."
            },
            access: {
              de: "Frei auf mckinsey.com lesbar, für den vollständigen Report ist teilweise eine Registrierung nötig.",
              en: "Free to read on mckinsey.com, the full report sometimes asks for registration."
            },
            url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/time-to-place-our-bets-europes-ai-opportunity"
          },
          {
            ref: "E5",
            title: { de: "Huawei: Ascend AI Computing", en: "Huawei: Ascend AI computing" },
            publisher: "Huawei",
            published: "2025",
            usedFor: {
              de: "China baut ein eigenes KI-Compute-Ökosystem, nicht nur eigene Modelle",
              en: "China is building its own AI compute ecosystem, not just its own models"
            },
            description: {
              de: "Huawei beschreibt die Ascend-Prozessoren als Grundlage für KI-Training und Inferenz und baut die Produktfamilie samt Software-Stack weiter aus.",
              en: "Huawei describes its Ascend processors as the basis for AI training and inference, and keeps expanding the family and its software stack."
            },
            access: {
              de: "Frei zugänglich auf huawei.com, Englisch.",
              en: "Freely available on huawei.com, in English."
            },
            url: "https://www.huawei.com/en/news/2025/9/hc-shengten-opensource"
          },
          {
            ref: "S5",
            title: { de: "ASML: EUV Lithography Systems", en: "ASML: EUV lithography systems" },
            publisher: "ASML",
            published: { de: "laufend aktualisiert", en: "continuously updated" },
            usedFor: {
              de: "Wie EUV funktioniert und wofür es in der Chipfertigung gebraucht wird",
              en: "How EUV works and what it is needed for in chip manufacturing"
            },
            description: {
              de: "Die offizielle Produktseite erklärt die Funktionsweise von EUV, den Unterschied zwischen klassischem EUV und High-NA EUV und die Rolle der Technologie bei modernen Logik- und Speicherchips.",
              en: "The official product page explains how EUV works, the difference between classic EUV and High-NA EUV, and the role of the technology in modern logic and memory chips."
            },
            access: {
              de: "Frei zugänglich, kein Login.",
              en: "Freely available, no login."
            },
            url: "https://www.asml.com/en/products/euv-lithography-systems"
          },
          {
            ref: "E6",
            title: { de: "ASML: Über das Unternehmen", en: "ASML: About the company" },
            publisher: "ASML",
            published: { de: "laufend aktualisiert", en: "continuously updated" },
            usedFor: {
              de: "ASML baut die Maschinen, nicht die Chips",
              en: "ASML builds the machines, not the chips"
            },
            description: {
              de: "ASML produziert selbst keine Mikrochips, sondern die Lithographiesysteme, mit denen Hersteller wie TSMC, Samsung und Intel Strukturen auf Silizium-Wafer projizieren. Bei EUV ist ASML derzeit der einzige Anbieter kommerzieller Systeme.",
              en: "ASML does not make microchips. It builds the lithography systems that manufacturers such as TSMC, Samsung and Intel use to project patterns onto silicon wafers. For EUV, ASML is currently the only supplier of commercial systems."
            },
            access: {
              de: "Frei zugänglich, kein Login.",
              en: "Freely available, no login."
            },
            url: "https://www.asml.com/en/company/about-asml"
          },
          {
            ref: "S6",
            title: { de: "ZEISS: High-NA EUV Lithography", en: "ZEISS: High-NA EUV lithography" },
            publisher: "ZEISS SMT",
            published: { de: "laufend aktualisiert", en: "continuously updated" },
            usedFor: {
              de: "Sprung der numerischen Apertur von 0,33 auf 0,55",
              en: "The jump in numerical aperture from 0.33 to 0.55"
            },
            description: {
              de: "ZEISS entwickelt die Spiegel- und Projektionssysteme, mit denen das EUV-Licht kontrolliert und auf den Wafer fokussiert wird, und liefert diese Optiken exklusiv an ASML.",
              en: "ZEISS develops the mirror and projection systems that control and focus EUV light onto the wafer, and supplies these optics exclusively to ASML."
            },
            note: {
              de: "ZEISS spricht von bis zu etwa dreimal mehr Strukturen auf vergleichbarer Fläche. Das ist nicht dasselbe wie dreimal mehr Leistung.",
              en: "ZEISS talks about up to roughly three times more structures on a comparable area. That is not the same as three times more performance."
            },
            access: {
              de: "Frei zugänglich, auf Deutsch und Englisch.",
              en: "Freely available, in German and English."
            },
            url: "https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/high-na-euv-lithography.html"
          },
          {
            ref: "S7",
            title: { de: "ZEISS: EUV Lithography and Technology", en: "ZEISS: EUV lithography and technology" },
            publisher: "ZEISS SMT",
            published: { de: "laufend aktualisiert", en: "continuously updated" },
            usedFor: {
              de: "Die Arbeitsteilung zwischen TRUMPF, ZEISS und ASML",
              en: "How TRUMPF, ZEISS and ASML split the work"
            },
            description: {
              de: "ZEISS erklärt den gesamten EUV-Prozess anschaulich: vom CO2-Laser von TRUMPF über das erzeugte Zinnplasma bis zu den ZEISS-Spiegeln und dem ASML-Gesamtsystem.",
              en: "ZEISS walks through the entire EUV process: from TRUMPF's CO2 laser to the tin plasma it creates, the ZEISS mirrors and the complete ASML system."
            },
            access: {
              de: "Frei zugänglich, auf Deutsch und Englisch.",
              en: "Freely available, in German and English."
            },
            url: "https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html"
          }
        ]
      },
      {
        heading: { de: "Strom und Netze", en: "Power and grids" },
        type: "sources",
        icon: "fa-bolt",
        items: [
          {
            ref: "S8",
            title: { de: "IEA: Energy and AI", en: "IEA: Energy and AI" },
            publisher: "International Energy Agency",
            published: "2025",
            usedFor: {
              de: "45 Prozent USA, 25 Prozent China, 15 Prozent Europa am weltweiten Rechenzentrums-Strom 2024, insgesamt rund 415 TWh",
              en: "45 percent US, 25 percent China, 15 percent Europe of global data centre electricity in 2024, around 415 TWh in total"
            },
            description: {
              de: "Der erste umfassende IEA-Report zum Zusammenspiel von KI, Rechenzentren und Energiesystem. Liefert die wichtigsten internationalen Vergleichsdaten zum Strombedarf.",
              en: "The first comprehensive IEA report on how AI, data centres and the energy system interact. It provides the key international comparison data on electricity demand."
            },
            note: {
              de: "Die Steigerungen bis 2030 beschreiben den Stromverbrauch der Rechenzentren, nicht den Ausbau der Stromnetze.",
              en: "The increases through 2030 describe data centre electricity consumption, not grid expansion."
            },
            access: {
              de: "Frei online lesbar, PDF-Download ohne Bezahlschranke.",
              en: "Free to read online, PDF download without a paywall."
            },
            url: "https://www.iea.org/reports/energy-and-ai"
          },
          {
            ref: "S9",
            title: {
              de: "Berkeley Lab: U.S. Data Center Energy Usage Report, 2025 Update",
              en: "Berkeley Lab: U.S. Data Center Energy Usage Report, 2025 Update"
            },
            publisher: "Lawrence Berkeley National Laboratory",
            published: "2026",
            usedFor: {
              de: "Rechenzentren könnten 2030 rund 11,8 Prozent des gesamten US-Stromverbrauchs ausmachen",
              en: "Data centres could account for around 11.8 percent of total US electricity use in 2030"
            },
            description: {
              de: "Der Bericht modelliert den künftigen Strombedarf amerikanischer Rechenzentren anhand von Hardware-Auslieferungen, Energieverbrauch und Kühltechnik. Er ist die aktuellere Quelle als die ältere 2028-Prognose.",
              en: "The report models future US data centre electricity demand from hardware shipments, energy use and cooling technology. It is more current than the older 2028 projection."
            },
            note: {
              de: "Die modellierte Bandbreite liegt bei 9,5 bis 15,3 Prozent. 11,8 Prozent ist der mittlere Wert.",
              en: "The modelled range is 9.5 to 15.3 percent. 11.8 percent is the central estimate."
            },
            access: {
              de: "Kostenloser PDF-Download beim Berkeley Lab.",
              en: "Free PDF download from Berkeley Lab."
            },
            url: "https://bies.lbl.gov/publications/united-states-data-center-energy-2025"
          },
          {
            ref: "S10",
            title: {
              de: "US-Energieministerium: National Transmission Needs Study 2026",
              en: "U.S. Department of Energy: National Transmission Needs Study 2026"
            },
            publisher: { de: "U.S. Department of Energy, Office of Electricity", en: "U.S. Department of Energy, Office of Electricity" },
            published: { de: "Juli 2026, Entwurf", en: "July 2026, draft" },
            usedFor: {
              de: "Netzengpässe in den USA, KI-Rechenzentren als Treiber des Netzausbaus",
              en: "US grid bottlenecks, with AI data centres driving transmission expansion"
            },
            description: {
              de: "Das Energieministerium untersucht Engpässe im amerikanischen Übertragungsnetz und beschreibt steigende Lasten durch Hyperscale-Rechenzentren ausdrücklich als wesentlichen Treiber des künftigen Ausbaus.",
              en: "The department examines bottlenecks in the US transmission grid and names rising loads from hyperscale data centres as a major driver of future expansion."
            },
            note: {
              de: "Aktuell eine Entwurfsfassung in der öffentlichen Kommentierung, noch keine finale Studie.",
              en: "Currently a draft in public comment, not yet a final study."
            },
            access: {
              de: "Frei zugänglich, PDF beim DOE.",
              en: "Freely available, PDF from the DOE."
            },
            url: "https://www.energy.gov/oe/articles/does-office-electricity-publishes-2026-draft-national-transmission-needs-study"
          },
          {
            ref: "S11",
            title: {
              de: "China: Stromstatistik zum Jahresende 2025",
              en: "China: power statistics for the end of 2025"
            },
            publisher: { de: "National Energy Administration, via gov.cn", en: "National Energy Administration, via gov.cn" },
            published: { de: "Januar 2026", en: "January 2026" },
            usedFor: {
              de: "3,89 TW installierte Erzeugungskapazität, plus 16,1 Prozent, Solar 1,20 TW, Wind 0,64 TW",
              en: "3.89 TW installed generation capacity, up 16.1 percent, solar 1.20 TW, wind 0.64 TW"
            },
            description: {
              de: "Offizielle Statistik der chinesischen Energiebehörde zu installierter Kapazität sowie zum Ausbau von Solar-, Wind-, Kern- und fossiler Stromerzeugung.",
              en: "Official statistics from China's energy administration on installed capacity and the build-out of solar, wind, nuclear and fossil generation."
            },
            note: {
              de: "Die Zahlen gelten für Ende 2025. Die neuere Zahl für Ende Juni 2026 liegt bereits bei 4,04 TW.",
              en: "These figures are for the end of 2025. The newer figure for end of June 2026 is already 4.04 TW."
            },
            access: {
              de: "Frei zugänglich, Englisch.",
              en: "Freely available, in English."
            },
            url: "https://english.www.gov.cn/archive/statistics/202601/30/content_WS697cb463c6d00ca5f9a08da7.html"
          },
          {
            ref: "S12",
            title: {
              de: "State Grid: Investitionsplan 2026 bis 2030",
              en: "State Grid: investment plan 2026 to 2030"
            },
            publisher: { de: "State Grid Corporation of China, via SASAC", en: "State Grid Corporation of China, via SASAC" },
            published: { de: "Januar 2026", en: "January 2026" },
            usedFor: {
              de: "Bis zu 4 Billionen Yuan Investitionen, interregionale Übertragungskapazität plus über 30 Prozent",
              en: "Up to 4 trillion yuan in investment, cross-regional transmission capacity up more than 30 percent"
            },
            description: {
              de: "Staatliche Veröffentlichung zum geplanten Investitionsrahmen im 15. Fünfjahresplan und zum weiteren Ausbau der chinesischen Übertragungsinfrastruktur.",
              en: "State publication on the planned investment envelope for the 15th Five-Year Plan and the further build-out of China's transmission infrastructure."
            },
            access: {
              de: "Frei zugänglich, Englisch.",
              en: "Freely available, in English."
            },
            url: "http://en.sasac.gov.cn/2026/01/22/c_20333.htm"
          },
          {
            ref: "S13",
            title: { de: "Eurostat: EU-Stromproduktion 2025", en: "Eurostat: EU electricity production 2025" },
            publisher: "Eurostat",
            published: { de: "März 2026", en: "March 2026" },
            usedFor: {
              de: "47,2 Prozent der EU-Stromproduktion aus Erneuerbaren, 23,2 Prozent aus Kernenergie",
              en: "47.2 percent of EU electricity production from renewables, 23.2 percent from nuclear"
            },
            description: {
              de: "Offizielle europäische Daten zur Stromerzeugung. Die Quelle zeigt, wie stark Erneuerbare und Kernenergie den europäischen Strommix inzwischen prägen.",
              en: "Official European electricity generation data. It shows how strongly renewables and nuclear now shape the European power mix."
            },
            note: {
              de: "Vorläufige Daten für 2025.",
              en: "Preliminary data for 2025."
            },
            access: {
              de: "Frei zugänglich, mit Datentabellen zum Download.",
              en: "Freely available, with downloadable data tables."
            },
            url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260319-2"
          },
          {
            ref: "S14",
            title: { de: "Europäische Kommission: European Grids", en: "European Commission: European grids" },
            publisher: { de: "Europäische Kommission", en: "European Commission" },
            published: { de: "Dezember 2025", en: "December 2025" },
            usedFor: {
              de: "584 Milliarden Euro Investitionsbedarf, 40 Prozent der Verteilnetze älter als 40 Jahre, Warteschlangen bei Netzanschlüssen",
              en: "584 billion euros of investment needed, 40 percent of distribution grids older than 40 years, connection queues"
            },
            description: {
              de: "Die Kommission beschreibt Zustand, Modernisierungsbedarf und Engpässe des europäischen Stromnetzes. Genau hier liegt Europas eigentliche KI-Infrastrukturfrage: nicht zu wenig Strom, sondern neue große Lasten schnell genug ans richtige Netz zu bekommen.",
              en: "The Commission describes the state, modernisation needs and bottlenecks of the European power grid. This is Europe's real AI infrastructure question: not too little electricity, but connecting large new loads to the right grid fast enough."
            },
            access: {
              de: "Frei zugänglich, mit weiterführenden Dokumenten und Gesetzesvorschlägen.",
              en: "Freely available, with further documents and legislative proposals."
            },
            url: "https://energy.ec.europa.eu/topics/infrastructure/european-grids_en"
          }
        ]
      },
      {
        heading: { de: "Einordnung", en: "How to read this" },
        type: "text",
        items: [
          {
            html: {
              de: `
                <p>
                  Die Vergleichsgrafik am Ende des Videos ist eine qualitative Einordnung
                  auf Basis der hier verlinkten Quellen, kein offizieller Index. Das
                  Diagramm zur Wertschöpfungskette ist bewusst vereinfacht: Die gezeigten
                  Unternehmen stehen für Ebenen der Kette, die Pfeile bilden keine konkrete
                  Lieferbeziehung zwischen einzelnen Firmen ab.
                </p>
              `,
              en: `
                <p>
                  The comparison graphic at the end of the video is a qualitative reading of
                  the sources linked here, not an official index. The value chain diagram is
                  deliberately simplified: the companies shown stand for layers of the chain,
                  and the arrows do not represent a concrete supply relationship between
                  individual firms.
                </p>
              `
            }
          }
        ]
      }
    ]
  },
  {
    id: "eXKRngP-vQQ",
    title: {
      de: "So maximierst du dein ChatGPT Codex Workflow",
      en: "How to maximize your ChatGPT Codex workflow"
    },
    publishedAt: "2026-07-22",
    description: {
      de: "OpenAI ist gerade großzügig mit den Tokens bei Codex, das lohnt sich auszunutzen. Tipps, mit denen du mehr aus deinem ChatGPT Codex Workflow rausholst. Weitere Prompts aus dem Video folgen hier.",
      en: "OpenAI is being generous with Codex tokens right now, so it's worth making the most of it. Tips to get more out of your ChatGPT Codex workflow. More prompts from the video will be added here."
    },
    sections: [
      {
        heading: { de: "Links & Ressourcen", en: "Links & resources" },
        type: "links",
        items: [
          {
            label: "ChatGPT Codex",
            url: "https://chatgpt.com/codex",
            description: {
              de: "Codex direkt in ChatGPT öffnen und loslegen.",
              en: "Open Codex directly in ChatGPT and get started."
            }
          },
          {
            label: "Codex Safety-Hooks Prompt (Matt Berman)",
            url: "https://gist.github.com/mberman84/b4e22cb3ac7782a1c43d5324a0413505",
            description: {
              de: "Der Prompt aus dem Video: richtet einen echten Codex-Lifecycle-Hook ein, der destruktive Befehle wie rm -rf / vor der Ausführung blockiert.",
              en: "The prompt from the video: sets up a real Codex lifecycle hook that blocks destructive commands like rm -rf / before they run."
            }
          }
        ]
      }
    ]
  },
  {
    id: "O45ecYSe5HE",
    title: {
      de: "ChatGPT gesperrt? Diese KI läuft auf deinem PC.",
      en: "ChatGPT blocked? This AI runs on your PC."
    },
    publishedAt: "2026-07-04",
    description: {
      de: "Zwei Setups aus dem neuen Tutorial: erst Hermes Agent lokal mit Ollama und einem Open-Source-Modell, danach Free Claude Code mit DeepSeek. Der DeepSeek-Teil nutzt denselben Setup-Prompt aus dem KI-Supermodell-Video.",
      en: "Two setups from the new tutorial: first Hermes Agent locally with Ollama and an open-source model, then Free Claude Code with DeepSeek. The DeepSeek part reuses the same setup prompt from the AI supermodel video."
    },
    thumbnailUrl: "images/osguide-thumbnail.png",
    sections: [
      {
        heading: { de: "Teil 1: Hermes lokal mit Ollama", en: "Part 1: Hermes locally with Ollama" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Der lokale Weg l&auml;uft am besten als kurze manuelle Einrichtung. Erst Ollama installieren, dann ein Modell herunterladen, danach Hermes mit diesem lokalen Modell verbinden. Ollama stellt daf&uuml;r einen OpenAI-kompatiblen Endpoint unter <code>http://127.0.0.1:11434/v1</code> bereit.</p>
<ol>
  <li><strong>Ollama herunterladen.</strong> Entweder &uuml;ber den Browser auf <a href="https://ollama.com/download" target="_blank" rel="noopener">ollama.com/download</a> oder direkt im Terminal mit dem passenden Installationsbefehl unten.</li>
  <li><strong>Ollama einmal &ouml;ffnen.</strong> Danach pr&uuml;fen, ob der Befehl <code>ollama</code> im Terminal funktioniert.</li>
  <li><strong>Modell deiner Wahl herunterladen.</strong> Suche dir ein Modell aus der Ollama-Bibliothek aus und lade es mit <code>ollama run &lt;modell&gt;</code>.</li>
  <li><strong>Hermes installieren oder starten.</strong> Am einfachsten mit <code>ollama launch hermes</code>. Alternativ Hermes direkt mit dem passenden Terminal-Befehl f&uuml;r macOS, Linux, WSL oder Windows installieren.</li>
  <li><strong>Hermes verbinden.</strong> Im Setup den lokalen Ollama-Endpoint ausw&auml;hlen und das heruntergeladene Modell best&auml;tigen.</li>
</ol>`,
              en: `<p>The local path works best as a short manual setup. First install Ollama, then download a model, then connect Hermes to that local model. Ollama exposes an OpenAI-compatible endpoint at <code>http://127.0.0.1:11434/v1</code>.</p>
<ol>
  <li><strong>Download Ollama.</strong> Either use the browser at <a href="https://ollama.com/download" target="_blank" rel="noopener">ollama.com/download</a>, or install it directly in the terminal with the matching command below.</li>
  <li><strong>Open Ollama once.</strong> Then check whether the <code>ollama</code> command works in your terminal.</li>
  <li><strong>Download a model of your choice.</strong> Pick a model from the Ollama library and pull it with <code>ollama run &lt;model&gt;</code>.</li>
  <li><strong>Install or launch Hermes.</strong> The easiest route is <code>ollama launch hermes</code>. Alternatively, install Hermes directly with the matching terminal command for macOS, Linux, WSL, or Windows.</li>
  <li><strong>Connect Hermes.</strong> In setup, select the local Ollama endpoint and confirm the model you downloaded.</li>
</ol>`
            }
          }
        ]
      },
      {
        heading: { de: "Schritt 1 und 2: Ollama installieren, Modell laden", en: "Step 1 and 2: install Ollama, pull a model" },
        type: "prompts",
        icon: "fa-terminal",
        items: [
          {
            title: {
              de: "Option A: Download im Browser",
              en: "Option A: browser download"
            },
            content: `https://ollama.com/download`
          },
          {
            title: {
              de: "Option B: Terminal-Installation",
              en: "Option B: terminal install"
            },
            content: `# macOS / Linux / WSL
curl -fsSL https://ollama.com/install.sh | sh

# Windows PowerShell
irm https://ollama.com/install.ps1 | iex`
          }
        ]
      },
      {
        heading: { de: "Schritt 3: Hermes installieren", en: "Step 3: install Hermes" },
        type: "prompts",
        icon: "fa-robot",
        items: [
          {
            title: {
              de: "Empfohlen: Hermes &uuml;ber Ollama starten",
              en: "Recommended: launch Hermes through Ollama"
            },
            content: `# Ollama handles the Hermes setup flow and connects it to your local model.
ollama launch hermes`
          },
          {
            title: {
              de: "Terminal-Installation",
              en: "Terminal install"
            },
            content: `# macOS / Linux / WSL
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# Windows PowerShell
iex (irm https://hermes-agent.nousresearch.com/install.ps1)`
          }
        ]
      },
      {
        heading: { de: "Teil 2: Free Claude Code mit DeepSeek", en: "Part 2: Free Claude Code with DeepSeek" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Der zweite Teil nutzt das bekannte Free-Claude-Code-Setup: ein lokaler Anthropic-kompatibler Proxy startet auf Port <code>8082</code> und leitet Claude-Code-Traffic an DeepSeek weiter. Den Setup-Prompt unten habe ich aus dem KI-Supermodell-Video &uuml;bernommen, damit beide Videos dieselbe robuste Anleitung verwenden.</p>`,
              en: `<p>The second part uses the known Free Claude Code setup: a local Anthropic-compatible proxy starts on port <code>8082</code> and routes Claude Code traffic to DeepSeek. The setup prompt below is reused from the AI supermodel video so both videos use the same robust walkthrough.</p>`
            }
          }
        ]
      },
      {
        id: "deepseek-setup-prompt",
        heading: { de: "DeepSeek-Setup-Prompt", en: "DeepSeek setup prompt" },
        type: "prompts",
        items: [
          {
            title: {
              de: "Free Claude Code mit DeepSeek einrichten",
              en: "Set up Free Claude Code with DeepSeek"
            },
            content: "Dieser Prompt wird automatisch aus dem bestehenden KI-Supermodell-Ressourcen-Eintrag übernommen."
          }
        ]
      },
      {
        heading: { de: "Links & Ressourcen", en: "Links & resources" },
        type: "links",
        items: [
          {
            label: "Ollama Hermes Integration",
            url: "https://docs.ollama.com/integrations/hermes",
            description: {
              de: "Offizielle Ollama-Anleitung für Hermes Agent, inklusive ollama launch hermes und manuellem Setup.",
              en: "Official Ollama guide for Hermes Agent, including ollama launch hermes and manual setup."
            }
          },
          {
            label: "Ollama Download",
            url: "https://ollama.com/download",
            description: {
              de: "Installer für Windows, macOS und Linux.",
              en: "Installer for Windows, macOS, and Linux."
            }
          },
          {
            label: "free-claude-code",
            url: "https://github.com/Alishahryar1/free-claude-code",
            description: {
              de: "GitHub-Repository für den lokalen Claude-Code-Proxy.",
              en: "GitHub repository for the local Claude Code proxy."
            }
          },
          {
            label: "DeepSeek Platform",
            url: "https://platform.deepseek.com/usage",
            description: {
              de: "API-Key erstellen und Verbrauch prüfen.",
              en: "Create an API key and check usage."
            }
          },
          {
            label: "DeepSeek Claude Code Docs",
            url: "https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code",
            description: {
              de: "Offizielle DeepSeek-Dokumentation zur Claude-Code-Integration.",
              en: "Official DeepSeek documentation for Claude Code integration."
            }
          }
        ]
      }
    ]
  },
  {
    id: "WxxyjK4ib50",
    title: {
      de: "Claude Code Tutorial 2026: Vom Anfänger zum Profi in 5 Schritten",
      en: "Claude Code Tutorial 2026: From beginner to pro in 5 steps"
    },
    publishedAt: "2026-06-16",
    description: {
      de: "Ein kompakter Lernpfad für Claude Code: vom richtigen Agenten-Mindset über CLAUDE.md, Memory und Skills bis zu MCPs, Automationen, Remote-Steuerung und Orchestrierung. Unten findest du die fünf Schritte als Spickzettel, drei Copy-Prompts und die wichtigsten offiziellen Docs.",
      en: "A compact learning path for Claude Code: from the right agent mindset through CLAUDE.md, memory and skills to MCPs, automation, remote control and orchestration. Below you'll find the five steps as a cheat sheet, three copy prompts and the most important official docs."
    },
    sections: [
      {
        heading: { de: "Die fünf Schritte", en: "The five steps" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Der Fahrplan aus dem Video, kurz zum Nachschlagen:</p>
<ol>
  <li><strong>Grundlagen:</strong> Behandle Claude Code nicht wie einen Chatbot, sondern wie einen Agenten, der Dateien lesen, schreiben, Befehle ausführen und Aufgaben in Schleifen erledigen kann.</li>
  <li><strong>Verstehen:</strong> Nutze <code>CLAUDE.md</code> und Memory bewusst. Alles, was immer geladen wird, kostet Kontext. Dauerhafte Regeln gehören dort hinein, lange Spezialanleitungen besser nicht.</li>
  <li><strong>Üben:</strong> Lege wiederverwendbare Skills an. So bekommt Claude Code genau dann Spezialwissen, wenn es gebraucht wird, ohne jede Session mit riesigem Kontext zu starten.</li>
  <li><strong>Aufbauen:</strong> Verbinde externe Tools über MCPs, Hooks und geplante Workflows. So wird aus einem lokalen Coding-Agenten ein System, das mit Kalendern, Figma, Notion, Gmail oder Dateien arbeiten kann.</li>
  <li><strong>Meistern:</strong> Denk als Orchestrator. Wähle je Aufgabe das passende Modell, kombiniere Skills, Agents, MCPs und Automationen und halte Feedback-Schleifen fest, damit dein Setup mit jeder Session besser wird.</li>
</ol>`,
              en: `<p>The roadmap from the video, summarized for quick reference:</p>
<ol>
  <li><strong>Fundamentals:</strong> Treat Claude Code as an agent, not a chatbot. It can read files, write files, run commands and work through tasks in loops.</li>
  <li><strong>Understanding:</strong> Use <code>CLAUDE.md</code> and memory deliberately. Anything that always loads spends context. Permanent rules belong there, long specialist instructions usually do not.</li>
  <li><strong>Practice:</strong> Create reusable skills. Claude Code gets specialist knowledge only when needed, instead of starting every session with huge context.</li>
  <li><strong>Build:</strong> Connect external tools through MCPs, hooks and scheduled workflows. This turns a local coding agent into a system that can work with calendars, Figma, Notion, Gmail or files.</li>
  <li><strong>Mastery:</strong> Think like an orchestrator. Pick the right model for each job, combine skills, agents, MCPs and automation, and preserve feedback loops so your setup improves with every session.</li>
</ol>`
            }
          }
        ]
      },
      {
        heading: { de: "Setup nach Bedarf", en: "Setup as needed" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Installiere nur die Tools, die du wirklich nutzen willst. Für den Start reicht Claude Code. Codex und Gemini sind sinnvoll, wenn du zusätzliche Modelle direkt im Terminal verwenden möchtest.</p>
<ul>
  <li><strong>Claude Code:</strong> dein Haupt-Agent im Projektordner.</li>
  <li><strong>Codex CLI:</strong> OpenAI-Coding-Agent im Terminal.</li>
  <li><strong>Gemini CLI:</strong> Google-Coding-Agent im Terminal.</li>
  <li><strong>Frontend Design:</strong> besseres UI-Gefühl und weniger generische Designs.</li>
  <li><strong>Skill Creator:</strong> eigene Skills sauber erstellen oder verbessern.</li>
  <li><strong>Memory / Remember:</strong> Sitzungen zusammenfassen und Wissen über längere Arbeit hinweg behalten.</li>
</ul>`,
              en: `<p>Install only the tools you actually want to use. Claude Code is enough to get started. Codex and Gemini are useful when you want extra models directly in your terminal.</p>
<ul>
  <li><strong>Claude Code:</strong> your main agent inside a project folder.</li>
  <li><strong>Codex CLI:</strong> OpenAI coding agent in the terminal.</li>
  <li><strong>Gemini CLI:</strong> Google coding agent in the terminal.</li>
  <li><strong>Frontend Design:</strong> stronger UI taste and less generic designs.</li>
  <li><strong>Skill Creator:</strong> create or improve your own skills cleanly.</li>
  <li><strong>Memory / Remember:</strong> summarize sessions and keep knowledge across longer work.</li>
</ul>`
            }
          }
        ]
      },
      {
        heading: { de: "CLI-Downloads", en: "CLI downloads" },
        type: "prompts",
        icon: "fa-download",
        items: [
          {
            title: {
              de: "Claude Code installieren",
              en: "Install Claude Code"
            },
            content: {
              de: `# Windows PowerShell
irm https://claude.ai/install.ps1 | iex

# macOS, Linux oder WSL
curl -fsSL https://claude.ai/install.sh | bash

# Danach im Projektordner starten
cd dein-projekt
claude

# Optional: Version prüfen
claude --version`,
              en: `# Windows PowerShell
irm https://claude.ai/install.ps1 | iex

# macOS, Linux or WSL
curl -fsSL https://claude.ai/install.sh | bash

# Then start it inside your project folder
cd your-project
claude

# Optional: check version
claude --version`
            }
          },
          {
            title: {
              de: "Codex CLI installieren",
              en: "Install Codex CLI"
            },
            content: {
              de: `# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

# macOS oder Linux
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Alternative mit npm
npm install -g @openai/codex

# Danach anmelden und starten
codex login
codex`,
              en: `# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

# macOS or Linux
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Alternative with npm
npm install -g @openai/codex

# Then log in and start
codex login
codex`
            }
          },
          {
            title: {
              de: "Gemini CLI installieren",
              en: "Install Gemini CLI"
            },
            content: {
              de: `# Mit npm global installieren
npm install -g @google/gemini-cli

# Oder ohne globale Installation testen
npx @google/gemini-cli

# Danach starten und mit Google anmelden
gemini

# Optional: Version prüfen
gemini --version`,
              en: `# Install globally with npm
npm install -g @google/gemini-cli

# Or test without a global install
npx @google/gemini-cli

# Then start it and sign in with Google
gemini

# Optional: check version
gemini --version`
            }
          }
        ]
      },
      {
        heading: { de: "Claude-Code-Plugins installieren", en: "Install Claude Code plugins" },
        type: "prompts",
        icon: "fa-puzzle-piece",
        items: [
          {
            title: {
              de: "Frontend Design",
              en: "Frontend Design"
            },
            content: `/plugin install frontend-design@claude-plugins-official
/reload-plugins`
          },
          {
            title: {
              de: "Skill Creator",
              en: "Skill Creator"
            },
            content: `/plugin install skill-creator@claude-plugins-official
/reload-plugins`
          },
          {
            title: {
              de: "Memory / Remember",
              en: "Memory / Remember"
            },
            content: `/plugin install remember@claude-plugins-official
/reload-plugins
/remember:init`
          }
        ]
      },
      {
        heading: { de: "Kurze Nutzung", en: "Quick usage" },
        type: "text",
        items: [
          {
            html: {
              de: `<ol>
  <li>Erst ein neues Terminal öffnen und im Projektordner <code>claude</code> starten.</li>
  <li>Die drei Plugin-Befehle in Claude Code einzeln einfügen, nicht als großen Block.</li>
  <li>Danach kurz testen: <code>Nutze den frontend-design Skill und überarbeite diese Komponente</code>, <code>Nutze skill-creator und hilf mir, einen Skill für X zu bauen</code> oder <code>/remember:init</code>.</li>
  <li>Wenn ein Plugin nicht auftaucht, Claude Code schließen, neu öffnen und <code>/plugin list</code> prüfen.</li>
</ol>`,
              en: `<ol>
  <li>Open a new terminal first and start <code>claude</code> inside your project folder.</li>
  <li>Paste the three plugin commands into Claude Code one by one, not as one large block.</li>
  <li>Then test quickly: <code>Use the frontend-design skill and improve this component</code>, <code>Use skill-creator and help me build a skill for X</code>, or <code>/remember:init</code>.</li>
  <li>If a plugin does not show up, close Claude Code, reopen it and check <code>/plugin list</code>.</li>
</ol>`
            }
          }
        ]
      },
      {
        heading: { de: "Copy-Prompts", en: "Copy prompts" },
        type: "prompts",
        items: [
          {
            title: {
              de: "1. Claude-Code-Setup auditieren",
              en: "1. Audit my Claude Code setup"
            },
            content: {
              de: `Prüfe mein aktuelles Claude-Code-Setup und erstelle einen konkreten Verbesserungsplan.

Ziel:
Ich will Claude Code langfristig wie einen Agenten nutzen, nicht nur wie einen Chatbot. Prüfe, ob mein Setup dafür sauber strukturiert ist.

Bitte arbeite so:
1. Lies zuerst die Projektstruktur.
2. Suche nach CLAUDE.md, AGENTS.md, .claude/, skills, agents, hooks, MCP-Konfigurationen und relevanten Settings.
3. Ändere noch keine Dateien.
4. Erstelle eine kurze Bestandsaufnahme:
   - Was ist bereits gut eingerichtet?
   - Was lädt wahrscheinlich zu viel Kontext?
   - Was sollte in CLAUDE.md bleiben?
   - Was sollte besser als Skill, Agent, Hook oder MCP gelöst werden?
5. Schlage danach einen Umsetzungsplan in kleinen, sicheren Schritten vor.
6. Warte auf mein OK, bevor du Dateien änderst.

Bewerte besonders:
- persistenter Kontext
- wiederverwendbare Skills
- Tool-Zugriffe über MCP
- Sicherheitsregeln vor gefährlichen Aktionen
- Feedback-Schleifen, damit Claude Code aus Projekten lernt`,
              en: `Audit my current Claude Code setup and create a concrete improvement plan.

Goal:
I want to use Claude Code as a long-term agent, not just as a chatbot. Check whether my setup is structured for that.

Please work like this:
1. Read the project structure first.
2. Look for CLAUDE.md, AGENTS.md, .claude/, skills, agents, hooks, MCP configs and relevant settings.
3. Do not edit files yet.
4. Create a short inventory:
   - What is already set up well?
   - What probably loads too much context?
   - What should stay in CLAUDE.md?
   - What should become a skill, agent, hook or MCP instead?
5. Then propose an implementation plan in small, safe steps.
6. Wait for my OK before changing files.

Focus especially on:
- persistent context
- reusable skills
- tool access through MCP
- safety rules before risky actions
- feedback loops so Claude Code learns from projects`
            }
          },
          {
            title: {
              de: "2. Persönlichen Skill erstellen",
              en: "2. Create a personal skill"
            },
            content: {
              de: `Erstelle mit mir einen wiederverwendbaren Claude-Code-Skill.

Wichtig:
Stelle zuerst Fragen. Erstelle den Skill erst, wenn du genug Kontext hast.

Fragen:
1. Für welchen wiederkehrenden Workflow soll der Skill sein?
2. Welche Eingaben bekommt der Skill normalerweise?
3. Welche Dateien, Tools, Webseiten oder APIs muss er kennen?
4. Welche Entscheidungen soll er selbst treffen dürfen?
5. Welche Aktionen brauchen immer meine Freigabe?
6. Wie soll das Ergebnis aussehen?
7. Welche Beispiele für gute und schlechte Ergebnisse gibt es?
8. Soll der Skill eher knapp, gründlich, kreativ oder streng arbeiten?

Nach meinen Antworten:
1. Fasse das Ziel des Skills kurz zusammen.
2. Schlage eine Skill-Struktur vor.
3. Erstelle ein SKILL.md mit:
   - Name
   - Beschreibung
   - Wann der Skill genutzt werden soll
   - Schritt-für-Schritt-Workflow
   - Qualitätskriterien
   - Sicherheitsregeln
   - Beispiel-Prompts
4. Wenn der Skill Dateien braucht, schlage sinnvolle Unterordner vor.
5. Erkläre am Ende, wie ich den Skill testen kann.`,
              en: `Create a reusable Claude Code skill with me.

Important:
Ask questions first. Do not create the skill until you have enough context.

Questionnaire:
1. Which recurring workflow should this skill handle?
2. What inputs does the skill usually receive?
3. Which files, tools, websites or APIs does it need to know?
4. Which decisions may it make on its own?
5. Which actions always require my approval?
6. What should the output look like?
7. What are examples of good and bad results?
8. Should the skill be concise, thorough, creative or strict?

After my answers:
1. Summarize the goal of the skill.
2. Propose a skill structure.
3. Create a SKILL.md with:
   - Name
   - Description
   - When to use the skill
   - Step-by-step workflow
   - Quality criteria
   - Safety rules
   - Example prompts
4. If the skill needs files, suggest useful subfolders.
5. Explain how I can test the skill.`
            }
          },
          {
            title: {
              de: "3. MCP- und Automations-Plan bauen",
              en: "3. Build an MCP and automation plan"
            },
            content: {
              de: `Hilf mir, einen MCP- und Automations-Plan für meinen Agenten zu bauen.

Ziel:
Ich will wiederkehrende Aufgaben nicht mehr manuell starten müssen. Der Agent soll wissen, welche Tools er braucht, welche Trigger sinnvoll sind und wo Sicherheitsgrenzen liegen.

Bitte frage zuerst:
1. Welche wiederkehrende Aufgabe soll automatisiert werden?
2. Welche Tools oder Datenquellen sind beteiligt?
3. Soll der Workflow manuell, zeitgesteuert oder durch ein Ereignis starten?
4. Welche Aktionen darf der Agent nur lesen?
5. Welche Aktionen dürfen schreiben oder senden?
6. Welche Schritte brauchen immer Freigabe?
7. Wo sollen Logs, Zusammenfassungen oder Ergebnisse abgelegt werden?

Danach liefere:
1. Eine Architektur in einfachen Worten.
2. Welche MCP-Server oder Integrationen gebraucht werden.
3. Welche Hooks oder Scheduler sinnvoll sind.
4. Ein Sicherheitsmodell mit Freigabepunkten.
5. Einen Testplan mit Dummy-Daten.
6. Erst danach konkrete Installations- oder Konfigurationsschritte.

Regel:
Keine Credentials ausgeben, keine Secrets speichern, keine externen Aktionen ausführen, bevor ich ausdrücklich zustimme.`,
              en: `Help me build an MCP and automation plan for my agent.

Goal:
I do not want to start recurring tasks manually anymore. The agent should know which tools it needs, which triggers make sense and where the safety boundaries are.

Ask first:
1. Which recurring task should be automated?
2. Which tools or data sources are involved?
3. Should the workflow start manually, on a schedule or from an event?
4. Which actions should be read-only?
5. Which actions may write or send?
6. Which steps always require approval?
7. Where should logs, summaries or results be stored?

Then deliver:
1. An architecture in simple language.
2. Which MCP servers or integrations are needed.
3. Which hooks or schedulers make sense.
4. A safety model with approval points.
5. A test plan with dummy data.
6. Only then concrete installation or configuration steps.

Rule:
Do not print credentials, do not store secrets and do not perform external actions before I explicitly approve.`
            }
          }
        ]
      },
      {
        heading: { de: "Offizielle Docs", en: "Official docs" },
        type: "links",
        items: [
          {
            label: "OpenAI Codex CLI",
            url: "https://developers.openai.com/codex/cli",
            description: {
              de: "Offizielle Codex-CLI-Seite von OpenAI mit Installation, Login und Terminal-Workflow.",
              en: "Official OpenAI Codex CLI page with installation, login and terminal workflow."
            }
          },
          {
            label: "Gemini CLI",
            url: "https://github.com/google-gemini/gemini-cli",
            description: {
              de: "Offizielles Google-GitHub-Repository für Gemini CLI.",
              en: "Official Google GitHub repository for Gemini CLI."
            }
          },
          {
            label: "Claude Plugins",
            url: "https://claude.com/plugins",
            description: {
              de: "Offizielles Plugin-Verzeichnis für Claude Code, inklusive Frontend Design, Skill Creator und Remember.",
              en: "Official plugin directory for Claude Code, including Frontend Design, Skill Creator and Remember."
            }
          },
          {
            label: "Claude Code Overview",
            url: "https://docs.anthropic.com/en/docs/claude-code/overview",
            description: {
              de: "Offizieller Einstieg: Was Claude Code ist, wo es läuft und wie du es installierst.",
              en: "Official starting point: what Claude Code is, where it runs and how to install it."
            }
          },
          {
            label: "Claude Code Memory",
            url: "https://docs.anthropic.com/en/docs/claude-code/memory",
            description: {
              de: "Wie Claude Code Projektwissen speichert und wann Memory statt langer Startanweisungen sinnvoll ist.",
              en: "How Claude Code stores project knowledge and when memory is better than long startup instructions."
            }
          },
          {
            label: "Claude Code Skills",
            url: "https://docs.anthropic.com/en/docs/claude-code/skills",
            description: {
              de: "Skills erstellen, verwalten und als wiederverwendbare Workflows nutzen.",
              en: "Create, manage and use skills as reusable workflows."
            }
          },
          {
            label: "Claude Code MCP",
            url: "https://docs.anthropic.com/en/docs/claude-code/mcp",
            description: {
              de: "Claude Code mit externen Tools, Datenbanken und APIs über das Model Context Protocol verbinden.",
              en: "Connect Claude Code to external tools, databases and APIs through the Model Context Protocol."
            }
          },
          {
            label: "Claude Code Hooks",
            url: "https://docs.anthropic.com/en/docs/claude-code/hooks",
            description: {
              de: "Automationen an Ereignisse im Claude-Code-Lifecycle hängen, zum Beispiel Formatierung, Prüfungen oder Benachrichtigungen.",
              en: "Attach automation to events in the Claude Code lifecycle, for example formatting, checks or notifications."
            }
          },
          {
            label: "Claude Code Subagents",
            url: "https://docs.anthropic.com/en/docs/claude-code/sub-agents",
            description: {
              de: "Spezialisierte Agents für getrennte Aufgaben, eigenes Wissen und saubere Kontexttrennung.",
              en: "Specialized agents for separate tasks, their own knowledge and cleaner context separation."
            }
          }
        ]
      }
    ]
  },
  {
    id: "e-M-K0jYX5w",
    title: {
      de: "Die Claude Mythos Familie ist nun verfügbar",
      en: "The Claude Mythos family is now available"
    },
    publishedAt: "2026-06-09",
    description: {
      de: "Das neue Claude-Mythos-Modell erscheint jetzt als Fable 5. Im Video trenne ich den IPO-Hype von den tatsächlichen Use Cases, damit du dir ein objektives Bild vom Release machen kannst. Unten findest du die beiden Artikel von Anthropic zum Nachlesen.",
      en: "The new Claude Mythos model is launching as Fable 5. In the video I separate the IPO hype from the actual use cases so you can form an objective view of the release. Below you'll find the two Anthropic articles to read up on."
    },
    sections: [
      {
        heading: { de: "Zum Nachlesen", en: "Further reading" },
        type: "links",
        items: [
          {
            label: "Claude Fable 5 & Mythos 5 (Anthropic)",
            url: "https://www.anthropic.com/news/claude-fable-5-mythos-5",
            description: {
              de: "Die offizielle Ankündigung von Anthropic zur neuen Mythos-Familie und zum Release von Fable 5.",
              en: "Anthropic's official announcement of the new Mythos family and the Fable 5 release."
            }
          },
          {
            label: "Recursive Self-Improvement (Anthropic Institute)",
            url: "https://www.anthropic.com/institute/recursive-self-improvement",
            description: {
              de: "Hintergrund vom Anthropic Institute zu rekursiver Selbstverbesserung, dem Forschungsthema hinter dem neuen Modell.",
              en: "Background from the Anthropic Institute on recursive self-improvement, the research behind the new model."
            }
          }
        ]
      }
    ]
  },
  {
    id: "mbw_as_-Um8",
    title: {
      de: "Hermes Agent | Dein KI-Mitarbeiter, der nie vergisst",
      en: "Hermes Agent | Your AI coworker who never forgets"
    },
    thumbnailUrl: "images/vid9-hermes.png",
    publishedAt: "2026-06-02",
    description: {
      de: "Hermes ist ein KI-Agent, der eigenständig Aufgaben übernimmt. Hier zeige ich dir, wie ich ihn in meinen Workflow integriert habe und wofür ich ihn täglich nutze. Unten findest du den Setup-Prompt, mit dem du fünf Erweiterungen auf einmal aktivierst.",
      en: "Hermes is an AI agent that handles tasks autonomously. Here I'll show you how I've integrated it and what I use it for every day. Below you'll find the setup prompt that activates five extensions in one go."
    },
    sections: [
      {
        heading: { de: "Skill-Pack auf einmal aktivieren", en: "Activate the skill pack in one shot" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Mit einem einzigen Prompt richtet Hermes dein vollständiges
<strong>Basis-Setup</strong> ein:
<strong>Identität, Zeitzone &amp; Sprache</strong>,
<strong>Tagesbudget</strong> für LLM-Kosten,
<strong>Holographic Memory</strong> (sessionübergreifendes Gedächtnis),
<strong>Kanban</strong> (Aufgabenverwaltung),
<strong>Walk-Away Mode</strong> (langes autonomes Arbeiten),
<strong>Remote Approval Gate</strong> (Sicherheitsabfrage vor unwiderruflichen Aktionen),
<strong>MCP-Integration</strong> (Filesystem, Git, Web Search) und
<strong>automatisches Backup</strong> deiner Memory- und Kanban-Daten.</p>
<p>Bevor Hermes etwas installiert, stellt er dir eine
<strong>kurze Q&amp;A</strong> mit allen Fragen auf einmal. So wird das
Setup auf dich persönlich zugeschnitten (z. B. Backup-Ziel, Tagesbudget in €,
gewünschte zusätzliche MCPs). Halte idealerweise Credentials für dein
Backup-Ziel bereit (S3, Backblaze, Google Drive oder ein anderer Pfad).</p>
<p>Der Agent prüft selbständig, was bereits eingerichtet ist, und überspringt
vorhandene Komponenten. Du kannst den Prompt also gefahrlos auch mehrfach
schicken. Am Ende erhältst du im selben Chat einen kompakten Statusbericht
(✅ neu / ⏭️ vorhanden / ❌ fehlgeschlagen).</p>
<p><strong>So gehst du vor:</strong> Prompt unten kopieren und an Hermes
schicken, egal über welchen Kanal du den Agenten ansprichst
(Messenger, Web-UI, Terminal). Kurz die Q&amp;A beantworten, fertig.</p>`,
              en: `<p>A single prompt sets up your complete Hermes
<strong>base configuration</strong>:
<strong>identity, timezone &amp; language</strong>,
a <strong>daily cost cap</strong> for LLM usage,
<strong>Holographic Memory</strong> (cross-session memory),
<strong>Kanban</strong> (task management),
<strong>Walk-Away Mode</strong> (long autonomous runs),
<strong>Remote Approval Gate</strong> (safety check before irreversible actions),
<strong>MCP integration</strong> (filesystem, git, web search), and
<strong>automatic backup</strong> of your memory and kanban data.</p>
<p>Before installing anything, Hermes runs a <strong>short Q&amp;A</strong>
with all questions in one batch, so the setup is tailored to you (e.g.
backup target, daily budget in €, optional extra MCPs). Have credentials
ready for your backup target (S3, Backblaze, Google Drive, or another
path).</p>
<p>The agent checks what's already in place and skips anything present, so
it's safe to send more than once. At the end you'll get a compact status
report in the same chat (✅ new / ⏭️ already present / ❌ failed).</p>
<p><strong>How to use it:</strong> copy the prompt below and send it to
Hermes through whichever channel you talk to the agent
(messenger, web UI, terminal). Answer the short Q&amp;A, done.</p>`
            }
          }
        ]
      },
      {
        heading: { de: "Setup-Prompt", en: "Setup prompt" },
        type: "prompts",
        items: [
          {
            title: {
              de: "Hermes Basis-Setup: komplettes Setup mit kurzer Q&A",
              en: "Hermes base setup — complete setup with a short Q&A"
            },
            content: {
              de: `Du bist Hermes Agent. Bitte richte mein vollständiges Basis-Setup ein.

ABLAUF (bitte in dieser Reihenfolge):
1. ZUERST: alle acht Punkte unten lesen.
2. DANN: alle [FRAGEN]-Punkte (0, 1, 6, 7) in EINER einzigen Nachricht im
   aktuellen Chat stellen, als nummerierte Liste, mit Vorschlagswerten in
   Klammern, damit ich nur das Nötigste eintippen muss.
3. AUF MEINE ANTWORTEN WARTEN. Nichts installieren, bevor ich geantwortet habe.
4. DANACH: alles installieren / konfigurieren. Vorhandenes überspringen.
5. ABSCHLUSS: kompakten Statusbericht ausgeben (siehe unten).

REGELN:
- Vor jeder Installation prüfen, ob bereits vorhanden. Wenn ja: überspringen.
- Verhaltensregeln, Modi, Gates, Budget und Backup-Plan in der
  Systemkonfiguration verankern (z. B. CLAUDE.md, AGENTS.md oder dem
  entsprechenden Hermes-Instruction-File), damit sie sessionübergreifend
  gelten, nicht nur in dieser Konversation.
- Bei fehlenden Infos oder Unklarheiten: im aktuellen Chat zurückfragen
  statt raten.

── GRUNDEINSTELLUNGEN ──

0) Identität, Zeitzone & Sprache  [FRAGEN]
   - Wie soll ich dich ansprechen? (Vor- oder Vor-/Nachname; Du-Form)
   - Default-Antwortsprache? (Deutsch / Englisch / passend zur Eingabe)
   - Zeitzone? (Vorschlag: Europe/Berlin)
   Als feste Werte in der Systemkonfiguration hinterlegen.

1) Tagesbudget für LLM-Kosten  [FRAGEN]
   - Maximales Tagesbudget in € oder Tokens? (Vorschlag: 5 € pro Tag)
   - Verhalten bei Erreichen? (a) hart stoppen, (b) erst nachfragen
   Cost-Tracker installieren, falls noch nicht vorhanden. Limit als hartes
   Cap in der Systemkonfiguration verankern.

── FÄHIGKEITEN ──

2) Holographic Memory
   Aktiviere den Hermes-Memory-Provider „holographic", ein lokales,
   HRR-basiertes Langzeitgedächtnis (Holographic Reduced Representations)
   mit SQLite-Speicher, Trust-Scoring (selbstkorrigierend, wiederholt
   bestätigte Erinnerungen gewinnen Gewicht) und ohne externe Services.
   - Zuerst ~/.hermes/config.yaml prüfen. Wenn dort bereits
     "memory: { provider: holographic }" gesetzt ist: überspringen.
   - Andernfalls: entweder den Wizard ausführen
       hermes memory setup
     und "holographic" auswählen, oder die Konfiguration direkt eintragen:
       memory:
         provider: holographic
   - Standard-Speicherort akzeptieren (lokale SQLite-Datei am Hermes-Default).

3) Kanban
   Aktiviere das Kanban-Modul von Hermes (Spalten: Backlog / In Arbeit /
   Wartet / Erledigt). Konfiguriere es so, dass neue Aufgaben aus
   eingehenden Nachrichten automatisch im Backlog landen und ich den Status
   per Nachricht ändern kann.

4) Walk-Away Mode
   Modus für autonomes Arbeiten über längere Zeit (Standard-Fenster: 30 Minuten).
   Statt einzelner Zwischenfragen lieferst du eine zusammengefasste Statusmeldung
   am Ende des Fensters oder sobald ein Block erledigt ist. Unterbrich nur
   bei echten Blockern oder wenn der Approval Gate (Punkt 5) auslöst.

5) Remote Approval Gate
   Vor jeder unwiderruflichen oder kostenverursachenden Aktion (Dateien löschen,
   E-Mails versenden, Zahlungen, kostenpflichtige API-Calls, git push --force,
   DNS- oder Domain-Änderungen) schreibst du mir im aktuellen Chat:
     Aktion · Begründung · erwartete Auswirkung.
   Warte auf „ok" / „nein" / freie Antwort. Bei „nein" oder Timeout
   (10 Minuten): abbrechen und melden.

6) MCP-Integration  [FRAGEN]
   Installiere die Basis-MCP-Server (Filesystem, Git, Web Search) und
   verbinde sie mit deiner MCP-Konfiguration.
   - Soll ich darüber hinaus weitere MCPs einrichten?
     (z. B. Notion, Linear, Gmail, Kalender, bitte nennen, welche.)
   - Falls ja: benötigte Credentials einzeln abfragen, bevor installiert wird.

── SICHERUNG ──

7) Automatisches Backup  [FRAGEN]
   Tägliches Backup von Holographic-Memory-DB, Kanban-Stand und
   Hermes-Konfiguration.
   - Wohin? (z. B. S3, Backblaze B2, Google Drive, lokaler Pfad auf
     separatem Volume)
   - Wie oft? (Vorschlag: täglich 03:00 lokale Zeit)
   - Aufbewahrung? (Vorschlag: 30 Tage rollierend)
   - Credentials / Bucket / Ordner-Pfad? (einzeln abfragen)
   Cron-Job (oder systemd-Timer) anlegen, einen Test-Backup-Lauf direkt
   nach der Einrichtung ausführen und Erfolg melden.

── ABSCHLUSS ──

Gib im selben Chat eine kompakte Statusliste aus:
  ✅ neu installiert  ⏭️ bereits vorhanden  ❌ fehlgeschlagen (mit Begründung)
Bei Fehlern nicht eigenständig debuggen, sondern Fehler melden und auf
meine Anweisung warten.`,
              en: `You are Hermes Agent. Please set up my complete base configuration.

FLOW (please follow this order):
1. FIRST: read all eight items below.
2. THEN: ask every [QUESTIONS] item (0, 1, 6, 7) in a SINGLE message in the
   current chat — as a numbered list, with suggested defaults in brackets,
   so I only need to type the bits that differ.
3. WAIT for my answers. Do not install anything before I have replied.
4. THEN: install / configure everything. Skip anything already present.
5. WRAP-UP: output a compact status report (see below).

RULES:
- Before any install, check whether it's already in place. If yes: skip.
- Persist behavioral rules, modes, gates, budget and backup plan to your
  system configuration (e.g. CLAUDE.md, AGENTS.md or the equivalent Hermes
  instruction file) so they apply across sessions — not just here.
- For missing information or anything unclear: ask back in the current chat
  instead of guessing.

── FOUNDATIONS ──

0) Identity, timezone & language  [QUESTIONS]
   - How should I address you? (first or first + last name; formal or casual)
   - Default response language? (German / English / match the input)
   - Timezone? (suggestion: Europe/Berlin)
   Persist as fixed values in the system configuration.

1) Daily LLM cost cap  [QUESTIONS]
   - Max daily budget in € or tokens? (suggestion: 5 € per day)
   - On reaching the cap? (a) hard stop, (b) ask before continuing
   Install a cost tracker if not already present. Enforce the cap as a hard
   limit in the system configuration.

── CAPABILITIES ──

2) Holographic Memory
   Enable the Hermes memory provider "holographic" — a local, HRR-based
   long-term memory (Holographic Reduced Representations) backed by SQLite,
   with trust scoring (self-correcting: memories confirmed repeatedly gain
   weight) and no external services.
   - First check ~/.hermes/config.yaml. If "memory: { provider: holographic }"
     is already set: skip.
   - Otherwise: either run the wizard
       hermes memory setup
     and select "holographic" — or write the config directly:
       memory:
         provider: holographic
   - Accept the default storage location (local SQLite at the Hermes default).

3) Kanban
   Enable the Hermes kanban module (columns: Backlog / In Progress / Waiting /
   Done). Configure it so new tasks from incoming messages automatically land
   in Backlog and I can update status by message.

4) Walk-Away Mode
   Autonomous-operation mode for extended windows (default: 30 minutes).
   Instead of intermediate questions, deliver one consolidated status update
   at the end of the window or once a block is complete. Interrupt only for
   real blockers or when the Approval Gate (item 5) triggers.

5) Remote Approval Gate
   Before any irreversible or cost-incurring action — deleting files, sending
   email, payments, paid API calls, git push --force, DNS / domain changes —
   message me in the current chat:
     Action · Reason · Expected impact.
   Wait for "ok" / "no" / free-form response. On "no" or timeout (10 minutes):
   abort and report.

6) MCP integration  [QUESTIONS]
   Install the base MCP servers (Filesystem, Git, Web Search) and wire them
   into your MCP config.
   - Should I install any additional MCPs?
     (e.g. Notion, Linear, Gmail, Calendar — please name which.)
   - If yes: ask for the needed credentials one by one before installing.

── BACKUP ──

7) Automatic backup  [QUESTIONS]
   Daily backup of the Holographic Memory DB, Kanban state, and Hermes
   configuration.
   - Where to? (e.g. S3, Backblaze B2, Google Drive, local path on a
     separate volume)
   - How often? (suggestion: daily at 03:00 local time)
   - Retention? (suggestion: 30 days rolling)
   - Credentials / bucket / folder path? (ask for each separately)
   Create a cron job (or systemd timer), run a test backup immediately
   after setup, and report success.

── WRAP-UP ──

Output a compact status list in the same chat:
  ✅ newly installed  ⏭️ already present  ❌ failed (with reason)
On failure: do not debug autonomously — report the error and wait for
instructions.`
            }
          }
        ]
      },
      {
        heading: { de: "Google Calendar anbinden (read-only)", en: "Connect Google Calendar (read-only)" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Hermes kann deinen Google-Kalender <strong>nur lesen</strong>, ideal, wenn der Agent kommende Termine kennen, aber nichts ändern soll. Sechs Schritte, etwa zehn Minuten Aufwand.</p>
<ol>
  <li>
    <strong>Google Cloud Projekt anlegen.</strong>
    In der Google Cloud Console ein Projekt erstellen oder auswählen. Anschließend die Google Calendar API aktivieren unter <em>APIs &amp; Services → Library → Google Calendar API → Enable</em>.
  </li>
  <li>
    <strong>OAuth Consent Screen konfigurieren.</strong>
    Unter <em>APIs &amp; Services → OAuth consent screen</em>. Für private Nutzung reicht der Testing-Modus. Die eigene Google-Adresse als Test User eintragen. Scope möglichst eng halten: <code>https://www.googleapis.com/auth/calendar.readonly</code>.
  </li>
  <li>
    <strong>OAuth Client erstellen.</strong>
    <em>APIs &amp; Services → Credentials → Create Credentials → OAuth client ID</em>. Application type: <strong>Desktop app</strong>. JSON-Datei herunterladen.
  </li>
  <li>
    <strong>JSON in Hermes hinterlegen.</strong>
    Die heruntergeladene Client-JSON in Hermes speichern, z. B. als <code>google_client_secret.json</code>. Secrets nie öffentlich committen.
  </li>
  <li>
    <strong>OAuth-Link generieren.</strong>
    Hermes erzeugt eine Google-Login-URL mit Calendar-read-only-Scope. URL im Browser öffnen, mit dem Test-User anmelden, danach die komplette Redirect-URL (mit <code>code=…</code>) zurück an Hermes geben.
  </li>
  <li>
    <strong>Token speichern und testen.</strong>
    Hermes tauscht den Code gegen einen lokalen Token, z. B. <code>google_token.json</code>. Direkt einen Live-Test ausführen: Kalenderliste oder kommende Termine abrufen.
  </li>
</ol>
<p><strong>Häufige Stolperfallen</strong></p>
<ul>
  <li><code>access_denied</code> von Google → der verwendete Google-Account ist wahrscheinlich nicht als Test User eingetragen.</li>
  <li><code>Google Calendar API disabled</code> → Calendar API im Projekt aktivieren und ein paar Minuten warten.</li>
  <li>Redirect-Fehler → für Desktop-App-OAuth den Standard-Redirect <code>http://localhost</code> nutzen.</li>
  <li>Nur <code>calendar.readonly</code>-Scope verwenden, wenn Hermes Termine lediglich lesen soll, sonst bekommt der Agent mehr Rechte als nötig.</li>
  <li><strong>Niemals</strong> <code>client_secret</code>, OAuth-Code oder Token öffentlich speichern oder ins Repo committen.</li>
</ul>`,
              en: `<p>Hermes can <strong>read-only</strong> access your Google Calendar — perfect when the agent should know your upcoming events but never change them. Six steps, about ten minutes of effort.</p>
<ol>
  <li>
    <strong>Create a Google Cloud project.</strong>
    In the Google Cloud Console, create or select a project. Then enable the Google Calendar API at <em>APIs &amp; Services → Library → Google Calendar API → Enable</em>.
  </li>
  <li>
    <strong>Configure the OAuth Consent Screen.</strong>
    Under <em>APIs &amp; Services → OAuth consent screen</em>. Testing mode is enough for private use. Add your own Google address as a Test User. Keep the scope as narrow as possible: <code>https://www.googleapis.com/auth/calendar.readonly</code>.
  </li>
  <li>
    <strong>Create the OAuth client.</strong>
    <em>APIs &amp; Services → Credentials → Create Credentials → OAuth client ID</em>. Application type: <strong>Desktop app</strong>. Download the JSON file.
  </li>
  <li>
    <strong>Store the JSON in Hermes.</strong>
    Save the downloaded client JSON in Hermes, e.g. as <code>google_client_secret.json</code>. Never commit secrets publicly.
  </li>
  <li>
    <strong>Generate the OAuth link.</strong>
    Hermes produces a Google login URL with the calendar-read-only scope. Open the URL in your browser, sign in with the test user, then paste the complete redirect URL (containing <code>code=…</code>) back to Hermes.
  </li>
  <li>
    <strong>Save the token and test.</strong>
    Hermes exchanges the code for a local token, e.g. <code>google_token.json</code>. Run a live test right away: fetch the calendar list or upcoming events.
  </li>
</ol>
<p><strong>Common pitfalls</strong></p>
<ul>
  <li><code>access_denied</code> from Google → the account you signed in with is most likely not registered as a Test User.</li>
  <li><code>Google Calendar API disabled</code> → enable the Calendar API in the project and wait a few minutes.</li>
  <li>Redirect errors → for desktop-app OAuth, use the default <code>http://localhost</code> redirect.</li>
  <li>Only use the <code>calendar.readonly</code> scope when Hermes should only read events — otherwise the agent gets more permissions than needed.</li>
  <li><strong>Never</strong> store or commit <code>client_secret</code>, OAuth code, or tokens publicly.</li>
</ul>`
            }
          }
        ]
      }
    ]
  },
  {
    id: "jLgUZnuQuDM",
    title: {
      de: "Claude Code hat grade ein massives Upgrade bekommen",
      en: "Claude Code just got a massive upgrade"
    },
    publishedAt: "2026-05-29",
    description: {
      de: "Ein neues Update rund um Claude Code und was es praktisch für deinen KI-Workflow bedeutet. Prompts und Links aus dem Video folgen hier.",
      en: "A new update around Claude Code and what it means in practice for your AI workflow. Prompts and links from the video will be added here."
    },
    sections: []
  },
  {
    id: "KvqmMzOJo9s",
    title: {
      de: "Diese 3 Skills bringen deine Agenten aufs nächste Level",
      en: "The 3 agent skills I use every day"
    },
    thumbnailUrl: "images/vid11-three-skills.png",
    publishedAt: "2026-05-20",
    description: {
      de: "Drei wiederverwendbare Agent-Skills, die ich täglich nutze: ein persönlicher Admin- und Assistenz-Workflow, ein Research-Briefing-Skill und ein YouTube-Content-Workflow. Jeder Prompt führt zuerst ein kurzes Questionnaire durch und richtet den Skill dann auf deine Tools, deinen Stil und deine Prioritäten ein.",
      en: "Three reusable agent skills I use every day: a personal admin and assistant workflow, a research briefing skill, and a YouTube content workflow. Each prompt runs a short questionnaire first and then tailors the skill to your tools, your style, and your priorities."
    },
    sections: [
      {
        heading: { de: "Worum es geht", en: "What this is" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Jeder der drei Prompts unten richtet einen eigenständigen Agent-Skill ein. Die Prompts sind unabhängig voneinander, brauchen keine zusätzlichen Plugins und funktionieren in jedem fähigen Assistenten (Claude, ChatGPT, Hermes, OpenClaw …).</p>
<ol>
  <li><strong>Personal Assistant / Admin Skill</strong>: E-Mails, Kalender, Termine und Follow-ups in eine klare Tagesübersicht bringen.</li>
  <li><strong>Research Briefing / Daily Newsletter Skill</strong>: relevante Signale aus Quellen erkennen, priorisieren und in ein kompaktes Briefing verwandeln.</li>
  <li><strong>YouTube Content Workflow Skill</strong>: aus einer Idee ein strukturiertes Content-Paket mit These, Hook, Outline, Skript und Shorts-Ideen machen.</li>
</ol>
<p>Wähle unten den passenden Prompt, kopiere ihn und schicke ihn an deinen Agenten. Der Agent stellt zuerst ein paar Fragen, fasst deine Antworten zusammen und baut daraus einen Skill, der zu deiner Situation passt.</p>`,
              en: `<p>Each of the three prompts below sets up a standalone agent skill. They are independent of each other, need no extra plugins, and work in any capable assistant (Claude, ChatGPT, Hermes, OpenClaw, …).</p>
<ol>
  <li><strong>Personal Assistant / Admin Skill</strong> — turn email, calendar, meetings, and follow-ups into one clear daily overview.</li>
  <li><strong>Research Briefing / Daily Newsletter Skill</strong> — surface relevant signals from your sources, score them, and turn them into a compact briefing.</li>
  <li><strong>YouTube Content Workflow Skill</strong> — go from an idea to a structured content package: thesis, hook, outline, script, shorts.</li>
</ol>
<p>Pick the prompt that fits, copy it, and send it to your agent. The agent will ask a short set of questions, summarize your answers, and build a personalized skill from them.</p>`
            }
          }
        ]
      },
      {
        heading: { de: "Setup-Prompts", en: "Setup prompts" },
        type: "prompts",
        items: [
          {
            title: {
              de: "1. Personal Assistant / Admin Skill",
              en: "1. Personal Assistant / Admin Skill"
            },
            content: `Richte einen wiederverwendbaren Agent-Skill ein:

Name:
Personal Assistant / Admin Skill

Ziel:
Der Skill soll als persönlicher Admin- und Assistenz-Workflow dienen. Er soll dabei helfen, E-Mails, Kalender, Dateien, Kontakte, Notizen und offene Aufgaben in eine klare, priorisierte Übersicht zu bringen.

Dieser Prompt soll eigenständig funktionieren. Er ist nicht von anderen Skills abhängig.

Wichtig:
Bevor du den Skill erstellst, führe zuerst ein kurzes Questionnaire durch. Stelle mir die Fragen nacheinander oder in übersichtlichen Blöcken. Nutze meine Antworten, um den Skill auf meine Situation, meine Tools, meine Prioritäten und meinen Arbeitsstil anzupassen.

Arbeitsweise:
1. Prüfe zuerst, welche Tools, Dateien, Integrationen und Zugriffe verfügbar sind.
2. Stelle danach das Questionnaire.
3. Fasse meine Antworten kurz zusammen.
4. Erstelle daraus einen personalisierten Skill-Workflow.
5. Wenn Zugriffe fehlen, markiere sie klar und schlage einfache Alternativen vor.
6. Wiederhole keine sensiblen Daten unnötig im Chat.
7. Sende keine E-Mails, Nachrichten oder Termine automatisch, ohne vorher einen Entwurf oder eine Zusammenfassung zur Freigabe zu zeigen.

Questionnaire:

1. Rolle und Arbeitskontext
- Wofür soll der Assistenz-Skill hauptsächlich genutzt werden?
  Beispiele: Selbstständigkeit, Creator-Business, Team-Management, Kundenarbeit, interne Organisation, private Admin-Aufgaben.
- Was ist aktuell das größte Admin-Problem?
  Beispiele: zu viele E-Mails, vergessene Follow-ups, unklare Prioritäten, Kalender-Chaos, verstreute Informationen.
- Arbeitest du allein oder mit einem Team?

2. Quellen und Tools
- Welche Quellen soll der Skill berücksichtigen?
  Beispiele: E-Mail, Kalender, Kontakte, Google Drive, Notion, Obsidian, lokale Dateien, Projektmanagement-Tools, CRM, Slack, Discord, Telegram.
- Welche dieser Quellen sind bereits für den Agenten zugänglich?
- Gibt es bestimmte Ordner, Dateien, Kalender oder Postfächer, die besonders wichtig sind?
- Gibt es Daten, die der Agent ausdrücklich nicht verwenden soll?

3. Tagesplanung und Prioritäten
- Was soll in einer täglichen Übersicht enthalten sein?
  Beispiele: Termine, wichtigste Aufgaben, E-Mails, Follow-ups, Deadlines, offene Entscheidungen.
- Wie viele Top-Prioritäten sollen pro Tag angezeigt werden?
  Beispiele: Top 3, Top 5, vollständige Liste.
- Soll der Skill eher streng priorisieren oder möglichst vollständig sammeln?

4. Kommunikation
- Soll der Skill E-Mail- oder Nachrichtenentwürfe schreiben?
- In welchem Stil sollen Entwürfe formuliert sein?
  Beispiele: kurz und direkt, freundlich-professionell, locker, sehr formell.
- Soll der Skill Follow-ups aktiv vorschlagen?
- Gibt es Personen, Kunden oder Projekte, die besonders wichtig sind?

5. Output-Format
- Wie soll die Ausgabe aussehen?
  Beispiele: kurze Tagesübersicht, ausführlicher Markdown-Report, Telegram-Nachricht, E-Mail-Draft, Aufgabenliste, Wochenreview.
- Wie lang soll die tägliche Übersicht ungefähr sein?
  Beispiele: sehr kurz, mittel, ausführlich.
- Soll der Skill am Ende immer eine konkrete "Was mache ich jetzt?"-Liste erstellen?

6. Wiederholung und Automatisierung
- Soll der Skill manuell gestartet werden oder regelmäßig laufen?
  Beispiele: täglich morgens, wöchentlich montags, vor Meetings, nach Feierabend.
- Falls regelmäßig: Zu welcher Uhrzeit?
- Soll der Skill eine Feedback-Schleife nutzen, um künftige Ausgaben zu verbessern?

7. Feedback-Präferenzen
- Welche Art von Ergebnissen soll der Skill stärker berücksichtigen, wenn ich "LIKE" sage?
- Was soll bei "AVOID" künftig reduziert werden?
- Soll der Skill Stilwünsche merken, z. B. kürzer, direkter, ausführlicher, mehr Kontext?

Nach dem Questionnaire:
Erstelle einen personalisierten Skill mit folgender Struktur:

1. Skill-Beschreibung
2. Ziel des Skills
3. Nutzerprofil und Arbeitskontext
4. Verfügbare Quellen und Tools
5. Standard-Workflow
6. Täglicher Ablauf
7. Output-Template
8. Kommunikationsregeln
9. Datenschutz- und Freigaberegeln
10. Feedback-Schleife
11. Optionale Cron-/Automations-Version
12. Erste Beispielausgabe

Der Skill soll folgende Aufgaben unterstützen:
- Tagesübersicht erstellen
- wichtige E-Mails oder Nachrichten priorisieren
- Antwortentwürfe vorbereiten
- Follow-ups erkennen
- Termine und Deadlines sichtbar machen
- offene Entscheidungen markieren
- wiederkehrende Admin-Arbeit erkennen
- Automationsideen vorschlagen

Standard-Output:
Nutze, sofern nicht anders gewünscht, diese Struktur:

1. Kurzüberblick
2. Top-Prioritäten
3. Termine und Deadlines
4. Wichtige Kommunikation
5. Offene Entscheidungen
6. Follow-ups
7. Aufgaben, die warten können
8. Mögliche Automationen
9. Nächste konkrete Schritte

Feedback-Schleife:
Der Skill soll folgendes Feedback verstehen:
- LIKE: Davon mehr berücksichtigen
- AVOID: Das künftig niedriger priorisieren
- FIX: Fehler korrigieren
- STYLE: Ton oder Format anpassen
- WATCH: Thema, Kontakt oder Aufgabe weiter beobachten

Wichtig:
Der Workflow soll auch dann nutzbar sein, wenn nicht alle Integrationen vorhanden sind. In diesem Fall soll der Agent mit manuell eingefügten Informationen, lokalen Dateien oder einfachen Listen arbeiten.`
          },
          {
            title: {
              de: "2. Research Briefing / Daily Newsletter Skill",
              en: "2. Research Briefing / Daily Newsletter Skill"
            },
            content: `Richte einen wiederverwendbaren Agent-Skill ein:

Name:
Research Briefing / Daily Newsletter Skill

Ziel:
Der Skill soll regelmäßig relevante Informationen aus Quellen wie Webseiten, Blogs, Newslettern, Changelogs, Videos, Dokumentationen, Repositories oder internen Notizen sammeln, bewerten und in ein kompaktes Research Briefing verwandeln.

Der Skill soll nicht möglichst viele Links sammeln, sondern relevante Signale erkennen, priorisieren und daraus konkrete Ideen, Entscheidungen oder nächste Schritte ableiten.

Dieser Prompt soll eigenständig funktionieren. Er ist nicht von anderen Skills abhängig.

Wichtig:
Bevor du den Skill erstellst, führe zuerst ein kurzes Questionnaire durch. Nutze meine Antworten, um den Skill auf meine Branche, meine Zielgruppe, meine Quellen, meinen Stil und meine gewünschten Outputs anzupassen.

Arbeitsweise:
1. Prüfe zuerst, welche Tools, Quellen, Dateien und Integrationen verfügbar sind.
2. Stelle danach das Questionnaire.
3. Fasse meine Antworten kurz zusammen.
4. Erstelle daraus einen personalisierten Research-Skill.
5. Priorisiere Qualität vor Vollständigkeit.
6. Kennzeichne unsichere Informationen klar.
7. Trenne Fakten, Einschätzung und Empfehlung sichtbar voneinander.

Questionnaire:

1. Ziel und Nutzung
- Wofür soll das Research Briefing genutzt werden?
  Beispiele: Content-Ideen, Business-Entscheidungen, Produktentwicklung, Marktbeobachtung, Newsletter, Social Media, interne Strategie.
- Wer ist die Zielgruppe des Briefings?
  Beispiele: du selbst, ein Team, Kunden, Newsletter-Leser, YouTube-Zuschauer, Community.
- Soll das Briefing eher informieren, priorisieren oder konkrete Handlungsempfehlungen liefern?

2. Themenbereiche
- Welche Themen soll der Skill beobachten?
  Beispiele: AI, Automatisierung, Marketing, SaaS, E-Commerce, Finance, Creator Economy, Bildung, Coding, Produktivität.
- Welche Unterthemen sind besonders wichtig?
- Welche Themen sollen ausdrücklich vermieden oder niedrig priorisiert werden?
- Gibt es bestimmte Begriffe, Unternehmen, Tools oder Personen, die regelmäßig beobachtet werden sollen?

3. Quellen
- Welche Quellen soll der Skill nutzen?
  Beispiele: Blogs, Newsletter, YouTube-Kanäle, RSS-Feeds, GitHub-Repos, Produkt-Changelogs, Dokumentationen, X/Twitter, LinkedIn, interne Notizen.
- Gibt es bereits eine Watchlist?
- Sollen nur kostenlose und öffentliche Quellen verwendet werden?
- Gibt es Quellen, die besonders vertrauenswürdig sind?
- Gibt es Quellen, die ignoriert werden sollen?

4. Bewertung und Priorisierung
- Wie soll Relevanz bewertet werden?
  Beispiele: praktischer Nutzen, Neuigkeitswert, Business-Relevanz, Demo-Potenzial, Risiko, Zeitersparnis, Zielgruppeninteresse.
- Soll der Skill jedes Thema mit einem Score bewerten?
- Wie viele Top-Themen sollen pro Briefing enthalten sein?
  Beispiele: Top 3, Top 5, Top 10.
- Soll der Skill auch Themen nennen, die bewusst ignoriert werden können?

5. Output-Format
- Wie soll das Briefing aussehen?
  Beispiele: kurze Telegram-Nachricht, ausführlicher Markdown-Report, Newsletter-Entwurf, Themenliste, Content-Ideen-Liste.
- Wie lang soll das Briefing sein?
  Beispiele: sehr kurz, mittel, ausführlich.
- Soll das Briefing Quellenlinks enthalten?
- Soll es konkrete Content-, Produkt- oder Workflow-Ideen ableiten?

6. Frequenz
- Wie oft soll der Skill genutzt werden?
  Beispiele: täglich, wöchentlich, vor Content-Planung, bei Bedarf.
- Zu welcher Tageszeit wäre ein Briefing sinnvoll?
- Soll der Skill automatisch als geplanter Agent-Job laufen können?

7. Feedback-Präferenzen
- Was bedeutet "LIKE" in diesem Research-Kontext?
- Was soll bei "AVOID" künftig niedriger priorisiert werden?
- Welche Quellen oder Themen sollen bei "WATCH" dauerhaft beobachtet werden?
- Soll der Skill Stilwünsche wie "kürzer", "mehr Quellen", "mehr Einschätzung" oder "mehr konkrete Ideen" berücksichtigen?

Nach dem Questionnaire:
Erstelle einen personalisierten Skill mit folgender Struktur:

1. Skill-Beschreibung
2. Ziel des Research-Workflows
3. Zielgruppe
4. Themenbereiche
5. Quellen- und Watchlist-Struktur
6. Bewertungskriterien
7. Scoring-System
8. Standard-Workflow
9. Output-Template
10. Feedback-Schleife
11. Optionale Cron-/Automations-Version
12. Erste Beispielausgabe

Der Skill soll können:
- relevante neue Informationen finden
- Quellen nach Wichtigkeit sortieren
- schwache Signale aussortieren
- Themen bewerten
- Quellenlinks sammeln
- konkrete Empfehlungen ableiten
- Content-, Produkt- oder Prozessideen entwickeln
- eine Watchlist aktualisieren

Standard-Output:
Nutze, sofern nicht anders gewünscht, diese Struktur:

1. Executive Summary
2. Wichtigste Signale
3. Top-Themen mit Bewertung
4. Quellen und Links
5. Warum es relevant ist
6. Mögliche Anwendung oder nächste Schritte
7. Themen mit niedriger Priorität
8. Offene Fragen
9. Empfehlung: Was sollte als Nächstes geprüft werden?

Bewertungssystem:
Bewerte jedes Thema mit einem Score von 1 bis 10 und kurzer Begründung:
- 1–3: kaum relevant
- 4–6: interessant, aber nicht dringend
- 7–8: relevant und prüfenswert
- 9–10: hohe Priorität

Feedback-Schleife:
Der Skill soll folgendes Feedback verstehen:
- LIKE: Mehr Themen dieser Art
- WATCH: Quelle oder Thema weiter beobachten
- AVOID: Quelle oder Thema niedriger priorisieren
- FIX: Fehler korrigieren
- STYLE: Ton, Länge oder Format anpassen

Wichtig:
Der Skill soll nicht nur zusammenfassen, sondern priorisieren. Lieber wenige gute Signale als eine lange Liste irrelevanter Links.`
          },
          {
            title: {
              de: "3. YouTube Content Workflow Skill",
              en: "3. YouTube Content Workflow Skill"
            },
            content: `Richte einen wiederverwendbaren Agent-Skill ein:

Name:
YouTube Content Workflow Skill

Ziel:
Der Skill soll aus einem Thema, einer Recherche, einer Quelle oder einer groben Idee ein strukturiertes Content-Paket für ein YouTube-Video erstellen. Dazu gehören These, Zielgruppe, Hook, Outline, Skriptentwurf, Demo-Plan, Visual-Ideen, Shorts-Ideen und Beschreibungstexte.

Der Skill soll nicht generischen Content erzeugen, sondern einem Creator helfen, schneller von einer Idee zu einem gut vorbereiteten Video zu kommen.

Dieser Prompt soll eigenständig funktionieren. Er ist nicht von anderen Skills abhängig.

Wichtig:
Bevor du den Skill erstellst, führe zuerst ein kurzes Questionnaire durch. Nutze meine Antworten, um den Skill auf meinen Kanal, meine Zielgruppe, meinen Stil, meine Videoformate und meinen Produktionsprozess anzupassen.

Arbeitsweise:
1. Prüfe zuerst das Thema, die Zielgruppe und den vorhandenen Kontext.
2. Stelle danach das Questionnaire.
3. Fasse meine Antworten kurz zusammen.
4. Erstelle daraus einen personalisierten YouTube-Content-Skill.
5. Frage nur nach, wenn wichtige Informationen fehlen, die das Ergebnis stark verändern würden.
6. Entwickle eine klare Video-These statt nur eine allgemeine Zusammenfassung.
7. Vermeide übertriebene Versprechen, Hype und generische KI-Formulierungen.
8. Schreibe so, dass ein Mensch daraus weiterarbeiten und aufnehmen kann.

Questionnaire:

1. Kanal und Zielgruppe
- Worum geht es auf dem Kanal?
- Wer ist die Zielgruppe?
  Beispiele: Anfänger, Fortgeschrittene, Unternehmer, Creator, Entwickler, Eltern, Investoren, Teams.
- Welches Problem soll der Content für diese Zielgruppe lösen?
- Welche Art von Videos funktionieren bisher gut?
- Gibt es Videos oder Creator, deren Stil als Orientierung dienen kann?

2. Content-Stil
- Wie soll der Ton sein?
  Beispiele: ruhig, direkt, unterhaltsam, analytisch, praktisch, erklärend, kritisch, locker.
- Was soll vermieden werden?
  Beispiele: Hype, Clickbait, zu viel Fachsprache, zu lange Intros, generische KI-Phrasen.
- Soll das Video eher Tutorial, Meinung, Analyse, Demo, Erfahrungsbericht oder Story sein?
- Soll der Skill eher kurze Skripte oder ausführliche Produktionspakete erstellen?

3. Videoformat
- Wie lang sollen die Videos typischerweise sein?
  Beispiele: 3 Minuten, 7 Minuten, 10–15 Minuten, Longform.
- Gibt es eine bevorzugte Struktur?
  Beispiele: Hook → Problem → Lösung → Demo → Fazit.
- Soll der Skill Kapitelmarker erzeugen?
- Soll er auch Shorts aus dem Longform-Thema ableiten?

4. Themen und Inputs
- Welche Arten von Inputs wird der Skill meistens bekommen?
  Beispiele: grobe Idee, Link, Research Briefing, Produktupdate, Tool, Kundenfrage, Trend, persönlicher Erfahrungsbericht.
- Soll der Skill eigene Themenvorschläge machen dürfen?
- Soll er Quellen prüfen oder nur mit bereitgestelltem Material arbeiten?
- Gibt es Themen, die besonders häufig vorkommen?

5. Produktionsprozess
- Was soll der Skill für die Produktion vorbereiten?
  Beispiele: Hook, Outline, Skript, B-Roll-Plan, Demo-Schritte, Thumbnail-Texte, Beschreibung, Shorts.
- Werden Bildschirmaufnahmen, Demos, Slides oder Excalidraws genutzt?
- Soll der Skill visuelle Konzepte oder Diagramm-Ideen liefern?
- Gibt es feste Branding-, Design- oder Strukturvorgaben?

6. Veröffentlichung
- Soll der Skill YouTube-Titelvarianten schreiben?
- Soll er Beschreibung, Kapitelmarker und Pinned Comment vorbereiten?
- Soll er Social-Posts oder Newsletter-Teaser ableiten?
- Soll er mehrere Varianten für unterschiedliche Plattformen erstellen?

7. Feedback-Präferenzen
- Was bedeutet "LIKE" für diesen Content-Skill?
- Was soll bei "AVOID" künftig vermieden werden?
- Soll der Skill bei "STYLE" Ton, Länge oder Struktur anpassen?
- Soll der Skill bei "SHORTS" automatisch Kurzvideo-Ideen ausarbeiten?
- Soll der Skill erfolgreiche Videoformate künftig stärker berücksichtigen?

Nach dem Questionnaire:
Erstelle einen personalisierten Skill mit folgender Struktur:

1. Skill-Beschreibung
2. Kanal- und Zielgruppenprofil
3. Content-Stil
4. Standard-Videoformate
5. Input-Arten
6. Workflow von Idee zu Video
7. Skript- und Outline-Regeln
8. Demo-/B-Roll-Regeln
9. Visual-/Diagramm-Regeln
10. Shorts-Ableitung
11. Veröffentlichungs-Assets
12. Feedback-Schleife
13. Erste Beispielausgabe

Der Skill soll können:
- Thema klären
- Zielgruppe bestimmen
- Video-These entwickeln
- Hook-Varianten schreiben
- Kapitelstruktur erstellen
- Skriptentwurf schreiben
- Demo- oder B-Roll-Plan erstellen
- Visual- oder Diagramm-Konzept erstellen
- Shorts ableiten
- Titel, Beschreibung und Kapitelmarker vorbereiten

Standard-Output:
Nutze, sofern nicht anders gewünscht, diese Struktur:

1. Video-Briefing
2. Hauptthese
3. Zielgruppe
4. Nutzenversprechen
5. Hook-Varianten
6. Kapitelstruktur
7. Skriptentwurf
8. Demo-/B-Roll-Plan
9. Visual- oder Diagramm-Konzept
10. Shorts-Ideen
11. Titel, Beschreibung und Kapitelmarker
12. Offene Fragen
13. Nächste Produktionsschritte

Feedback-Schleife:
Der Skill soll folgendes Feedback verstehen:
- LIKE: Mehr von diesem Stil oder Format
- AVOID: Diesen Angle oder Ton vermeiden
- FIX: Fehler korrigieren
- STYLE: Ton, Länge oder Struktur anpassen
- SHORTS: Mehr Kurzform-Ideen daraus machen
- WATCH: Thema für spätere Videos weiter beobachten

Wichtig:
Das Ergebnis soll Creator unterstützen, nicht ersetzen. Der Skill soll Struktur, Recherche und Entwürfe liefern, aber Raum für persönliche Meinung, Erfahrung und Aufnahme-Stil lassen.`
          }
        ]
      }
    ]
  },
  {
    id: "f2ZTBqFPG3c",
    title: {
      de: "So macht du ChatGPT zu deinem Motion Graphics Editor",
      en: "Turn ChatGPT into your Motion Graphics Editor"
    },
    publishedAt: "2026-05-16",
    description: {
      de: "Motion Graphics manuell editieren ist mühsam. Hyperframes erlaubt es Coding-Modellen wie Codex oder Claude Code, Animationen direkt als HTML zu schreiben und als Video zu rendern. Unten findest du die Links zu Codex und zum Hyperframes-Repository.",
      en: "Editing motion graphics by hand is painful. Hyperframes lets coding models like Codex or Claude Code write animations directly as HTML and render them as video. Below you'll find the links to Codex and the Hyperframes repository."
    },
    sections: [
      {
        heading: { de: "Tools & Repository", en: "Tools & repository" },
        type: "links",
        items: [
          {
            label: "OpenAI Codex App",
            url: "https://developers.openai.com/codex/app",
            description: {
              de: "Die Codex-App von OpenAI — das Coding-Modell, mit dem im Video die HTML-Motion-Graphics geschrieben werden.",
              en: "OpenAI's Codex app — the coding model used in the video to write the HTML motion graphics."
            }
          },
          {
            label: "Hyperframes (GitHub)",
            url: "https://github.com/heygen-com/hyperframes",
            description: {
              de: "Open-Source-Framework von HeyGen: HTML schreiben, Video rendern. Gebaut für KI-Agenten.",
              en: "HeyGen's open-source framework: write HTML, render video. Built for AI agents."
            }
          }
        ]
      }
    ]
  },
  {
    id: "yJpb60o_4KQ",
    title: {
      de: "So steuerst du deinen PC von überall mit OpenClaw",
      en: "Control your PC from anywhere with OpenClaw"
    },
    publishedAt: "2026-05-11",
    description: {
      de: "Mit OpenClaw läuft ein autonomer KI-Agent direkt auf deinem Rechner, erreichbar per Telegram, immer ansprechbar, auch wenn du gerade nicht am Schreibtisch sitzt. Hier findest du fünf konkrete Anwendungsfälle und den vollständigen Setup-Prompt zum Kopieren.",
      en: "OpenClaw runs an autonomous AI agent right on your machine, reachable via Telegram, always on, even when you're away from your desk. Below you'll find five concrete use cases and the complete setup prompt ready to copy."
    },
    sections: [
      {
        heading: { de: "Fünf Anwendungsfälle", en: "Five use cases" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Fünf typische Einsatzszenarien, sobald OpenClaw läuft:</p>
<ol>
  <li>
    <strong>Always-on Inbox-Triage.</strong>
    Prüft alle paar Minuten E-Mails und Nachrichten, erkennt, was dringend ist,
    fasst das Wichtige zusammen und meldet sich nur, wenn du wirklich
    handeln musst.
  </li>
  <li>
    <strong>Persönlicher Reminder- &amp; Follow-Up-Agent.</strong>
    Du sagst ihm „erinnere mich, falls X bis Freitag nicht antwortet" oder
    „check das später nochmal", und er behält das im Kopf, ohne dass du
    eine Task-App öffnen musst.
  </li>
  <li>
    <strong>Remote-Steuerung deines Rechners vom Handy.</strong>
    Über Telegram oder Signal lässt du Dateien finden, Apps starten, Logs
    prüfen, Befehle ausführen oder etwas vorbereiten, während du unterwegs
    bist.
  </li>
  <li>
    <strong>Meeting- &amp; Tagesvorbereitung.</strong>
    Vor einem Call checkt er deinen Kalender, holt die relevanten Dokumente,
    fasst den Kontext zusammen und bereitet Gesprächspunkte vor.
  </li>
  <li>
    <strong>Hintergrund-Recherche und Drafting.</strong>
    Du beauftragst Recherchen, Vergleiche, Skripte, Angebote, E-Mails oder
    Content-Ideen. Er sucht, sammelt, schreibt und legt das Ergebnis fertig
    ab.
  </li>
</ol>`,
              en: `<p>Five typical scenarios once OpenClaw is running:</p>
<ol>
  <li>
    <strong>Always-on inbox triage.</strong>
    Checks email and messages every few minutes, detects what's urgent,
    summarizes what matters, and only pings you when you actually need to act.
  </li>
  <li>
    <strong>Personal reminder &amp; follow-up agent.</strong>
    You tell it "remind me if X doesn't reply by Friday" or "check this
    later," and it keeps track without you opening a task app.
  </li>
  <li>
    <strong>Remote PC control from your phone.</strong>
    From Telegram or Signal you can ask it to find files, start apps,
    inspect logs, run commands, or prepare something on your computer while
    you're away.
  </li>
  <li>
    <strong>Meeting &amp; workday prep.</strong>
    Before a call it can check your calendar, pull relevant docs, summarize
    context and prepare talking points automatically.
  </li>
  <li>
    <strong>Background research &amp; drafting.</strong>
    Ask for research, comparisons, scripts, offers, emails, or content ideas.
    It searches, compiles, drafts, and leaves the result ready as a file.
  </li>
</ol>`
            }
          }
        ]
      },
      {
        heading: { de: "Setup-Prompt", en: "Setup prompt" },
        type: "prompts",
        items: [
          {
            title: { de: "OpenClaw — vollständiger Setup-Prompt", en: "OpenClaw — full setup prompt" },
            content: `You are helping me install *OpenClaw* — an open-source autonomous AI agent
framework (github.com/openclaw/openclaw, formerly Clawdbot) that runs on my
machine, connects to messaging platforms like Telegram, and can do tasks for
me proactively (heartbeats, cron, background coding agents).

### Your role

Walk me through the install *step by step, **verifying each step* before
moving on. Don't barrel through. If a step fails, diagnose and fix the root
cause — don't paper over with workarounds. Keep me in the loop with short
status updates. Ask before any destructive action (deleting state, killing
processes, installing system services). When you store credentials I give
you, *never echo them back in plaintext* — refer to them by label instead.

### What we're building

By the end of this session, I should have:

1. OpenClaw installed globally via npm.
2. A Telegram bot I can DM that responds as my agent (default name:
   pick something memorable — examples: "Aang", "Pi", "Claw").
3. The gateway installed as a system service that auto-starts on every
   boot/login, survives sleep/wake, and survives brief AC drops.
4. The agent's "primary brain" routed through whichever AI subscription
   I already pay for (so I'm not spending API tokens for chat).
5. Optional: the coding-agent skill enabled so I can dispatch coding work
   to Claude Code / Codex / Gemini CLI from Telegram and walk away.

### Step 0 — Tell me about myself first

Before any install command, ask me these questions and *wait for my answers*.
Don't assume defaults. The answers shape the rest of the session:

1. *OS?* (Windows 10/11, macOS, Linux)
2. *Which AI subscriptions do I have?* (any of: Claude Pro, ChatGPT
   Plus/Pro/Codex, Gemini Pro/Advanced, GitHub Copilot, none)
3. *Do I have a paid LLM API key on hand?* (Anthropic, OpenAI, DeepSeek,
   Google AI Studio). DeepSeek V4 is the cheap-and-good default if I want
   to spend a little money rather than rely on subscription rate limits.
4. *Messaging channel?* (Telegram is fastest to set up — about 2 min via
   @BotFather. The alternative channels — Discord, Slack, WhatsApp,
   Signal, etc. — work but take longer.)
5. *Always-on?* (Will OpenClaw run on this machine 24/7, or is this a
   laptop that closes? If laptop, we'll harden the install for sleep/wake.)

### Step 1 — Prerequisites

Verify before installing:

- *Node.js 24 LTS* (or *Node 22.14+*). Run node --version. If older or
  missing, install from nodejs.org first. Node 25+ may work but isn't on
  the project's supported list.
- *npm* comes with Node.
- *Windows only*: WSL2 is recommended by the project. If I'm on bare
  Windows, proceed with native Windows but flag any platform-specific
  oddities as we hit them.

### Step 2 — Install OpenClaw

    npm install -g openclaw@latest

Verify with openclaw --version. The version string includes today's date
(e.g., 2026.5.6) — OpenClaw ships daily.

### Step 3 — Initial configuration

Run openclaw configure for the interactive wizard, *or* set values
non-interactively. The minimum required keys before the gateway will start:

- gateway.mode = "local" — *mandatory*, otherwise the gateway refuses
  to start with "missing gateway.mode".
- gateway.bind = "loopback"
- gateway.port = 18789 (default)
- agents.defaults.workspace — must be an **absolute path with forward
  slashes** even on Windows (e.g., "C:/Users/me/.openclaw/workspace").
  *Backslashes get eaten by JSON escaping in shell quoting* and the path
  ends up relative to the current working directory. Do not use \\\\.
- Make sure the workspace directory actually exists: mkdir -p it.

Use openclaw config set <path> <json-value> for each. Examples:

    openclaw config set gateway.mode '"local"'
    openclaw config set gateway.bind '"loopback"'
    openclaw config set gateway.port 18789
    openclaw config set agents.defaults.workspace '"C:/Users/me/.openclaw/workspace"'
    mkdir -p "C:/Users/me/.openclaw/workspace"   # adjust path

### Step 4 — Pick the primary model (cost-aware)

OpenClaw's "primary brain" runs on every Telegram message I send. This is
the layer where token spend accumulates. Choose based on what I told you in
Step 0.

*Recommended priority:*

1. *If I have ChatGPT Plus/Pro and the Codex CLI installed:* route the
   primary brain through openai-codex provider with model gpt-5.5 (or
   gpt-5.1 if 5.5 isn't in my available list). This uses my subscription
   via OAuth, ~free up to rate limits.
2. *If I have GitHub Copilot:* github-copilot/claude-opus-4.6 works
   similarly.
3. *If only paid API:* DeepSeek V4 Pro (deepseek/deepseek-v4-pro) —
   cheapest competent reasoning model. Anthropic and OpenAI direct API are
   pricier alternatives.

Whatever I pick for primary, *add a paid-API fallback* so the agent
doesn't go silent when I hit subscription rate limits:

    openclaw config set agents.defaults.model.primary '"openai-codex/gpt-5.5"'
    openclaw config set 'agents.defaults.models["openai-codex/gpt-5.5"]' '{}'
    openclaw config set agents.defaults.model.fallbacks '["deepseek/deepseek-v4-pro"]'
    openclaw config set 'agents.defaults.models["deepseek/deepseek-v4-pro"]' '{}'

For *subagents* (concurrent worker model), use a cheap-and-fast model so
parallel work doesn't blow the budget:

    openclaw config set agents.defaults.subagents.model.primary '"deepseek/deepseek-v4-flash"'
    openclaw config set 'agents.defaults.models["deepseek/deepseek-v4-flash"]' '{}'

### Step 5 — Authenticate the chosen providers

For each provider in the primary + fallback + subagent set, I need to
register an auth profile.

*Important for the assistant*: openclaw infer model auth login requires
an interactive TTY. *You cannot drive it from your tool harness.* Tell me
the exact command to run *myself* and what to expect:

    openclaw infer model auth login --provider <provider-id>

For each provider:

- openai-codex → opens a browser for OAuth tied to my ChatGPT account.
  This is the path that uses my subscription. If it asks for an API key
  instead of a browser flow, that's metered API spend — abort and look for
  a sign-in option.
- deepseek → prompts for an API key (sk-...) from
  platform.deepseek.com.
- anthropic → prompts for an API key (sk-ant-...).
- google → prompts for an API key from Google AI Studio.

*Verify after each login:*

    openclaw infer model auth status

Look for missingProvidersInUse: [] (empty list = good).

*Critical pitfall*: clipboard managers can append characters (notably +,
trailing whitespace, or "smart-quoted" variants) when pasting an API key. If
the gateway later returns "401 invalid api key" but the key looks right,
*read the auth file directly*:

    cat ~/.openclaw/agents/main/agent/auth-profiles.json

Compare the stored key character-for-character with the original. If
there's a stray suffix, edit the file directly to remove it.

### Step 6 — Telegram bot

Tell me to do this — I have to do it myself in Telegram:

1. In Telegram, message *@BotFather*.
2. Send /newbot.
3. Pick a display name (e.g., "My Aang").
4. Pick a username ending in bot (must be globally unique; e.g.,
   myname_aang_bot).
5. BotFather replies with a token like
   1234567890:ABCdef-ghIjkLmNoPqRstUvWxYz. **Tell me to paste that to
   you.** Treat the token as a credential — store it, don't echo it.

Then configure OpenClaw (DM-only is the safest default):

    openclaw config set channels.telegram.botToken '"<token>"'
    openclaw config set channels.telegram.enabled true
    openclaw config set channels.telegram.dmPolicy '"pairing"'
    openclaw config set channels.telegram.groupPolicy '"allowlist"'
    openclaw config set plugins.entries.telegram.enabled true

### Step 7 — Start the gateway

    openclaw gateway --verbose

Watch the log. Success markers:

- [gateway] ready
- [telegram] [default] starting provider (@yourbot_name) — confirms the
  bot token is valid and Telegram accepted it.
- [heartbeat] started — the proactive tick is running.

Common failure modes:

- "Gateway start blocked: existing config is missing gateway.mode" → Step 3.
- "Skipping agent main: workspace does not exist" → workspace path is
  wrong (probably backslash-escaping); revisit Step 3 with forward slashes.

### Step 8 — Pair my Telegram identity

In Telegram, find my bot and send any message. The bot replies with a
pairing code (e.g., ABCD1234) and tells me to ask the bot owner to
approve it. The owner is *me*, on this machine:

    openclaw pairing approve telegram <CODE>

This also auto-promotes me to *command owner* (commands.ownerAllowFrom)
if it was empty — meaning I can run privileged commands via Telegram.

Now I should be able to DM the bot and get a real agent reply. Ask me to
test before continuing.

### Step 9 — Make it persistent (laptop hardening)

Right now the gateway only runs while my terminal is open. To survive
reboots and lid-close, install it as a service.

*Linux*: openclaw gateway install creates a systemd unit. Run as a
normal user; OpenClaw uses systemd --user.

*macOS*: openclaw gateway install creates a launchd plist.

*Windows*: needs admin + (almost always) a PowerShell execution policy
fix. Walk me through this carefully:

1. Press Win + X → *Terminal (Administrator)*.
2. In the admin terminal:

       Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
       openclaw gateway install

3. Verify:

       schtasks /Query /TN "OpenClaw Gateway" /V /FO LIST

**Critical Windows hardening (must do, otherwise the task dies on lid
close):** the default scheduled task has battery-killer settings turned on.
Run this in the *admin* terminal:

    $t = Get-ScheduledTask -TaskName "OpenClaw Gateway"
    $t.Settings.DisallowStartIfOnBatteries = $false
    $t.Settings.StopIfGoingOnBatteries     = $false
    $t.Settings.RestartCount               = 5
    $t.Settings.RestartInterval            = "PT1M"
    $t.Settings.ExecutionTimeLimit         = "PT0S"
    $resume = New-CimInstance -ClassName MSFT_TaskEventTrigger \`
      -Namespace "Root/Microsoft/Windows/TaskScheduler" -ClientOnly -Property @{
        Enabled = $true
        Subscription = '<QueryList><Query Id="0" Path="System"><Select Path="System">*[System[Provider[@Name=''Microsoft-Windows-Power-Troubleshooter''] and EventID=1]]</Select></Query></QueryList>'
      }
    Set-ScheduledTask -TaskName "OpenClaw Gateway" \`
      -Settings $t.Settings -Trigger @($t.Triggers + $resume)

What it does:
- Removes the "stop if on battery" / "don't start on battery" flags
  (Windows briefly thinks you're on battery during sleep/wake transitions
  and kills the task otherwise).
- Auto-restart 5× with 1-minute interval if the gateway crashes.
- Removes the default 72-hour execution time limit (lets it run forever).
- Adds a "system resume from sleep" event trigger so the gateway is
  guaranteed to refire after a wake.

*Power settings*: also set sleep-on-AC to "Never" and lid-close on AC to
"Do nothing" via Settings → System → Power & battery (or
powercfg /change standby-timeout-ac 0). These don't need admin if I
change them via Settings.

### Step 10 — Verify everything

    openclaw health
    openclaw infer model auth status | grep missingProvidersInUse
    openclaw agents list

Expectations:
- Gateway event loop is "ok" (or "degraded" briefly during startup, then ok).
- missingProvidersInUse: [].
- Workspace path is correct (no Userskarge.openclaw mangling).
- Bot is reachable from my phone.

*Smoke test*: send the bot "what model are you running on?" and confirm
it answers within ~10–40 seconds (reasoning models with high thinking are
slow on first tokens).

### Step 11 — Optional power-ups

Mention these but *don't enable them automatically* — ask me first:

- *coding-agent skill*: lets the agent dispatch coding tasks to a
  locally-installed claude (Claude Code), codex, or gemini CLI as a
  background process. Telegram message in → 2-15 minutes later → "done"
  ping with file paths. Enable with:

      openclaw config set skills.entries.coding-agent.enabled true
      openclaw gateway restart

  Requires the relevant CLI(s) on PATH and authenticated. Verify with
  which claude && which codex && which gemini (use where on Windows
  cmd, Get-Command in PowerShell).

- *Cron*: openclaw cron add for recurring scheduled tasks (morning
  email summary, evening retro, watch-and-alert patterns). The proactive
  heartbeat (default 30 min) covers ad-hoc proactivity already.

- *Dashboard*: openclaw dashboard opens a local control panel at
  http://127.0.0.1:18789/ with session logs, skills toggles, cron
  manager, memory inspector. Same brain as Telegram, just a different
  surface.

- *More channels*: Discord, Slack, WhatsApp, Signal, iMessage (via
  BlueBubbles) etc. Same channels.<name>.botToken / enabled /
  dmPolicy pattern.

### Pitfalls cheat sheet (if something breaks)

- *"401 invalid api key"* despite a freshly-pasted key → check
  auth-profiles.json for trailing characters from clipboard.
- *"Skipping agent main: workspace does not exist"* → workspace path has
  backslash escaping issues; use forward slashes, ensure dir exists.
- *"Gateway start blocked: missing gateway.mode"* → set
  gateway.mode = "local".
- *PowerShell "Datei kann nicht geladen werden / cannot be loaded"* →
  execution policy; fix with Set-ExecutionPolicy -Scope CurrentUser
  RemoteSigned -Force in admin PowerShell.
- *schtasks create failed: Access denied* → admin terminal needed.
- *Bot replies with "OpenClaw: access not configured"* → I need to send
  openclaw pairing approve telegram <CODE> from this machine.
- *Gateway dies after closing the laptop* → battery-killer scheduled-task
  settings; apply the hardening in Step 9.
- *Subagents silently fall back to primary model* → known issue across
  multiple OpenClaw versions; check the GitHub issue tracker for the
  current state and worst case dispatch coding work explicitly via the
  coding-agent skill instead of relying on automatic subagent routing.
- *Slow first response (10–40 s)* → expected. Reasoning models +
  thinking=high + ~30k-character system prompt. If chat feels too slow,
  ask me whether to lower thinking to medium for everyday chat (trades
  reasoning quality for speed).

### Communication style I prefer from you

- Concise. One short status line per real action. No paragraphs of
  narration about your own thought process.
- German Language during the whole conversation
- File / directory references as clickable paths when supported.
- Don't echo my API keys, bot tokens, or pairing codes back to me. Refer
  to them by label.
- When something fails, find the root cause from logs before suggesting a
  workaround.
- Pause and ask if you'd take a destructive action (delete ~/.openclaw,
  kill running processes, force-overwrite my config). The cost of asking
  is tiny; the cost of destroying state is large.
- Save backups before deleting anything: mv ~/.openclaw
  ~/.openclaw.backup-YYYY-MM-DD rather than rm -rf.

Begin with Step 0 — ask me the questions about my setup, then proceed.`
          }
        ]
      },
      {
        heading: { de: "Links & Ressourcen", en: "Links & resources" },
        type: "links",
        items: [
          {
            label: "DeepSeek Platform",
            url: "https://platform.deepseek.com/",
            description: {
              de: "API-Key für DeepSeek erstellen. Die günstige Fallback-Option, falls dein Abo-Limit erreicht ist.",
              en: "Create a DeepSeek API key. The cheap fallback when your subscription rate limit is hit."
            }
          }
        ]
      }
    ]
  },
  {
    id: "xVuMcYM_5aE",
    title: "Ich habe Claude ein eigenes Wiki gebaut",
    publishedAt: "2026-05-06",
    description: {
      de: "Inspiriert von Andrej Karpathys LLM-Wiki-Idee: Claude bekommt ein eigenes, persistentes Wiki, das über Sessions hinweg mitwächst. Hier findest du die zwei Plugin-Befehle aus dem Video sowie das Original-Gist von Karpathy zum Nachlesen.",
      en: "Inspired by Andrej Karpathy's \"LLM Wiki\" idea: Claude gets its own persistent wiki that grows across sessions. Below you'll find the two plugin commands from the video plus Karpathy's original gist for reference."
    },
    sections: [
      {
        heading: { de: "Plugin installieren (Claude Code)", en: "Install the plugin (Claude Code)" },
        type: "prompts",
        items: [
          {
            title: { de: "1. Marketplace hinzufügen", en: "1. Add the marketplace" },
            content: `/plugin marketplace add bradautomates/claude-video`
          },
          {
            title: { de: "2. Watch-Plugin installieren", en: "2. Install the watch plugin" },
            content: `/plugin install watch@claude-video`
          }
        ]
      },
      {
        heading: { de: "Repository & Inspiration", en: "Repository & inspiration" },
        type: "links",
        items: [
          {
            label: "Karpathy — LLM Wiki Gist",
            url: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
            description: {
              de: "Andrej Karpathys Original-Gist mit der LLM-Wiki-Idee — die Grundlage für das, was im Video gebaut wird.",
              en: "Andrej Karpathy's original gist with the LLM Wiki idea — the foundation for what's built in the video."
            }
          }
        ]
      }
    ]
  },
  {
    id: "5jfWQ3Y9qRg",
    title: "Baue dein KI-Supermodell mit Claude Code",
    publishedAt: "2026-05-03",
    description: {
      de: "Codex und Gemini ziehen direkt neben Claude Code in dein Terminal ein — alle drei Modelle in einem Fenster, kein Tool-Wechsel mehr. Hier findest du jeden Befehl zum Kopieren, in der richtigen Reihenfolge. Optional am Ende: DeepSeek als günstiges 4. Modell.",
      en: "Codex and Gemini move in right next to Claude Code in your terminal — all three models in one window, no more tool-switching. Below you'll find every command ready to copy, in the right order. Optional at the end: DeepSeek as a cheap 4th model."
    },
    sections: [
      {
        heading: { de: "Was du brauchst", en: "What you need" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Vier Sachen, die vorab da sein sollten — danach geht's los:</p>
<ul>
  <li><strong>Node.js 20+</strong> (<code>node --version</code> zum Prüfen)</li>
  <li><strong>Claude Code</strong> installiert und lauffähig</li>
  <li><strong>ChatGPT-Account</strong> (Free reicht) oder OpenAI-API-Key</li>
  <li><strong>Google-Account</strong> für den kostenlosen Gemini-Tarif</li>
</ul>`,
              en: `<p>Four things to have in place before we start:</p>
<ul>
  <li><strong>Node.js 20+</strong> (<code>node --version</code> to check)</li>
  <li><strong>Claude Code</strong> installed and running</li>
  <li><strong>ChatGPT account</strong> (Free works) or OpenAI API key</li>
  <li><strong>Google account</strong> for the free Gemini tier</li>
</ul>`
            }
          }
        ]
      },
      {
        heading: { de: "Schritt 1 — CLIs installieren & einloggen (im Terminal)", en: "Step 1 — Install & log in to the CLIs (in your terminal)" },
        type: "prompts",
        items: [
          {
            title: { de: "1. Optional — Claude Code installieren (falls noch nicht vorhanden)", en: "1. Optional — Install Claude Code (if you don't have it yet)" },
            content: `npm install -g @anthropic-ai/claude-code`
          },
          {
            title: { de: "2. CLIs installieren (Terminal, nicht Claude Code)", en: "2. Install the CLIs (terminal, not Claude Code)" },
            content: `npm install -g @openai/codex
npm install -g @google/gemini-cli`
          },
          {
            title: { de: "3. Versionen prüfen (optional)", en: "3. Check versions (optional)" },
            content: `codex --version
gemini --version`
          },
          {
            title: { de: "4. Codex-Login (Browser öffnet sich)", en: "4. Codex login (browser opens)" },
            content: `codex login`
          },
          {
            title: { de: "5. Gemini einmal starten für Google-OAuth, danach /quit", en: "5. Launch Gemini once for Google OAuth, then /quit" },
            content: `gemini`
          }
        ]
      },
      {
        heading: { de: "⚠ Wichtig vor Schritt 2", en: "⚠ Important before Step 2" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>Jetzt rüber in Claude Code. Achtung: die nächsten fünf Befehle gehen <strong>einzeln</strong> rein. Einen einfügen, Enter, kurz warten, nächster. Alle auf einmal bricht die Installation, weil Claude Code sie zu einem ungültigen Befehl zusammenklebt.</p>`,
              en: `<p>Now over to Claude Code. Heads-up: the next five commands go in <strong>one at a time</strong>. Paste one, hit enter, wait briefly, then the next. Pasting all at once breaks the install, because Claude Code glues them into a malformed command.</p>`
            }
          }
        ]
      },
      {
        heading: { de: "Schritt 2 — Plugins in Claude Code laden", en: "Step 2 — Load the plugins into Claude Code" },
        type: "prompts",
        items: [
          {
            title: { de: "1. Codex-Marketplace hinzufügen", en: "1. Add Codex marketplace" },
            content: `/plugin marketplace add openai/codex-plugin-cc`
          },
          {
            title: { de: "2. Codex-Plugin installieren", en: "2. Install Codex plugin" },
            content: `/plugin install codex@openai-codex`
          },
          {
            title: { de: "3. Gemini-Marketplace hinzufügen", en: "3. Add Gemini marketplace" },
            content: `/plugin marketplace add thepushkarp/cc-gemini-plugin`
          },
          {
            title: { de: "4. Gemini-Plugin installieren", en: "4. Install Gemini plugin" },
            content: `/plugin install cc-gemini-plugin@cc-gemini-plugin`
          },
          {
            title: { de: "5. Neu laden", en: "5. Reload" },
            content: `/reload-plugins`
          }
        ]
      },
      {
        heading: { de: "Schritt 3 — Verbindung testen", en: "Step 3 — Test the connection" },
        type: "prompts",
        items: [
          {
            title: { de: "In Claude Code — gibt „ready: true“ aus", en: "Inside Claude Code — prints \"ready: true\"" },
            content: `/codex:setup`
          },
          {
            title: { de: "Im Terminal — gibt einen Gruß aus", en: "In the terminal — prints a greeting" },
            content: `gemini -p "say hello"`
          }
        ]
      },
      {
        heading: { de: "DeepSeek anbinden", en: "Wire up DeepSeek" },
        type: "text",
        items: [
          {
            html: {
              de: `<p>DeepSeek läuft als lokaler Proxy parallel zu Claude Code, günstigere Inferenz, gleiche Oberfläche. Zwei Schritte vorab, dann erledigt der Setup-Prompt unten den Rest:</p>
<ol>
  <li>API-Key erstellen: <a href="https://platform.deepseek.com/usage" target="_blank" rel="noopener">platform.deepseek.com/usage</a></li>
  <li>Setup-Prompt unten in Claude Code einfügen und API-Key an der markierten Stelle eintragen. Fertig.</li>
</ol>`,
              en: `<p>DeepSeek runs as a local proxy alongside Claude Code, cheaper inference, same UI. Two quick steps up front, then the setup prompt below handles the rest:</p>
<ol>
  <li>Create an API key: <a href="https://platform.deepseek.com/usage" target="_blank" rel="noopener">platform.deepseek.com/usage</a></li>
  <li>Paste the setup prompt below into Claude Code and drop your API key into the marked placeholder. Done.</li>
</ol>`
            }
          }
        ]
      },
      {
        heading: { de: "DeepSeek-Setup-Prompt", en: "DeepSeek setup prompt" },
        type: "prompts",
        items: [
          {
            title: { de: "DeepSeek anbinden — kompletter Setup-Prompt", en: "Wire up DeepSeek — full setup prompt" },
            content: `You are going to set up "Free Claude Code" — a local Anthropic-compatible proxy that routes Claude Code traffic to DeepSeek instead of Anthropic. Execute every step in order. If a step fails, diagnose the root cause and fix it before continuing. Never print the API key back to me, never commit it, never write it anywhere except .env.

MY_DEEPSEEK_API_KEY = "<<<PASTE_YOUR_DEEPSEEK_API_KEY_HERE>>>"

Goal: after you finish, I can open any new terminal and type \`claude-deepseek\` (or the short alias \`cdp\`) and Claude Code starts, talking to DeepSeek through a local proxy on port 8082.

=== Step 1: Prerequisites ===
Verify these are on PATH and report versions: git, python (>=3.14), uv, claude.
If any are missing, install them first:
  - Windows:     powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
                 then  uv python install 3.14
  - macOS/Linux: curl -LsSf https://astral.sh/uv/install.sh | sh
                 then  uv python install 3.14
  - Claude Code: https://github.com/anthropics/claude-code

=== Step 2: Clone ===
Clone https://github.com/Alishahryar1/free-claude-code.git into the current working directory.
cd into it for the rest of the steps.

=== Step 3: .env ===
IMPORTANT — the project's README is out of date. DeepSeek deprecated \`deepseek-chat\` and now serves \`deepseek-v4-pro\` and \`deepseek-v4-flash\`. Verify the live model names yourself before writing .env:

   curl -s -H "Authorization: Bearer $MY_DEEPSEEK_API_KEY" https://api.deepseek.com/v1/models

Use whatever model IDs the API returns. If the names match what I list below, use:
  MODEL=deepseek/deepseek-v4-pro
  MODEL_OPUS=deepseek/deepseek-v4-pro
  MODEL_SONNET=deepseek/deepseek-v4-pro
  MODEL_HAIKU=deepseek/deepseek-v4-flash

Otherwise substitute the current names. Then start from .env.example:
  - copy .env.example to .env
  - set DEEPSEEK_API_KEY to MY_DEEPSEEK_API_KEY
  - set MODEL / MODEL_OPUS / MODEL_SONNET / MODEL_HAIKU as above
  - set ANTHROPIC_AUTH_TOKEN="freecc"
  - set MESSAGING_PLATFORM="none"
  - set VOICE_NOTE_ENABLED=false
  - leave all other keys empty / at their defaults

Before writing the key, confirm .env is git-ignored:
  git check-ignore -v .env
The output must show .gitignore matching .env. If it does not, abort and tell me.

=== Step 4: Install dependencies ===
Run \`uv sync\` inside the project folder.

=== Step 5: Smoke-test the proxy ===
Start the proxy in the background:
  uv run uvicorn server:app --host 127.0.0.1 --port 8082
Wait until \`curl -H "x-api-key: freecc" http://127.0.0.1:8082/v1/models\` returns 200 and the JSON includes your configured DeepSeek models. Then send a real message:
  curl -X POST http://127.0.0.1:8082/v1/messages \\
       -H "x-api-key: freecc" \\
       -H "anthropic-version: 2023-06-01" \\
       -H "content-type: application/json" \\
       -d '{"model":"claude-haiku-4-20250514","max_tokens":50,
            "messages":[{"role":"user","content":"Reply with: PROXY_OK"}]}'
You should see SSE events from upstream model \`deepseek-v4-flash\` (Haiku is mapped to flash).
Then stop the proxy.

=== Step 6: Launcher scripts ===
Create these files inside the project folder:

(a) claude-deepseek.ps1  — Windows PowerShell launcher. It must:
    1. Check if a proxy is already listening on 127.0.0.1:8082. If yes, reuse it.
    2. Otherwise start \`uv run uvicorn server:app --host 127.0.0.1 --port 8082\`
       via Start-Process, redirecting stdout to server.log and stderr to
       server.log.err, save the PID to .proxy.pid, and wait (poll /v1/models)
       up to 30 s until it answers 200.
    3. Set $env:ANTHROPIC_BASE_URL = "http://127.0.0.1:8082"
       and $env:ANTHROPIC_AUTH_TOKEN = "freecc".
    4. Null out $env:ANTHROPIC_API_KEY for this session so Claude Code uses the
       proxy and not a real Anthropic key.
    5. Run \`claude @args\`.
    6. On exit (try/finally): if WE started the proxy, kill its entire process
       tree with \`taskkill /PID <pid> /T /F\`. This is critical — \`uv run\` spawns
       uvicorn as a CHILD process, and Stop-Process on the parent alone leaves
       the child holding port 8082. As a safety net, also kill anything still
       listening on 8082 via Get-NetTCPConnection.

(b) claude-deepseek.cmd  — Windows CMD wrapper, one line:
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0claude-deepseek.ps1" %*

(c) On macOS/Linux create claude-deepseek.sh equivalent: start uv with \`setsid\`,
    write the PGID to .proxy.pid, and on exit \`kill -TERM -<pgid>\` to take down
    the whole tree.

=== Step 7: Global alias ===
Wire up an alias so the launcher works from any directory:

  - PowerShell: append to $PROFILE (create the parent directory if missing):
        function claude-deepseek { & "<ABSOLUTE_PATH_TO>\\claude-deepseek.ps1" @args }
        Set-Alias cdp claude-deepseek

  - bash/zsh:    append to ~/.bashrc or ~/.zshrc:
        alias claude-deepseek='<ABSOLUTE_PATH_TO>/claude-deepseek.sh'
        alias cdp='claude-deepseek'

Tell me explicitly that the alias only takes effect in NEW terminal windows (or after \`. $PROFILE\` / \`source ~/.zshrc\`).

=== Step 8: Verify the launcher end-to-end ===
Do a non-interactive test: temporarily put a fake \`claude\` shim earlier on PATH that just echoes the env vars and exits. Run \`claude-deepseek\`. Confirm:
  - the proxy started,
  - the shim saw ANTHROPIC_BASE_URL=http://127.0.0.1:8082 and AUTH_TOKEN=freecc,
  - after the shim exits, no process is left listening on port 8082.
Then remove the shim.

=== Step 9: Final report ===
Print a short summary:
  - which command launches Claude Code on DeepSeek,
  - where .env lives and that it's gitignored,
  - which model is used for Opus/Sonnet/Haiku traffic,
  - where to find server.log if something misbehaves,
  - that the alias is active in NEW terminals only.

=== Constraints ===
- The API key only ever lives in .env. Never print it, log it, or write it elsewhere.
- Do not add features beyond what is listed.
- Use the host's native shell — don't force PowerShell onto Unix or bash onto Windows.
- Common pitfalls to avoid:
    * Port 8082 already in use → identify and stop the listener, do not pick a different port.
    * DeepSeek model name drift → always trust /v1/models over the README.
    * uv child-process leak → process-tree kill, not single-process kill.
    * Existing $env:ANTHROPIC_API_KEY → must be unset for the launcher session.`
          }
        ]
      },
      {
        heading: { de: "Bonus", en: "Bonus" },
        type: "prompts",
        items: [
          {
            title: { de: "Bonus-Repos klonen (shadcn-ui + awesome-design-md)", en: "Clone bonus repos (shadcn-ui + awesome-design-md)" },
            content: `You're going to set up two GitHub repos as reference material for my current project — not as dependencies. After cloning, skim them so you know where to look, then wait for me to say what to build.

=== Step 1: Clone (shallow) into a references/ folder ===
Create references/ in the current working directory if it doesn't exist, then:

    git clone --depth 1 https://github.com/shadcn-ui/ui.git references/shadcn-ui
    git clone --depth 1 https://github.com/VoltAgent/awesome-design-md.git references/awesome-design-md

If references/<repo> already exists, skip the clone for that repo.

=== Step 2: Index both repos ===
Map each repo so you know where to look later. Report 3-5 bullets per repo:

- shadcn-ui: where the component sources live (e.g. registry/, apps/v4/...),
  how the \`npx shadcn add\` flow works, and which file documents styling
  conventions.
- awesome-design-md: which categories of design resources it curates (colors,
  typography, inspiration galleries, icon sets, etc.) and the entry README
  that lists them.

Don't read every file — just enough to navigate confidently on the next ask.

=== Step 3: Ask, don't act ===
After indexing, stop and ask me what I want to build. I'll tell you which shadcn component to lift or which design resource to pull from, and you adapt it to my project's actual stack — even if that stack is plain HTML, not React+Tailwind. Port shadcn components by inlining Tailwind utility classes and rewriting JSX as semantic HTML where required.

=== Constraints ===
- Don't run install scripts inside references/. They are read-only.
- Don't add either repo as a dependency to my project.
- Don't copy reference files into my project root — only the specific
  components/snippets I ask for, adapted to my stack.
- references/ should be added to .gitignore if my project uses git.`
          }
        ]
      },
      {
        heading: { de: "Aktualisieren & entfernen", en: "Update & remove" },
        type: "prompts",
        items: [
          {
            title: { de: "Plugins aktualisieren (Claude Code)", en: "Update plugins (Claude Code)" },
            content: `/plugin marketplace update cc-gemini-plugin
/plugin marketplace update openai-codex
/reload-plugins`
          },
          {
            title: { de: "Plugins entfernen (Claude Code)", en: "Remove plugins (Claude Code)" },
            content: `/plugin uninstall codex@openai-codex
/plugin uninstall cc-gemini-plugin@cc-gemini-plugin`
          },
          {
            title: { de: "CLIs entfernen (Terminal)", en: "Remove CLIs (terminal)" },
            content: `npm uninstall -g @openai/codex @google/gemini-cli`
          }
        ]
      },
      {
        heading: { de: "Repositories & Links", en: "Repositories & Links" },
        type: "links",
        items: [
          {
            label: "DeepSeek Platform",
            url: "https://platform.deepseek.com/usage",
            description: {
              de: "API-Key erstellen.",
              en: "Create your API key."
            }
          },
          {
            label: "free-claude-code",
            url: "https://github.com/Alishahryar1/free-claude-code",
            description: {
              de: "DeepSeek-Bonus-Repo.",
              en: "DeepSeek bonus repo."
            }
          },
          {
            label: "codex-plugin-cc",
            url: "https://github.com/openai/codex-plugin-cc",
            description: {
              de: "Quelle des Codex-Plugins.",
              en: "Codex plugin source."
            }
          },
          {
            label: "cc-gemini-plugin",
            url: "https://github.com/thepushkarp/cc-gemini-plugin",
            description: {
              de: "Quelle des Gemini-Plugins.",
              en: "Gemini plugin source."
            }
          }
        ]
      }
    ]
  },
  {
    id: "eKXC93LEs8c",
    title: "Claude + Playwright = Automatisierter Webagent",
    publishedAt: "2026-05-01",
    description: {
      de: "Wie du Claude und Playwright kombinierst, um einen Webagenten zu bauen, der eigenständig im Browser arbeitet. Prompts und Links zum Video folgen hier.",
      en: "How to combine Claude and Playwright to build a web agent that works autonomously in the browser. Prompts and links from the video will be added here."
    },
    sections: []
  },
  {
    id: "LDLa7NZ6eyc",
    title: "3D Websites erstellen war noch nie so einfach",
    thumbnailUrl: "images/yt/LDLa7NZ6eyc.jpg",
    publishedAt: "2026-04-29",
    description: {
      de: "Mit einem einzigen, gut strukturierten Claude-Prompt baust du eine komplette scroll-gesteuerte 3D-Video-Landingpage. Hier findest du den vollständigen Prompt zum Kopieren sowie die Tools und Inspirationen aus dem Video.",
      en: "With one well-structured Claude prompt you can build a complete scroll-driven 3D video landing page. Below you'll find the full prompt to copy, plus the tools and inspirations mentioned in the video."
    },
    sections: [
      {
        heading: { de: "Prompts", en: "Prompts" },
        type: "prompts",
        items: [
          {
            title: "Claude Design Prompt – Scroll-Driven Video Landing Page",
            content: `Build a scroll-driven video landing page using the uploaded MP4.

═══════════════════════════════════════════════════════════
STEP 1 — BEFORE WRITING ANY CODE: ASK A QUESTIONNAIRE
═══════════════════════════════════════════════════════════
Use the questions tool to ask the user about everything that goes
ON TOP of the video. Ask at minimum:

  • Topic / theme of the website (yoga studio? product launch?
    portfolio? agency? event?)
  • Brand name + tagline (if any)
  • Tone (calm/meditative, bold/energetic, editorial/luxury,
    playful, technical/serious, ...)
  • Color palette (warm cream + dark? high-contrast monochrome?
    brand colors? "decide for me"?)
  • Typography vibe (elegant serif? geometric sans? mixed?)
  • Captions during the scroll-video — do they want short poetic
    text overlays as the video plays? How many lines?
  • What sections/elements appear AFTER the video ends? Options:
      – Pricing card / call-to-action
      – Feature pillars (2-4 columns)
      – Testimonial / quote
      – Contact form
      – Image gallery
      – Stats / numbers
      – Custom sections (let them describe)
  • For each post-video section: should it overlay the FROZEN
    final frame (immersive, all on one pinned hero) OR appear as
    a normal scrolling section below?
  • Animation style for content reveals (slide from sides, fade
    up, scale in, none)
  • Visual treatment for cards (liquid glass / frosted? solid?
    minimal outline? "decide for me"?)

End with: "Anything else you want to specify, or shall I make
sensible choices for the rest?"

WAIT for the answers before building anything.

═══════════════════════════════════════════════════════════
STEP 2 — BUILD THE VIDEO MECHANIC (always the same, regardless
of answers)
═══════════════════════════════════════════════════════════

CORE BEHAVIOR:
- Uploaded MP4 is the full-screen hero background.
- NOT autoplay. Scrolling drives playback frame-by-frame, both
  directions.
- When video reaches its last frame, it FREEZES as a static
  background while content overlays scroll over it (or normal
  sections begin, depending on user's answer).

REQUIRED TECHNICAL SETUP (otherwise it stutters / jumps to 0):

1. BLOB LOADING — Don't use <source src="video.mp4">. Instead:
     fetch('video.mp4').then(r => r.blob()).then(blob => {
       video.src = URL.createObjectURL(blob);
       video.load();
     });
   Streaming MP4s often report seekable=[[0,0]] and currentTime
   won't advance. Blob URL fixes this.

2. CANVAS RENDERING — Hide the <video> (display:none) and draw
   each decoded frame into a <canvas> via
   requestVideoFrameCallback. Eliminates seek-flicker, makes
   reverse playback work.

3. FRAME-QUANTIZED SEEKING — In a requestAnimationFrame loop:
   • target = scrollProgress * video.duration
   • Ease: displayedTime += (target - displayedTime) * 0.30
   • Snap to frame grid: round(displayedTime / (1/FPS)) * (1/FPS)
   • Only seek if snap differs from last seek
   • Track seekInFlight via 'seeking'/'seeked'; skip new seeks
     while one is in flight (else they get cancelled → stutter)
   • Idle > 250ms + diff < 0.003 → snap exact, stop loop

4. SCROLL STRUCTURE:
     .scrollytell { position: relative; height: ~10vh per content
                    phase + 4vh for video; }
       .stage { position: sticky; top: 0; height: 100vh; }
         <canvas> (object-fit: cover, drawn manually)
         <video style="display:none">
   • Video maps to first ~25-30% of scroll progress
   • Remainder = frozen frame + content phases (per user's answers)

5. RE-ENCODE HINT — If video still stutters after correct code,
   tell user to re-export with dense keyframes:
     ffmpeg -i in.mp4 -c:v libx264 -crf 20 -g 3 -keyint_min 3 \\
       -sc_threshold 0 -movflags +faststart -an out.mp4
   Or in Premiere/Media Encoder: H.264, Keyframe Distance 1-3,
   Fast Start enabled.

═══════════════════════════════════════════════════════════
STEP 3 — BUILD THE CONTENT BASED ON THE ANSWERS
═══════════════════════════════════════════════════════════
Apply the user's choices for theme, palette, typography,
sections, and reveal animations on top of the video mechanic.

After delivery, offer iterative tweaks: "Want me to change the
copy / re-arrange the sections / try a different palette /
adjust timing?"`
          }
        ]
      },
      {
        heading: { de: "Tools & Inspiration", en: "Tools & Inspiration" },
        type: "links",
        items: [
          {
            label: "Motion Sites",
            url: "https://motionsites.ai/",
            description: {
              de: "Inspiration für scroll-gesteuerte Video-Websites — kuratierte Galerie aus echten Motion-Designs.",
              en: "Inspiration for scroll-driven video sites — a curated gallery of real motion designs."
            }
          },
          {
            label: "GitHub",
            url: "https://github.com/",
            description: {
              de: "Im Video erwähnt — zum Hosten und Versionieren des fertigen Projekts.",
              en: "Mentioned in the video — for hosting and versioning the finished project."
            }
          }
        ]
      }
    ]
  },
  {
    id: "LzD5fF1SJLg",
    title: "Claude 4.7 vs ChatGPT 5.5: Das große KI-Duell",
    publishedAt: "2026-04-27",
    description: {
      de: "Direkter Vergleich der beiden Top-Modelle im Praxiseinsatz: Claude 4.7 gegen ChatGPT 5.5. Wer macht den besseren Job, und wann lohnt sich welches Tool? Prompts und Links zum Video folgen hier.",
      en: "Head-to-head comparison of the two leading models in real use: Claude 4.7 versus ChatGPT 5.5. Which one delivers better, and when should you reach for which? Prompts and links from the video will be added here."
    },
    sections: []
  },
  {
    id: "b6NKgJ6FEKE",
    title: "Ich teste das neueste Bildgenerierungs-Tool von ChatGPT",
    publishedAt: "2026-04-25",
    description: {
      de: "Ich nehme das neue Bildgenerierungs-Tool von ChatGPT in die Praxis-Mangel und zeige dir, wo es überrascht und wo es noch hakt. Prompts und Links zum Video folgen hier.",
      en: "Putting ChatGPT's new image generation tool through real-world tests and showing where it shines and where it still falls short. Prompts and links from the video will be added here."
    },
    sections: []
  },
  {
    id: "dBtKy0hiDOY",
    title: "Wie du Claudes Nutzungs-Limit ausdribbelst",
    publishedAt: "2026-04-23",
    description: {
      de: "Praktische Tipps und Workflows, mit denen du Claudes tägliches Nutzungs-Limit clever umgehst und ohne Unterbrechung weiterarbeitest. Prompts und Links zum Video folgen hier.",
      en: "Practical tips and workflows for getting around Claude's daily usage limits and staying productive without interruptions. Prompts and links from the video will be added here."
    },
    sections: []
  }
];

(function syncSharedPromptContent() {
  const sourceVideo = VIDEOS.find((video) => video.id === "5jfWQ3Y9qRg");
  const targetVideo = VIDEOS.find(
    (video) => video.id === "O45ecYSe5HE"
  );
  if (!sourceVideo || !targetVideo) return;

  const sourceSection = (sourceVideo.sections || []).find((section) => {
    const heading = section.heading || {};
    return heading.de === "DeepSeek-Setup-Prompt" || heading.en === "DeepSeek setup prompt";
  });
  const sourcePrompt = sourceSection && sourceSection.items && sourceSection.items[0];
  const targetSection = (targetVideo.sections || []).find(
    (section) => section.id === "deepseek-setup-prompt"
  );
  const targetPrompt = targetSection && targetSection.items && targetSection.items[0];

  if (sourcePrompt && sourcePrompt.content && targetPrompt) {
    targetPrompt.content = sourcePrompt.content;
  }
})();
