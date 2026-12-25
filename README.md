# Etage 14 – Zombie-Survival

**Version 0.6.0** · First-Person-Survival im Hochhaus, direkt im Browser. Für Handy und PC, auf Deutsch, im Querformat (am Handy dreht sich das Spiel selbst).

**Spielen:** https://dokangok-lab.github.io/Etage14/

![Flur auf Etage 14 mit Infizierten](bild-1.jpg)

Draußen heulen seit Stunden Sirenen. Du bist allein in deiner Wohnung im 14. Stock, und die Tür ist alles, was zwischen dir und dem Flur liegt. Halte sieben Tage durch und hänge ein weißes Laken ins Fenster, dann holt dich der Hubschrauber.

## Was drin ist

- Drei Etagen mit eigener Wohnung, Nachbarwohnungen, Treppenhaus und Aufzug
- Möbel, die etwas tun: kochen, waschen, schlafen, lesen, Vorräte verstauen, zu Brettern zerlegen
- Fernsehen vom Sofa oder Sessel mit drei Sendern: Zeichentrick, Lehrfilme, Nachrichten
- Am dritten Tag fallen Wasser und Strom aus, deshalb früh vorsorgen
- Wohnungstür verbarrikadieren: Stuhl unter die Klinke, Kommode, Regal oder Schrank davor, Bretter quer
- Leichen wegtragen und an jedem Fenster hinauswerfen, bevor sie stinken
- Leise bleiben: Hören sie nichts, ziehen sie ab. Radio, Wecker und Fleisch locken sie in einen anderen Raum
- Gegenstände frei hinstellen: Tisch, Theke, Fensterbrett, Bett oder Boden
- Pistole aus der Hüfte oder über das Leuchtpunktvisier: Das Fadenkreuz zeigt, wie weit der Schuss streut
- Mit Mara aus 152 tauschen
- Einstellungen: 30, 60 oder 120 Bilder pro Sekunde, FPS-Anzeige, Grafikstufe, Länge eines Spieltags
- Vier Hintergründe zur Wahl: Polizei, Küche, Handwerk, Sanitätsdienst

![Verbarrikadierte Wohnungstür](bild-3.jpg)

![Fernsehen vom Sofa](bild-2.jpg)

## Steuerung

| | Handy | PC |
|---|---|---|
| Laufen | links ziehen | `W` `A` `S` `D`, rennen mit `Shift` |
| Umsehen | rechts wischen | Maus |
| Benutzen | Knopf rechts | `E` |
| Schlagen, schießen | Knopf rechts | `Leertaste` |
| Mit der Pistole zielen | „Zielen“, noch einmal zum Senken | rechte Maustaste halten oder `C` |
| Rucksack | Knopf unten | `Tab` |
| Gegenstand hinstellen | im Rucksack wählen, dann zielen; drehen mit dem roten Knopf | `E` hinstellen, `R` oder Mausrad drehen, `Esc` abbrechen |
| Lampe | Knopf unten | `F` |
| Einstellungen | Zahnrad rechts | `P` |
| Musik an und aus | Einstellungen | `M` |

## Auf GitHub Pages stellen

1. Alle Dateien in den Hauptordner des Repositorys hochladen, ohne Unterordner.
2. Settings → Pages → Branch `main`, Ordner `/ (root)` wählen und speichern.
3. Nach ein bis zwei Minuten läuft das Spiel unter https://dokangok-lab.github.io/Etage14/.

Auf dem iPhone: Seite in Safari öffnen, Teilen, „Zum Home-Bildschirm“. Danach startet das Spiel wie eine App und läuft auch ohne Netz.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel: Oberfläche, Welt, Logik |
| `figuren.js` | Figuren und Hände, gepackt (1,2 MB) |
| `ton.js` | Stimmen, Musik, Geräusche (7,3 MB) |
| `schrift.css`, `schrift-lizenz.txt` | Schrift Barlow mit Lizenz |
| `sw.js` | Speichert das Spiel zum Spielen ohne Netz |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `favicon.svg` | Symbole und Angaben für den Home-Bildschirm |
| `bild-1.jpg` bis `bild-3.jpg` | Bilder für diese Seite |

Das Spiel lädt nichts von fremden Servern. Auf dem Gerät liegen nur die Spieldateien und die beiden Tonschalter.

## Voraussetzungen

Ein Browser mit WebGL 2 (Safari ab 15, aktuelles Chrome, Edge oder Firefox). Auf langsamen Geräten senkt das Spiel Auflösung und Schatten von selbst.

## Quellen

- **Stimmen:** KI-Sprachausgabe mit Supertonic 3 von Supertone (Modell unter OpenRAIL-M). Alle Texte und Personen sind erfunden.
- **Musik:** für dieses Spiel geschrieben. Instrumente aus [tonejs-instruments](https://github.com/Makefully-Studios/tonejs-instruments) (N. Brosowsky u. a., [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), bearbeitet) und GeneralUser GS von S. Christian Collins.
- **Geräusche:** [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org), Freesound über FSD50K und SFX Kit by Wyzowl (alle CC0).
- **Umgebung:** Paket [sounds-for-focus](https://www.npmjs.com/package/sounds-for-focus) (MIT), bearbeitet.
- **Schrift:** Barlow und Barlow Condensed (SIL Open Font License 1.1).
