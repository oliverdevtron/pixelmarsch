# Pixelmarsch – Regressionstests

Voraussetzung für die Tests: Node.js. Das Spiel selbst benötigt weiterhin nur einen Browser.

```bash
node pixelmarsch-tests/regression.cjs
```

Das Testskript lädt die JavaScript-Logik aus der benachbarten HTML-Datei in eine isolierte Node-VM. DOM, Audio und `localStorage` werden für die Tests simuliert; der echte Browser-Spielstand wird nicht gelesen oder verändert. Geprüft werden u. a. Level 1, Level-2-Brücke einschließlich Nachläufern und der lange Fall bei 1×/4×, Fähigkeiten, Audio-Zustände, Speicherfehler und der Abschlussbildschirm. Die Tests ersetzen keinen vollständigen manuellen Browser- und Hörtest aller 15 Levels.
