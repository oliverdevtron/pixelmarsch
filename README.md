<p align="center"><img src="assets/banner.svg" alt="PIXELMARSCH – Die letzte Diskette" width="100%"></p>

<p align="center"><strong>Eine kleine Rettungsmission für alle, die noch wissen, wie sich ein Diskettenlaufwerk anhört.</strong></p>
<p align="center"><code>15 LEVEL</code> &nbsp; · &nbsp; <code>8 FÄHIGKEITEN</code> &nbsp; · &nbsp; <code>1 HTML-DATEI</code> &nbsp; · &nbsp; <code>KEINE INSTALLATION</code></p>

---

## Die Mission

Sie marschieren los. Du zeigst ihnen den Weg. Über Lücken, durch Wände und hoffentlich nicht direkt in den Abgrund.

**PIXELMARSCH — Die letzte Diskette** ist ein eigenständiges, von *Lemmings* inspiriertes Retro-Puzzlespiel für den Browser. Es verbindet winzige Pixelmarschierer mit einer Reise durch Bootsektor, Amiga-Höhlen und VGA-Ruinen — und ein bisschen Humor aus dem Amt für alberne Laufwege.

<p align="center"><img src="assets/screenshot.png" alt="Die Pixelmarsch-Spielkonsole im Bootsektor" width="100%"></p>

## Spiel starten

1. Das Repository über **Code → Download ZIP** herunterladen und entpacken.
2. **`PIXELMARSCH — Die letzte Diskette.html`** per Doppelklick in einem aktuellen Browser öffnen.
3. **Mission starten** drücken und die kleinen Pixel sicher zum Ausgang lotsen.

Das Spiel selbst braucht **keine Installation, keinen Server und keine Internetverbindung**. Browser aktivieren Audio normalerweise erst nach einer Benutzeraktion. Der Fortschritt wird, sofern der Browser es erlaubt, lokal im Browser gespeichert. Beim Wechsel von Browser, Gerät oder Datei-URL ist ein vorhandener Spielstand möglicherweise nicht verfügbar.

## Die Spielkonsole

| | |
|:--|:--|
| 🗺️ **15 Missionen** | Drei Kapitel: Bootsektor, Kristallhöhlen und VGA-Ruinen. |
| 🧰 **8 Fähigkeiten** | Stopper, Bauer, Basher, Miner, Buddler, Kletterer, Fallschirm und Bomber. |
| 🎵 **Chiptune & Effekte** | Prozedural erzeugtes Audio mit sanftem Toneinsatz, getrennten Schaltern und dreistufiger Gesamtlautstärke. |
| ⏩ **Tempo** | Normal, doppelt oder vierfach — falls das Diskettenlaufwerk nicht warten möchte. |
| 🚪 **Pixelausgabe** | Die Ausgabe neuer Marschierer unabhängig vom Spieltempo beschleunigen. |
| 💡 **Missionstipps** | Den Levelhinweis jederzeit erneut anzeigen; perfekte Rettungen erhalten eine kleine Auszeichnung. |
| 💾 **Fortschritt** | Levels werden freigeschaltet und lokal gespeichert, soweit verfügbar. |
| 🥚 **Überraschungen** | Ein paar kleine Retro-Geheimnisse. Die zuständige Behörde schweigt. |

## Steuerung

| Aktion | Bedienung |
|:--|:--|
| Fähigkeit auswählen | Schaltfläche anklicken oder **1–8** drücken |
| Fähigkeit zuweisen | Gewünschten Pixelmarschierer auf dem Spielfeld anklicken |
| Pause / Fortsetzen | **Leertaste** oder Pause-Schaltfläche |
| Level neu starten | **R** oder Neustart-Schaltfläche |
| Nächstes Level | **N** nach einem Erfolg oder die entsprechende Schaltfläche |
| Tempo wechseln | Tempo-Schaltfläche |
| Pixelausgabe beschleunigen | **AUSGABE**: 1×, 2× oder 4× |
| Lautstärke | **VOL**: 100 %, 70 % oder 40 %; Musik und Effekte bleiben separat schaltbar |
| Levelhinweis erneut anzeigen | **? TIPP** |

> **Tipp:** Die Fähigkeiten sind begrenzt. Ein guter Bauer hilft nicht nur sich selbst, sondern auch den Nachzüglern.

## Technik & Tests

Das Spiel besteht aus einer eigenständigen HTML-Datei mit CSS, JavaScript, Canvas und Web Audio. Fürs Spielen wird Node.js **nicht** benötigt.

Für die separaten, automatisierten Regressionstests mit installiertem Node.js im Repository-Ordner:

```bash
node pixelmarsch-tests/regression.cjs
```

Die Tests simulieren DOM, Audio und `localStorage` in einer isolierten Node-VM. Sie prüfen unter anderem Level 1, Brücken samt Nachläufern und lange Stürze bei verschiedenen Geschwindigkeiten, Audio-Schalter und Speicherfehler. Sie ersetzen keinen vollständigen manuellen Durchlauf aller Missionen oder einen akustischen Hörtest.

## Projektstatus

Spielbare Fassung mit laufender Weiterentwicklung. Die automatisierten Regressionstests sind vorhanden; ein erneuter vollständiger Browser-Durchlauf aller 15 Missionen steht noch aus. Fehlerberichte und konstruktive Ideen sind willkommen.

## Lizenz

Der Quelltext steht unter der [MIT-Lizenz](LICENSE). Du darfst ihn frei nutzen, verändern und weitergeben, solange der Lizenzhinweis erhalten bleibt.

Spielen kannst du Pixelmarsch auch direkt im Browser, in der Spielhalle auf [oliverwissmann.de](https://oliverwissmann.de/spielhalle/pixelmarsch/).

## Eine kleine Verbeugung

Ein Herzensprojekt für die Ära von C64, Amiga und frühen PCs, in gemeinsamer Arbeit mit lokalen und cloudbasierten KI-Modellen entstanden. Eigenständiges Fanprojekt, nicht offiziell mit den Rechteinhabern von *Lemmings* verbunden. Genannte Produkt- und Spielnamen gehören ihren jeweiligen Rechteinhabern.

---

<p align="center"><sub>MADE OF PIXELS, FRIENDSHIP &amp; FLOPPY DISKS<br>Bitte die Diskette vor dem Entfernen innerlich abmelden.</sub></p>
