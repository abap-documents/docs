# Schnellstart auf Deutsch

## Einen Auftrag ausprobieren

1. Öffne das [Document Studio](https://abap-documents.github.io/app-document-studio/projects.html) und nutze ausschließlich Testdaten. Ändere Käufer und Auftragsnummer.
2. Trage jede Position in eine eigene Zeile ein, etwa `Pumpe;2;123.45`. Der Stückpreis ist netto in Euro. Bei 19 Prozent Umsatzsteuer ergibt diese Position 293,81 Euro brutto.
3. Wähle eine Nachricht aus dem Katalog. Mit **Save revision** speicherst du den Stand im Browser. Über **Export JSON** kannst du ihn auf einen anderen Rechner übertragen.
4. Wähle **Generate** und öffne die sechs Dateien. Das PDF ist eine Zusammenfassung. Die elektronische Rechnung liegt separat als XML vor. Adressen, Bankdaten und Datumsangaben sind Beispieldaten.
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
