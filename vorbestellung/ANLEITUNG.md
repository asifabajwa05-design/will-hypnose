# Vorbestellseite online stellen (GitHub Pages + Formspree)

## 1. Formspree (Anmeldungen per E-Mail erhalten)
1. Auf https://formspree.io kostenlos registrieren, "New Form" anlegen.
2. Die Formular-Adresse kopieren (sieht aus wie `https://formspree.io/f/abcdwxyz`).
3. In `vorbestellung/index.html` oben im Skript eintragen:
   `const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";`
4. Bei Formspree einmal ein Testformular absenden und die Bestätigungs-Mail klicken.

## 2. GitHub Pages einschalten
1. Diesen Branch in `main` übernehmen (Pull Request mergen).
2. Im Repo: Settings -> Pages -> Source: "Deploy from a branch", Branch `main`, Ordner `/ (root)`.
3. Nach ca. 1-2 Minuten erreichbar unter:
   https://asifabajwa05-design.github.io/will-hypnose/vorbestellung/

Hinweis: Das Repo enthält auch die Seite von Marco Willems (Index.html). Pages veröffentlicht das ganze Repo.
Wenn die Vorbestellseite getrennt laufen soll, besser ein eigenes neues Repo anlegen und den Inhalt von `vorbestellung/` dort hineinlegen.

## 3. Rechtliches
Impressum und Datenschutzerklärung auf der Seite ergänzen (Name/E-Mail werden gesammelt).
