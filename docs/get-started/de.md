# Schnellstart auf Deutsch

## Einen Auftrag ausprobieren

1. Öffne das [Document Studio](https://abap-documents.github.io/app-document-studio/projects.html) und nutze ausschließlich Testdaten. Ändere Käufer und Auftragsnummer.
2. Trage jede Position in eine eigene Zeile ein, etwa `Pumpe;2;123.45`. Der Stückpreis ist netto in Euro. Bei 19 Prozent Umsatzsteuer ergibt diese Position 293,81 Euro brutto.
3. Wähle eine Nachricht aus dem Katalog. Mit **Save revision** speicherst du den Stand im Browser. Über **Export JSON** kannst du ihn auf einen anderen Rechner übertragen.
4. Wähle **Generate** und öffne die sechs Dateien. Das PDF ist eine Zusammenfassung. Die elektronische Rechnung liegt separat als XML vor. Adressen, Bankdaten und Datumsangaben sind Beispieldaten.
5. Öffne einen Editor im selben Tab. Die Übergabe ist einmalig und eine Minute gültig. Änderungen im Editor fließen nicht in den Auftrag zurück.

## In ABAP einsteigen

Wähle im [Installationsassistenten](https://abap-documents.github.io/#install) deinen Anwendungsfall. Installiere jedes Repository mit abapGit in ein eigenes Paket. Verwende für ältere Systeme durchgehend die passenden 702-Tags. Für Excel bleibt [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx) ein separates Projekt.

Die [Integrationsanleitung](./business) beschreibt die Schnittstellen. Die automatisierten Prüfungen ersetzen weder die Aktivierung im Zielsystem noch einen Testdruck oder eine fachliche Rechnungsprüfung.
