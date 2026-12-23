# Schnellstart auf Deutsch

## Einen Auftrag ausprobieren

1. Öffne das [Document Studio](https://abap-documents.github.io/app-document-studio/projects.html) und nutze ausschließlich Testdaten. Ändere Käufer und Auftragsnummer.
2. Trage jede Position in eine eigene Zeile ein, etwa `Pumpe;2;123.45`. Der Stückpreis ist netto in Euro. Bei 19 Prozent Umsatzsteuer ergibt diese Position 293,81 Euro brutto.
3. Wähle eine Nachricht aus dem Katalog. Mit **Save revision** speicherst du den Stand im Browser. Über **Export JSON** kannst du ihn auf einen anderen Rechner übertragen.
4. Wähle **Invoice** und **Generate** und öffne die sechs Dateien. Das PDF ist eine Zusammenfassung. Die elektronische Rechnung liegt separat als XML vor. Adressen, Bankdaten und Datumsangaben sind Beispieldaten.
5. Öffne einen Editor im selben Tab. Die Übergabe ist einmalig und eine Minute gültig. Mit „Return snapshot to Studio“ übernimmst du ausgewählte Editorfelder. Speichere danach eine Revision. Die Auftragsdaten bleiben unabhängig vom Editorstand.

## In ABAP einsteigen

Wähle im [Installationsassistenten](https://abap-documents.github.io/#install) deinen Anwendungsfall. Installiere jedes Repository mit abapGit in ein eigenes Paket. Verwende für ältere Systeme durchgehend die passenden 702-Tags. Für Excel bleibt [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx) ein separates Projekt.

Die [Integrationsanleitung](./business) beschreibt die Schnittstellen. Die automatisierten Prüfungen ersetzen weder die Aktivierung im Zielsystem noch einen Testdruck oder eine fachliche Rechnungsprüfung.

## Vom Auftrag zum Versand

- Wähle im [Installationsassistenten](https://abap-documents.github.io/#install) die Zielversion. Halte die verwendeten Tags fest und aktiviere die Formatbibliotheken zuerst.
- Probiere einen Auftrag mit zwei Stück zu je 123,45 EUR. Bei 19 Prozent Umsatzsteuer ergeben sich 293,81 EUR brutto. Vergleiche XML, PDF und Positionen. Prüfe bei Scans die lokal erkannten Werte von Hand.
- Lade einen der [30 Musterbriefe](https://github.com/abap-documents/templates/tree/v0.3.0/letters) und vergleiche ihn mit der ausgefüllten PDF. Nutze für den Versand ohne Preisangaben den Lieferschein aus `packing_slip`.
- Für eine gemeinsame Freigabe betreibst du den [Teamdienst](https://github.com/abap-documents/app-document-studio/tree/main/team) hinter der eigenen Anmeldung. Die öffentliche Demo speichert keine serverseitigen Teamprojekte.
- Teste die Ausgabe zuerst mit einem lokalen Archiv. Nach einem Verbindungsabbruch prüfst du den Zustellstatus vor einem erneuten Versand. Echte SAP-Aktivierung und Druckfreigabe sind offen.

## Welche Funktion gehört wohin?

| Aufgabe | Einstieg | Grenze des Beispiels |
| --- | --- | --- |
| Word-Brief erstellen | [Word-Editor](https://abap-documents.github.io/app-docx-template-editor/) und Platzhalteranalyse | Bewahre die ursprüngliche DOCX-Datei separat auf. |
| PDF zusammenstellen | [PDF-Bibliothek](../abap-pdf/) und `assemble` | Prüfe Formulare, Signaturen und Barrierefreiheit separat. |
| Texte wiederverwenden | [Textbausteine](https://abap-documents.github.io/app-textblock-editor/) | Prüfe Sprache, Gültigkeit und Freigabe der eingebundenen Texte. |
| Rechnungen prüfen | [Positionsvergleich](https://abap-documents.github.io/app-einvoice-viewer/tools.html) | Prüfe erkannte Mengen und Beträge mit dem Original. |
| Etiketten drucken | [Raster und Serien](https://abap-documents.github.io/app-label-editor/tools.html) | Ein digitaler Scan ersetzt den Test am Drucker nicht. |
| Diagramme aus Excel übernehmen | [Diagrammwerkzeuge](https://abap-documents.github.io/app-chart-editor/tools.html) | Installiere für den ABAP-Import [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx) separat. |

## Zur vorherigen Version zurückkehren

Exportiere vor dem Wechsel das Projekt und notiere alle Tags. Stelle bei Problemen die zusammengehörigen Versionen wieder her. Gleiche offene Ausgabeaufträge vor einem erneuten Versand mit dem Empfänger ab.

## Angebot, Lieferung und Rechnung

1. Wähle im [Designstudio](https://abap-documents.github.io/app-branding-editor/) eine Farbpalette. Exportiere das Profil als JSON und lade es im Projekt unter **Designprofil laden**.
2. Erfasse `Pumpe;2;123.45;19;C62` und `Montage;1.5;85;19;HUR` in getrennten Zeilen. Der Bruttobetrag beträgt 445,54 EUR. Rabatte sind negativ, Frachtkosten positiv. Für beide gilt der Steuersatz der ersten Position.
3. Speichere das Angebot als Version. Wechsle zur Auftragsbestätigung. Lade das ZIP mit Etikett herunter. Der Lieferschein zeigt nur Mengen und Artikel. Für das XML wähle Rechnung oder Gutschrift.
4. Importiere die Datei order.json aus dem ZIP, um weiterzuarbeiten. Vergleiche die Versionen und stelle einzelne Felder oder gespeicherte Editorstände wieder her.
5. Die [deutschen Vorlagenpakete](https://github.com/abap-documents/templates/tree/main/packs) enthalten 25 Beispiele aus acht Bereichen. Für den lokalen Ausgabetest verwendet der [Vorschau-Worker](https://github.com/abap-documents/abap-output/blob/main/worker/preview.py) nur ein neues Verzeichnis. Er sendet keine E-Mail.

## Vom Angebot zur Mahnung

1. Öffne das [Angebot](https://abap-documents.github.io/app-document-studio/projects.html?template=quotation-ready) und wechsle auf Deutsch. Verwende ausschließlich Testdaten. Der Renderer ergänzt Beispieldaten einschließlich der Bankverbindung.
2. Gib Einzelpreise vor Rabatt ein. Die sechste Spalte enthält den Rabatt je Einheit in Belegwährung. Der Kopfrabatt gilt für die Steuergruppe der ersten Zeile. Für Teilmengen musst du ihn vorher aufteilen.
3. Erzeuge das Angebot und prüfe das Datum. Bei einem Angebot gilt das Fälligkeitsfeld als Gültigkeitsende. Wähle eine Auftragsbestätigung als Folgebeleg und vergib eine neue Nummer. Die lokale Historie bewahrt den Vorgänger.
4. Übernimm für eine Teillieferung beispielsweise den Anteil 1/2. Prüfe Restmengen selbst. Das Studio führt keinen Lagerbestand. Aus einer Lieferung kannst du eine Rechnung oder eine Retoure erstellen.
5. Prüfe vor dem Erstellen der Rechnung die Fälligkeit, den Verwendungszweck und den Bezug zur Bestellung. Übernimm für eine Zahlungserinnerung nur tatsächlich offene Beträge. Bei einer Mahnung kannst du die Stufe als Formularhinweis eintragen.
6. Wähle nach Rückkehr aus einem Editor den gewünschten Anhang. Der Inhalt erscheint als Text im HTML-Dokument und in einer eigenen Datei. Die Druckformulare im ZIP enthalten deutsche und englische Fassungen. Das zusätzliche Word-Anschreiben verwendet die Briefvorlage.
7. Entpacke die Ausgabe. Wähle die zu prüfenden Dateien unter „Exportierte Kopien vergleichen“. Das Studio vergleicht die gewählten Dateien mit der aktuellen Erzeugung. Speichere das Ergebnis als JSON oder über den Druckdialog als PDF. Eine neue Erzeugung ersetzt die Vergleichsdaten.

### Freigabe und Upgrade

Eine private Installation kann den Bearbeitungsstand zur Prüfung vorlegen. Erst eine zweite Rolle kann die Revision freigeben. Änderungen erfordern eine neue Prüfung. Das Manifest enthält für den passenden Projektstand die Revision und die Prüfsummen. Eine lokale ZIP-Datei ist kein verbindlicher Freigabenachweis.

Exportiere vor einem Upgrade die Projektdatei und öffne sie anschließend erneut. Vergleiche Beträge, Referenzen und Vorlagen. Prüfe bei alten Angeboten insbesondere die neu ausgewiesene Gültigkeit. Nutze für alle Pakete denselben Stand der [Versionsmatrix](https://github.com/abap-documents/integration-tests/blob/main/releases.json). Für Standard 7.02 gehören die passenden Tags mit dem Zusatz `-702` zusammen.

## Restmengen, Staffelpreise und Zahlungen

Eine Staffel wie `0=0,10=5,25=8` gewährt ab zehn Einheiten fünf Prozent und ab 25 Einheiten acht Prozent. Das Studio zieht zuerst den festen Stückrabatt ab, berechnet dann den Staffelpreis und rundet den Stückpreis auf Cent. Bei Teillieferungen gilt die Staffel der jeweils angezeigten Menge. Prüfe bei vereinbarten Auftragspreisen den Stückpreis vor dem Aufteilen.

Trage bei einer Teillieferung eine neue Nummer ein und wähle „Restlieferung anlegen“. Das Studio prüft Artikel, Einheit und die noch verfügbare Menge innerhalb des aktuellen Belegpfads. Bei parallel bearbeiteten Projekten muss das führende System die gebuchten Lieferungen zusammenführen.

Erfasse Zahlungen und verrechnete Gutschriften als positive Beträge in Belegwährung. Bei einem Guthaben stoppt die Ausgabe. Ein vollständig ausgeglichener Beleg kann keine Mahnung erzeugen. Das XML enthält die Summe der beiden Verrechnungen im Feld für bereits gezahlte Beträge. Prüfe vor dem Einsatz, ob dies zur vorgesehenen Rechnungsart passt.

## Layout und Originale

Eine feste Druckansicht wird zusätzlich als PDF, Word-Datei und HTML ausgegeben. Alle drei enthalten dieselben Seitenbilder. Die separat erzeugten Textdokumente bleiben durchsuchbar. Für das genaue Ergebnis eines Editors exportiere die Datei dort und wähle sie anschließend im Projekt unter „Editor-Originale“ aus. Die Dateien stehen unverändert im Ordner originals des ZIP-Archivs. Prüfe diese Dateien vor dem Öffnen. Sie sind nicht Teil einer Teamfreigabe.
