# TikTok-Story-Video (Blocky-Story + Karaoke-Untertitel)

`story.mp4` ist fertig gerendert (1080x1920, 61 s, ohne Ton).

## Stimme hinzufügen (Pflicht, 2 Minuten)
1. Video in TikTok oder CapCut importieren.
2. Text unten per "Text-to-Speech" (englische Männerstimme) einsprechen lassen, oder selbst einsprechen.
3. Leise Hintergrundmusik drunter, fertig. Tempo: ca. 2,8 Wörter/Sekunde.

## Eigene Stories bauen
Texte, Farben und Figuren stehen in `src/data.ts`. Die Länge passt sich automatisch an.
```
npm install
npm run studio   # Vorschau
npm run render   # erzeugt out/story.mp4
```

## Sprechertext
Siehe `src/data.ts`, Feld `text` jeder Szene (Szene für Szene lesen).
