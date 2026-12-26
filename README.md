# New World Rulez – Zombie-Survival

**Version 0.7.0** · Zombie-Survival aus der Ich-Perspektive, direkt im Browser. Für Handy und PC, auf Deutsch, im Querformat (am Handy dreht sich das Spiel selbst).

**Spielen:** https://dokangok-lab.github.io/Etage14/

![U-Bahnhof Nordring bei Nacht](bild-1.jpg)

## Drei Spiele in einem

| | |
|---|---|
| **Überleben** | Du hältst den U-Bahnhof Nordring, so lange du kannst. Tagsüber plündern, Gitter flicken und Magazine füllen, ab 20 Uhr kommen sie über zwei Treppen und zwei Tunnel. Jede Nacht werden es mehr. Dein Rekord bleibt gespeichert. |
| **Etage 14** | Deine Wohnung im Hochhaus. Halte sieben Tage durch und hänge ein weißes Laken ins Fenster, dann holt dich der Hubschrauber. |
| **Schießstand** | Alle Waffen, Stahlscheiben von 6 bis 23 Meter, unbegrenzt Munition. |

## Waffen

- Dienstpistole, Maschinenpistole Wespe, Pumpflinte Keiler, Sturmgewehr Falk und Jagdgewehr Luchs mit Zielfernrohr. Alle Namen sind erfunden
- Nachladen von Hand: Magazin raus, Magazin rein, durchladen. Leere Magazine füllst du Patrone für Patrone. Wer es einfacher mag, stellt in den Einstellungen auf automatisch
- Eine Patrone bleibt im Lauf, angebrochene Magazine behältst du am Gürtel
- Das Fadenkreuz zeigt, wie weit der Schuss streut. Über das Visier triffst du genau, bist aber langsamer
- Gilt in allen drei Spielen. In Etage 14 liegen Pumpflinte und Jagdgewehr bei den Nachbarn

## Überleben im Bahnhof

- Vier Rollgitter, die du öffnen, vernageln und flicken kannst. Durch die Stäbe lässt sich schießen
- Halle, Kiosk, Bäckerei, Sicherheitsdienst, Technikraum, Lager, Personalraum, WC, Bahnsteig und ein abgestellter Zug zum Durchsuchen
- Morgens fällt ein Abwurf vor eines der Treppengitter: Patronen, Essen, Benzin und ab und zu eine Waffe
- Das Notstromaggregat braucht Benzin. Ohne Strom kein Licht und kein Wasser
- Bisse können bluten, dann hilft nur ein Verband

## Etage 14

- Drei Etagen mit eigener Wohnung, Nachbarwohnungen, Treppenhaus und Aufzug
- Möbel, die etwas tun: kochen, waschen, schlafen, lesen, fernsehen, Vorräte verstauen, zu Brettern zerlegen
- Am dritten Tag fallen Wasser und Strom aus, deshalb früh vorsorgen
- Wohnungstür verbarrikadieren, Leichen aus dem Fenster werfen, mit Mara aus 152 tauschen
- Leise bleiben: Hören sie nichts, ziehen sie ab. Radio, Wecker und Fleisch locken sie in einen anderen Raum

![Flur auf Etage 14](bild-2.jpg)

![Schießstand](bild-3.jpg)

## Steuerung

| | Handy | PC |
|---|---|---|
| Laufen | links ziehen, weit ziehen zum Rennen | `W` `A` `S` `D`, rennen mit `Shift` |
| Umsehen | rechts wischen | Maus |
| Benutzen | Knopf rechts | `E` |
| Schießen, schlagen | Knopf rechts, halten für Dauerfeuer | Klick oder `Leertaste` |
| Zielen | „Zielen“, noch einmal zum Senken | rechte Maustaste halten oder `C` |
| Nachladen | Knopf zeigt den nächsten Handgriff | `R` |
| Waffe wechseln | Knopf neben dem Zahnrad | `X` oder Mausrad |
| Verband | Knopf unten, wenn du verletzt bist | `3` |
| Rucksack | Knopf unten | `Tab` |
| Gegenstand hinstellen | im Rucksack wählen, dann zielen; drehen mit dem roten Knopf | `E` hinstellen, `R` oder Mausrad drehen, `Esc` abbrechen |
| Lampe | Knopf unten | `F` |
| Einstellungen, Hauptmenü | Zahnrad rechts | `P` |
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

Das Spiel lädt nichts von fremden Servern. Auf dem Gerät liegen nur die Spieldateien, deine Einstellungen und dein Rekord.

## Voraussetzungen

Ein Browser mit WebGL 2 (Safari ab 15, aktuelles Chrome, Edge oder Firefox). Auf langsamen Geräten senkt das Spiel Auflösung und Schatten von selbst.

## Quellen

- **Stimmen:** KI-Sprachausgabe mit Supertonic 3 von Supertone (Modell unter OpenRAIL-M). Alle Texte und Personen sind erfunden.
- **Musik:** für dieses Spiel geschrieben. Instrumente aus [tonejs-instruments](https://github.com/Makefully-Studios/tonejs-instruments) (N. Brosowsky u. a., [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), bearbeitet) und GeneralUser GS von S. Christian Collins.
- **Geräusche:** [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org), Freesound über FSD50K und SFX Kit by Wyzowl (alle CC0).
- **Umgebung:** Paket [sounds-for-focus](https://www.npmjs.com/package/sounds-for-focus) (MIT), bearbeitet.
- **Schrift:** Barlow und Barlow Condensed (SIL Open Font License 1.1).
