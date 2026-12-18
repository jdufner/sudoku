---
id: OPL-0071
titel: Anzeige der nötigen Lösungsstrategien
status: offen
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0008-import-export.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-18
---

# OPL-0071: Anzeige der nötigen Lösungsstrategien

## Frage

1. Wo zeigt der `solver` die nötigen Lösungsstrategien eines Rätsels und die Anzahl ihrer Schritte?
2. Was steht dort, wenn der Grad unbekannt ist?

## Kontext

Der Grad steht in der Kopfzeile, für importierte Rätsel wird er im Hintergrund ermittelt ([REQ-0008](../../../wiki/requirements/req-0008-import-export.md)). Dabei fallen die Strategien schon an, werden aber nicht weitergegeben. Die Monatsdatei nennt sie für Tagesrätsel ([REQ-0020](../../../wiki/requirements/req-0020-monatliches-release.md)). Die Liste verrät etwas über den Lösungsweg.

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

Zu Frage 1:

- a) Einklappbarer Bereich „Lösungsstrategien“ in der Seitenleiste unter „Hilfe“, auf dem Handy im Reiter „Hilfe“; anfangs eingeklappt.
- b) Wie a), anfangs offen.
- c) Fenster beim Antippen des Grads in der Kopfzeile.

Zu Frage 2:

- a) Die Strategien bis zu der Stelle, an der es nicht weitergeht, mit Hinweis.
- b) Nichts außer „unbekannt“.

**Empfehlung:** 1a und 2a. Der Bereich passt zum übrigen Aufbau und verrät nichts ungefragt.
