"use strict";
module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "PDF unterschreiben ohne Ausdrucken (kostenlos & privat)",
    meta: "Unterschreiben Sie PDF-Verträge, Mietverträge und Formulare online ohne Drucker oder Scanner. Zeichnen oder tippen Sie lokal im Browser.",
    intro: "Ein PDF nur zum Unterschreiben auszudrucken und wieder einzuscannen verschwendet Papier, verschlechtert die Lesbarkeit und bremst Freigaben aus. Sie können in wenigen Sekunden eine saubere gezeichnete oder getippte Unterschrift direkt auf jede PDF-Seite setzen — ganz ohne Adobe Acrobat und ohne vertrauliche Verträge an fremde Server hochzuladen.",
    sections: [
      {
        h2: "Wann eine elektronische Unterschrift im PDF anerkannt wird",
        p: [
          "Für alltägliche geschäftliche und private Dokumente — Mietverträge, Vertraulichkeitsvereinbarungen (NDAs), Freelance-Verträge, Einverständniserklärungen und HR-Formulare — ist eine handschriftlich wirkende elektronische Signatur im PDF in der EU (einfache elektronische Signatur nach eIDAS), den USA (ESIGN Act), Großbritannien, Kanada und Australien weitgehend anerkannt.",
          "Nur spezielle Rechtsgeschäfte (wie notarielle Urkunden oder öffentliche Ausschreibungen mit kryptografischem Zertifikat) verlangen ein PKI-Zertifikat. Für fast alles andere reicht eine sauber platzierte Unterschrift direkt auf der Signaturlinie aus."
        ]
      },
      {
        h2: "Schritt für Schritt: PDF direkt im Browser unterschreiben",
        steps: [
          "Öffnen Sie das Quicktoolls-Tool PDF unterschreiben und ziehen Sie Ihre PDF-Datei in den Upload-Bereich (bis 50 MB, rein lokale Verarbeitung).",
          "Wählen Sie die genaue Seitenzahl der Unterschriftenzeile sowie Größe (Klein, Mittel oder Groß) und Position (Unten links, Unten mittig oder Unten rechts).",
          "Zeichnen Sie Ihre Unterschrift auf dem weißen Signaturfeld per Maus, Trackpad, Finger oder Stift — oder tippen Sie Ihren Namen für eine elegante Kursiv-Signatur ein. Bei Bedarf wechseln Sie zwischen schwarzer und blauer Tinte.",
          "Klicken Sie auf PDF unterschreiben & herunterladen. Das Tool beschneidet überflüssigen Weißraum, berücksichtigt gedrehte Seiten und speichert eine neue signierte Kopie, ohne das Original zu verändern."
        ]
      },
      {
        h2: "Gezeichnete vs. getippte vs. zertifikatsbasierte Signatur",
        table: {
          headers: ["Signaturtyp", "Beste Einsatzbereiche", "Datenschutz & Einrichtung", "Zertifikat nötig?"],
          rows: [
            ["Auf Canvas gezeichnet", "Verträge, Mietverträge, Schul- & HR-Formulare", "100 % im Browser, kein Upload", "Nein"],
            ["Kursiv getippter Text", "Schnelle Freigabe per Desktop-Tastatur", "100 % im Browser, barrierefrei", "Nein"],
            ["Zertifikatsbasiert (PKI)", "Behördenanträge, notarielle Urkunden", "Erfordert kostenpflichtigen Token/Smartcard", "Ja"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Einen 4-seitigen Mietvertrag unterschreiben",
        p: [
          "Angenommen, Ihr Vermieter mailt Ihnen einen 4-seitigen PDF-Mietvertrag mit dem Unterschriftsfeld unten rechts auf Seite 4. Statt einen Drucker zu suchen, öffnen Sie die Datei in PDF unterschreiben, stellen Seite 4, Unten rechts und Größe Mittel ein, zeichnen Ihre Unterschrift in blauer Tinte (optisch klar vom schwarzen Drucktext abgesetzt) und laden das fertige PDF direkt für die E-Mail-Antwort herunter."
        ]
      }
    ],
    faq: [
      ["Wird mein Vertrag beim Online-Unterschreiben auf einen Server hochgeladen?", "Nein. Quicktoolls bettet Ihre Unterschrift lokal im Browser über die integrierte PDF-Engine ein, sodass vertrauliche Verträge Ihr Gerät nie verlassen."],
      ["Kann ich ein PDF auch auf dem iPhone oder Android-Smartphone unterschreiben?", "Ja. Das Signaturfeld unterstützt Touch- und Stifteingaben in mobilen Browsern ganz ohne App-Installation."],
      ["Überschreibt das Unterschreiben meine ursprüngliche PDF-Datei?", "Nein. Ihr Browser lädt eine neue Datei mit der Endung -signed.pdf herunter und lässt das Original unangetastet."],
      ["Was passiert, wenn eine PDF-Seite quer gedreht ist?", "Das Tool liest Rotation und Crop-Box jeder Seite aus, sodass Ihre Unterschrift gerade und nicht seitlich gekippt erscheint."]
    ],
    conclusion: "Sparen Sie sich beim nächsten Formular Drucker und Scanner. Öffnen Sie das kostenlose Quicktoolls-Tool PDF unterschreiben, fügen Sie Ihre Signatur lokal hinzu und senden Sie in weniger als einer Minute ein gestochen scharfes PDF zurück."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Text aus gescanntem PDF kostenlos extrahieren (OCR)",
    meta: "Wandeln Sie gescannte PDF-Seiten und Fotos mit kostenloser Browser-OCR lokal in bearbeitbaren, kopierbaren Text um — ohne Cloud-Upload.",
    intro: "Wenn Sie schon einmal Text in einem gescannten PDF markieren wollten und merkten, dass die gesamte Seite nur ein flaches Bild ist, hilft optische Zeichenerkennung (OCR). Moderne Browser-OCR extrahiert bearbeitbaren Text aus gescannten PDFs und Dokumentfotos privat auf Ihrem Gerät — ganz ohne Cloud-API.",
    sections: [
      {
        h2: "Warum sich Text aus gescannten PDFs nicht kopieren lässt",
        p: [
          "PDFs gibt es in zwei Varianten: digital erzeugte PDFs (z. B. aus Word oder Google Docs exportiert, die echte Textzeichen enthalten) und bildbasierte PDFs (von Flachbettscannern oder Smartphone-Kameras, die nur Pixel speichern).",
          "Da bildbasierte PDFs keine Textebene besitzen, funktionieren weder Strg+F noch Kopieren und Einfügen. OCR analysiert Pixelformen, erkennt Zeilen sowie Buchstaben und gibt reinen Text aus, den Sie bearbeiten, zitieren oder übersetzen können."
        ]
      },
      {
        h2: "Schritt für Schritt: Text mit lokaler Browser-OCR auslesen",
        steps: [
          "Öffnen Sie Quicktoolls OCR PDF und wählen Sie Ihr gescanntes PDF (bis zu 10 Seiten, 20 MB) oder ein scharfes PNG-, JPG- oder WebP-Foto eines Dokuments.",
          "Wählen Sie die Hauptsprache des Dokuments (Englisch, Arabisch, Spanisch oder Hindi). Das passende Sprachmodell steigert die Erkennungsgenauigkeit enorm.",
          "Klicken Sie auf Text aus PDF extrahieren. Beim ersten Durchlauf lädt der Browser das lokale Sprachmodell direkt von Quicktoolls und führt Tesseract per WebAssembly auf Ihrem Gerät aus.",
          "Prüfen Sie den erkannten Text Seite für Seite und klicken Sie auf Kopieren oder TXT herunterladen, um eine bearbeitbare .txt-Datei zu speichern."
        ]
      },
      {
        h2: "Tipps für maximale OCR-Genauigkeit",
        table: {
          headers: ["Scan-Faktor", "Empfohlene Einstellung", "Warum es wichtig ist"],
          rows: [
            ["Auflösung", "200–300 DPI", "Kleiner Fließtext (9–10 pt) verschwimmt unter 150 DPI"],
            ["Licht & Kontrast", "Gleichmäßiges Licht, dunkler Text auf Weiß", "Schatten und Knicke erzeugen fehlerhafte Zeichen"],
            ["Ausrichtung", "Aufrecht (0°)", "Gedrehte Scans zuerst mit PDF drehen aufrichten"],
            ["Sprachmodell", "Passend zur Hauptschrift", "Verhindert Fehler bei Akzenten, Arabisch oder Devanagari"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Positionen aus einer gescannten Rechnung übernehmen",
        p: [
          "Statt eine 3-seitige gescannte Geräterechnung mühsam in eine Tabelle abzutippen, lassen Sie sie durch OCR PDF laufen. In Sekunden erhalten Sie sauber getrennte Seitenblöcke zum Einfügen in Excel, Notion oder Word — und liegt der Scan quer, drehen Sie ihn vorab mit PDF-Seiten drehen für eine präzisere Zeilenerkennung."
        ]
      }
    ],
    faq: [
      ["Werden meine gescannten Dokumente an einen externen OCR-Server gesendet?", "Nein. Sowohl das PDF-Rendering als auch Tesseract OCR laufen per WebAssembly vollständig lokal in Ihrem Browser-Tab."],
      ["Kann ich OCR auch auf ein normales JPG- oder PNG-Foto anwenden?", "Ja. Das Tool akzeptiert neben PDF-Dateien direkt auch PNG-, JPG- und WebP-Bilder."],
      ["Warum erkennt OCR handschriftliche Notizen manchmal fehlerhaft?", "Tesseract-LSTM-Modelle sind vor allem auf Druckschriften trainiert; saubere Druckbuchstaben gelingen meist ordentlich, während Schreibschrift in der Regel manuell nachkorrigiert werden muss."],
      ["Erstellt das Tool ein durchsuchbares PDF oder bearbeitbaren Text?", "Es erzeugt sauberen, bearbeitbaren Klartext, den Sie kopieren oder als .txt-Datei herunterladen können."]
    ],
    conclusion: "Schluss mit dem Abtippen gescannter Seiten. Nutzen Sie das kostenlose Quicktoolls-Tool OCR PDF, um bearbeitbaren Text privat direkt im Browser auszulesen."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "PDF-Metadaten vor dem Teilen sicher entfernen",
    meta: "Entfernen Sie versteckte Autorennamen, Software-Tags, Zeitstempel und XMP-Metadaten lokal im Browser aus jedem PDF, bevor Sie es teilen.",
    intro: "Jedes aus Word, macOS Vorschau oder Adobe InDesign exportierte PDF trägt im Hintergrund versteckte Metadaten mit sich: Ihren vollständigen Namen, Firmenbenutzernamen, die verwendete Software, Erstellungszeitpunkte und eingebettete XML-Streams (XMP). Vor einer anonymen Bewerbung, einem Angebot oder einem öffentlichen Bericht entfernen Sie diese Spuren in Sekunden.",
    sections: [
      {
        h2: "Welche versteckten Metadaten stecken in einem PDF?",
        p: [
          "PDFs speichern Dokumenteigenschaften an zwei Stellen: im klassischen Info-Dictionary (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) sowie in modernen XML-basierten XMP-/Metadata-Streams im Dokumentkatalog oder auf einzelnen Seiten.",
          "Viele einfache Online-Tools leeren nur das Info-Dictionary — oder tragen sogar den eigenen Website-Namen bei Creator und Producer ein — und lassen XMP-Streams unberührt. Eine gründliche Bereinigung löscht sowohl Info-Einträge als auch XMP-Streams, ohne neue Ersatz-Tags zu schreiben."
        ]
      },
      {
        h2: "Schritt für Schritt: PDF-Metadaten privat bereinigen",
        steps: [
          "Öffnen Sie Quicktoolls PDF-Metadaten entfernen und wählen oder ziehen Sie Ihre PDF-Datei hinein.",
          "Klicken Sie auf PDF-Metadaten entfernen. Das Tool prüft Info-Dictionary und XMP-Streams lokal in Ihrem Browser.",
          "Laden Sie die bereinigte Kopie (-metadata-clean.pdf) herunter und prüfen Sie die Übersicht der gelöschten Felder.",
          "Öffnen Sie das bereinigte PDF in Adobe Reader, Chrome oder Vorschau und drücken Sie Strg+D (Cmd+D am Mac), um zu bestätigen, dass die Dokumenteigenschaften leer sind."
        ]
      },
      {
        h2: "Was die Metadaten-Bereinigung entfernt — und was bleibt",
        table: {
          headers: ["Datenelement", "Entfernt?", "Hinweis"],
          rows: [
            ["Autor, Titel, Betreff, Stichwörter", "Ja", "Aus dem Info-Dictionary gelöscht"],
            ["Ersteller, Producer & Zeitstempel", "Ja", "Mit updateMetadata: false gespeichert"],
            ["XMP /Metadata XML-Streams", "Ja", "Aus Katalog und Seiten entfernt"],
            ["Sichtbarer Text, Kopfzeilen, Bilder", "Nein", "Erfordert manuelle Bearbeitung oder Schwärzung"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Anonyme Facharbeit oder Ausschreibung einreichen",
        p: [
          "Bei doppelt verblindeten Peer-Reviews oder öffentlichen Vergabeverfahren werden Dateien oft ausgeschlossen, wenn Autor oder Organisation in den Dokumenteigenschaften sichtbar sind. Ein Durchlauf durch PDF-Metadaten entfernen tilgt Benutzernamen und Software-Spuren zuverlässig, während das Layout jeder Seite unverändert bleibt."
        ]
      }
    ],
    faq: [
      ["Verändert das Entfernen der Metadaten das Aussehen oder den Druck des PDFs?", "Nein. Sichtbarer Seiteninhalt, Schriftarten und Layout bleiben identisch; entfernt werden ausschließlich versteckte Eigenschafts-Dictionaries und XMP-Streams."],
      ["Trägt Quicktoolls seinen eigenen Namen als PDF-Producer ein?", "Nein. Die Datei wird mit deaktivierter Metadaten-Aktualisierung gespeichert, sodass weder Creator noch Producer oder Zeitstempel neu geschrieben werden."],
      ["Ist das Entfernen von Metadaten dasselbe wie das Schwärzen sensibler Texte?", "Nein. Es löscht nur versteckte Dateieigenschaften — sichtbare Namen, Logos oder Kommentare auf der Seite müssen vor dem Export entfernt werden."],
      ["Werden meine Dateien auf einen Server hochgeladen?", "Nein. Die gesamte PDF-Verarbeitung erfolgt lokal in Ihrem Browser."]
    ],
    conclusion: "Schützen Sie Ihre Privatsphäre vor dem Versenden. Entfernen Sie versteckte Dateieigenschaften in Sekunden lokal mit Quicktoolls PDF-Metadaten entfernen."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Ausfüllbares PDF-Formular vor dem Senden abflachen",
    meta: "Fixieren Sie ausgefüllte PDF-Formularfelder als statischen Seiteninhalt, damit Angaben nicht mehr geändert werden oder anderswo leer wirken.",
    intro: "Haben Sie schon einmal ein PDF-Formular ausgefüllt, per E-Mail verschickt und die Rückmeldung erhalten, das Formular sei völlig leer angekommen? Das liegt daran, dass PDF-Viewer interaktive AcroForm-Felder unterschiedlich darstellen — und bearbeitbar lassen. Durch das Abflachen (Flattening) werden Ihre Eingaben fest in die Seite eingebrannt.",
    sections: [
      {
        h2: "Warum interaktive PDF-Formulare in anderen Viewern Probleme machen",
        p: [
          "Interaktive PDF-Formulare speichern Eingaben in separaten Formularfeld-Objekten (AcroForm-Widgets), die über der eigentlichen Seite liegen. Öffnet jemand die Datei in Apple Vorschau, einem mobilen Browser oder einer Druckerei-Software, erscheinen unabgeflachte Felder teils leer, verrutscht oder versehentlich bearbeitbar.",
          "Beim Abflachen werden Textfelder, Kontrollkästchen, Optionsfelder und Dropdown-Auswahlen direkt mit der Seitengrafik verschmolzen, sodass das Dokument überall identisch aussieht."
        ]
      },
      {
        h2: "Schritt für Schritt: Ein PDF-Formular in Sekunden abflachen",
        steps: [
          "Füllen Sie Ihr PDF-Formular vollständig aus und speichern Sie es auf Ihrem Gerät.",
          "Öffnen Sie Quicktoolls PDF abflachen und ziehen Sie das ausgefüllte PDF in die Dateiauswahl.",
          "Klicken Sie auf PDF abflachen. Das Tool prüft auf AcroForm-Felder, wandelt sie in statischen Seiteninhalt um und zeigt die genaue Anzahl fixierter Felder an.",
          "Öffnen Sie die heruntergeladene Datei (-flattened.pdf) und vergewissern Sie sich, dass alle Angaben klar sichtbar und nicht mehr anklickbar sind."
        ]
      },
      {
        h2: "Abgeflachtes PDF vs. passwortgeschütztes PDF",
        table: {
          headers: ["Merkmal", "Abgeflachtes PDF", "Passwortgeschütztes PDF"],
          rows: [
            ["Fixiert Formularwerte", "Ja (dauerhaft)", "Nur wenn Viewer Rechte respektiert"],
            ["Behebt leere Felder in Viewern", "Ja", "Nein"],
            ["Passwort zum Öffnen nötig", "Nein", "Optional (Benutzerpasswort)"],
            ["Ideal für", "HR-, Steuer-, Schul- & Kundenformulare", "Verschlüsselung vertraulicher Dateien"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Ausgefülltes Steuer- oder Onboarding-Formular sichern",
        p: [
          "Nachdem Sie Ihre Unternehmensdaten in ein ausfüllbares Lieferanten- oder Onboarding-Formular eingetragen haben, unterschreiben Sie es mit PDF unterschreiben und jagen es anschließend durch PDF abflachen. Empfänger unter Windows, macOS und auf dem Smartphone sehen exakt dieselben fixierten Angaben — niemand überschreibt versehentlich eine Steuernummer oder ein Häkchen."
        ]
      }
    ],
    faq: [
      ["Lassen sich abgeflachte Formularfelder später wieder bearbeiten?", "Nein. Das Abflachen wandelt Formular-Widgets dauerhaft in statischen Inhalt um — bewahren Sie daher immer das bearbeitbare Original auf."],
      ["Was passiert, wenn mein PDF gar keine interaktiven Formularfelder enthält?", "Quicktoolls erkennt fehlende AcroForm-Felder und weist Sie darauf hin, statt die Datei unnötig zu verändern."],
      ["Entfernt das Abflachen auch Hyperlinks oder Notiz-Kommentare?", "Das Abflachen zielt gezielt auf interaktive Formularfelder ab; normale Seitenlinks und sonstige Annotationen können anklickbar bleiben."],
      ["Wird mein ausgefülltes Formular auf einen Server hochgeladen?", "Nein. Alles läuft lokal im Browser, sodass persönliche und finanzielle Angaben auf Ihrem Gerät bleiben."]
    ],
    conclusion: "Stellen Sie sicher, dass Ihre ausgefüllten Formulare genau so ankommen wie gedacht. Fixieren Sie interaktive Felder vor dem Versand lokal mit Quicktoolls PDF abflachen."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Großes PDF für E-Mail-Anhänge in Teile aufteilen",
    meta: "Teilen Sie zu große PDFs nach Zielgröße unter 5 MB, 10 MB oder 20 MB für Gmail, Outlook und Upload-Portale — privat im Browser.",
    intro: "Nichts bremst eine Abgabefrist schneller aus als eine zurückgewiesene E-Mail mit der Meldung „Anhang überschreitet maximale Dateigröße“. Wenn Komprimieren nicht ausreicht — oder die Fotoqualität nicht leiden darf — teilen Sie das PDF einfach nach Zielgröße auf und versenden gestochen scharfe Seiten innerhalb jedes Limits.",
    sections: [
      {
        h2: "Übliche Größenlimits bei E-Mail-Diensten und Portalen",
        table: {
          headers: ["Dienst / Plattform", "Max. Anhangsgröße", "Empfohlene Zielgröße"],
          rows: [
            ["Gmail (Ausgang)", "25 MB gesamt", "15–18 MB (wegen Base64-Overhead)"],
            ["Outlook / Microsoft 365", "20 MB Standard", "12–15 MB"],
            ["Yahoo Mail", "25 MB gesamt", "15–18 MB"],
            ["Job-, Visa- & Uni-Portale", "2 MB – 10 MB", "2 MB, 5 MB oder 8 MB"]
          ]
        }
      },
      {
        h2: "Warum E-Mail-Limits in der Praxis kleiner sind als angegeben",
        p: [
          "E-Mail-Protokolle kodieren binäre Anhänge in Base64, was die Dateigröße um rund 33 % aufbläht. Ein 19-MB-PDF wächst bei der Übertragung auf etwa 25,3 MB an und prallt an einem 25-MB-Limit ab. Eine Zielgröße von 25–30 % unter dem offiziellen Limit verhindert Zustellfehler zuverlässig."
        ]
      },
      {
        h2: "Schritt für Schritt: PDF nach Zielgröße in Megabyte teilen",
        steps: [
          "Öffnen Sie Quicktoolls PDF nach Dateigröße teilen und wählen Sie Ihr großes PDF (bis 150 MB).",
          "Geben Sie die gewünschte Zielgröße pro Teil in Megabyte an — etwa 5 MB für strenge Portale oder 15 MB für Gmail/Outlook (auch Dezimalwerte wie 0,5 MB oder 2,5 MB sind möglich).",
          "Klicken Sie auf PDF nach Größe teilen. Der Browser fasst aufeinanderfolgende Seiten verlustfrei in Teile zusammen, ohne Bilder neu zu komprimieren.",
          "Laden Sie einzelne Teile herunter oder klicken Sie auf Alle herunterladen (ZIP), um alle nummerierten Dateien auf einmal zu sichern."
        ]
      },
      {
        h2: "Praxisbeispiel: Ein 38-MB-Architekturportfolio per Outlook senden",
        p: [
          "Ist Ihr 24-seitiges Portfolio 38 MB groß und Outlook begrenzt Anhänge auf 20 MB, geben Sie 12 MB als Zielgröße ein. Quicktoolls teilt das PDF in drei saubere, fortlaufende Teile (Teil 1, Teil 2, Teil 3) inklusive exakter Seitenbereiche auf, sodass Sie sie in drei klar beschrifteten E-Mails verschicken können."
        ]
      }
    ],
    faq: [
      ["Verringert das Aufteilen nach Größe die Bild- oder Textqualität?", "Nein. Seiten werden verlustfrei in kleinere PDF-Dateien kopiert, ohne sie neu zu rendern oder unscharf zu machen."],
      ["Warum liegt ein einzelner Teil leicht über meiner Zielgröße?", "Enthält eine einzelne Seite einen sehr großen hochauflösenden Scan über dem Zielwert, lässt sie sich nicht weiter teilen — das Tool legt sie in einen eigenen Teil und informiert Sie."],
      ["Wann sollte ich ein PDF lieber komprimieren statt teilen?", "Akzeptiert ein Portal nur eine einzige Datei unter 200 KB oder 1 MB, nutzen Sie PDF auf 200 KB komprimieren; dürfen Sie mehrere Dateien in Druckqualität senden, teilen Sie nach Größe."],
      ["Werden meine PDF-Dateien beim Teilen hochgeladen?", "Nein. Aufteilen und ZIP-Erstellung laufen vollständig lokal in Ihrem Browser."]
    ],
    conclusion: "Schluss mit abgelehnten E-Mail-Anhängen ohne Qualitätsverlust. Teilen Sie große PDFs in Sekunden sauber auf mit Quicktoolls PDF nach Dateigröße teilen."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "Seitenzahlen in PDF einfügen (Deckblatt überspringen)",
    meta: "Nummerieren Sie PDF-Seiten im oberen oder unteren Rand, ab beliebiger Startzahl und ohne Deckblatt — kostenlos und privat im Browser.",
    intro: "Nach dem Zusammenfügen mehrerer PDFs zu einem Bericht, einer Abschlussarbeit oder einem Angebot fehlt oft eine einheitliche Nummerierung — und kaum jemand möchte eine „1“ auf dem Deckblatt stehen haben. In weniger als einer Minute fügen Sie saubere, exakt ausgerichtete Seitenzahlen ein und lassen das Deckblatt frei.",
    sections: [
      {
        h2: "Warum Deckblätter unnummeriert bleiben sollten",
        p: [
          "Gängige Stilrichtlinien (APA, MLA, Chicago sowie Geschäftsberichts-Vorlagen) lassen das Deckblatt ohne Seitenzahl, um das Design ruhig zu halten, und starten die Nummerierung auf Seite 2 — wahlweise mit „1“ (erste Inhaltsseite) oder „2“ (zweite Dokumentseite).",
          "Wenn Sie Kapitel aus verschiedenen Programmen mit PDF-Dateien zusammenfügen kombinieren, sorgt eine abschließende Seitennummerierung für eine durchgängige Abfolge."
        ]
      },
      {
        h2: "Schritt für Schritt: PDF nummerieren und Seite 1 auslassen",
        steps: [
          "Öffnen Sie Quicktoolls Seitenzahlen zu PDF hinzufügen und ziehen Sie Ihr zusammengefügtes PDF hinein.",
          "Stellen Sie Startnummer auf 1 (oder auf 2, falls die zweite Seite die Zahl „2“ tragen soll).",
          "Wählen Sie die gewünschte Position: Unten mittig, Unten rechts, Oben mittig oder Oben rechts.",
          "Aktivieren Sie Erste Seite (Deckblatt) überspringen und klicken Sie auf Seitenzahlen hinzufügen, um Ihr nummeriertes PDF herunterzuladen."
        ]
      },
      {
        h2: "Die passende Platzierung für Seitenzahlen wählen",
        table: {
          headers: ["Dokumenttyp", "Empfohlene Position", "Deckblatt-Einstellung"],
          rows: [
            ["Geschäftsberichte & Angebote", "Unten rechts", "Erste Seite überspringen, Start bei 1"],
            ["Wissenschaftliche Arbeiten (APA / MLA)", "Oben rechts", "Deckblatt nach Vorgabe überspringen"],
            ["Handbücher & Broschüren", "Unten mittig", "Deckblatt überspringen, Start bei 1"],
            ["Rechtsanlagen & Akten", "Unten rechts", "Alle Seiten ab 1 nummerieren"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Ein 15-seitiges Quartals-Deck zusammenstellen",
        p: [
          "Kombinieren Sie Deckblatt, Management Summary und Finanzanhang mit PDF-Dateien zusammenfügen und öffnen Sie dann Seitenzahlen zu PDF hinzufügen. Wählen Sie Unten rechts, aktivieren Sie Erste Seite überspringen und starten Sie bei 1. Selbst gemischte Hoch- und Querformatseiten bleiben exakt ausgerichtet, da das Tool Rotation und Crop-Box jeder Seite berücksichtigt."
        ]
      }
    ],
    faq: [
      ["Überlappen die Seitenzahlen meine vorhandene Fußzeile?", "Die Zahlen werden sauber im äußeren 24-pt-Rand platziert. Prüfen Sie bei sehr tiefen Fußzeilen kurz die erste und letzte nummerierte Seite."],
      ["Funktioniert das bei gemischten Hoch- und Querformat-PDFs?", "Ja. Das Tool liest sichtbare Abmessungen und Drehung jeder Seite aus, sodass die Zahlen stets aufrecht am richtigen Rand sitzen."],
      ["Kann ich die Nummerierung auch höher als 1 beginnen lassen?", "Ja. Geben Sie einfach eine beliebige ganze Zahl (z. B. 15 für Kapitel 2) im Feld Startnummer ein."],
      ["Wird mein PDF auf einen Server hochgeladen?", "Nein. Die Nummerierung erfolgt lokal in Ihrem Browser."]
    ],
    conclusion: "Verleihen Sie zusammengefügten Berichten und Angeboten den letzten Schliff. Nummerieren Sie Ihre Seiten sauber — ohne Deckblatt — mit Quicktoolls."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "iPhone HEIC-Fotos unter Windows in JPG umwandeln",
    meta: "Wandeln Sie iPhone-HEIC- und HEIF-Fotos unter Windows oder im Browser in Standard-JPG um — bis zu 20 Fotos im Stapel lokal und privat.",
    intro: "Apple-iPhones speichern Fotos standardmäßig im platzsparenden HEIC-Format (High Efficiency Image Container), doch Windows-PCs, ältere Bildprogramme sowie viele Behörden- und Bewerbungsportale lehnen .heic-Dateien weiterhin ab. Konvertieren Sie bis zu 20 HEIC-Fotos direkt im Browser in JPG — ohne kostenpflichtige Windows-Erweiterungen und ohne Upload.",
    sections: [
      {
        h2: "Warum Windows und Webportale HEIC-Dateien ablehnen",
        p: [
          "HEIC basiert auf dem patentpflichtigen HEVC-Codec (H.265). Deshalb benötigt Windows für die native Vorschau eine separate HEVC-Videoerweiterung, und die meisten Webformulare akzeptieren weiterhin nur .jpg, .png und .webp.",
          "Durch das Umwandeln von HEIC in JPG erhalten Sie universelle Kompatibilität auf jedem Betriebssystem, in E-Mail-Programmen, CMS-Systemen und Fotostationen."
        ]
      },
      {
        h2: "Schritt für Schritt: Mehrere HEIC-Fotos privat in JPG konvertieren",
        steps: [
          "Öffnen Sie den Quicktoolls HEIC-zu-JPG-Konverter und ziehen Sie bis zu 20 .heic- oder .heif-Fotos in das Dateifeld.",
          "Wählen Sie Ihre JPG-Qualität: Kleinere Datei (78 %), Ausgewogen (88 % — für die meisten Fotos ideal) oder Hohe Qualität (94 %).",
          "Klicken Sie auf HEIC in JPG umwandeln. Der integrierte lokale WebAssembly-Decoder konvertiert jedes Bild direkt auf Ihrem Gerät.",
          "Laden Sie einzelne Fotos herunter oder klicken Sie auf Alle JPGs herunterladen (ZIP), um den gesamten Stapel auf einmal zu sichern."
        ]
      },
      {
        h2: "HEIC vs. JPG im schnellen Vergleich",
        table: {
          headers: ["Merkmal", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Typische Dateigröße", "30–50 % kleiner als JPG", "Etwas größer, breit optimiert"],
            ["Windows- & Webportal-Support", "Ohne Erweiterung eingeschränkt", "Universell (100 % Support)"],
            ["E-Mail & Social Media", "Wird oft automatisch konvertiert", "Funktioniert sofort überall"],
            ["Ideal für", "Speicherplatz auf dem iPhone", "Hochladen, Drucken & Teilen"]
          ]
        }
      },
      {
        h2: "Bonus-Tipp: Zukünftige iPhone-Übertragungen direkt als JPG exportieren",
        p: [
          "Öffnen Sie auf dem iPhone Einstellungen → Fotos → Auf Mac oder PC übertragen und wählen Sie Automatisch. Beim Anschluss an Windows per USB liefert iOS künftig automatisch kompatible JPGs — und alle bereits gespeicherten HEIC-Dateien wandelt Quicktoolls in Sekunden um."
        ]
      }
    ],
    faq: [
      ["Werden meine privaten iPhone-Fotos auf einen Cloud-Server hochgeladen?", "Nein. Quicktoolls führt den HEIC-Decoder per WebAssembly lokal im Browser aus — Ihre Fotos verlassen Ihr Gerät nicht."],
      ["Kann ich mehrere HEIC-Fotos gleichzeitig umwandeln?", "Ja. Wählen Sie bis zu 20 HEIC- oder HEIF-Dateien (je bis 30 MB) und laden Sie sie einzeln oder als ZIP-Archiv herunter."],
      ["Leidet die Fotoqualität bei der Umwandlung von HEIC in JPG?", "Bei Ausgewogen (88 %) oder Hohe Qualität (94 %) sind visuelle Unterschiede mit bloßem Auge praktisch nicht erkennbar."],
      ["Funktioniert das auch auf Mac, Chromebook und Android?", "Ja. Der Konverter läuft in jedem modernen Desktop- und Mobilbrowser."]
    ],
    conclusion: "Brauchen Sie Ihre iPhone-Fotos sofort als JPG? Öffnen Sie den kostenlosen Quicktoolls HEIC-zu-JPG-Konverter und wandeln Sie sie lokal im Stapel um."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "AVIF-Bilder in JPG umwandeln für jede App und Website",
    meta: "Ein Web-Bild wurde als .avif gespeichert und lässt sich in Word, Photoshop oder CMS nicht öffnen? Wandeln Sie AVIF lokal im Browser in JPG um.",
    intro: "Moderne Websites liefern Bilder zunehmend im AVIF-Format aus, um Ladezeiten drastisch zu senken. Ärgerlich wird es beim lokalen Speichern: Microsoft Word, PowerPoint, ältere Photoshop-Versionen oder E-Mail-Tools verweigern .avif-Dateien oft noch. Die Umwandlung in JPG löst das Problem sofort.",
    sections: [
      {
        h2: "Warum gespeicherte Web-Bilder heute oft als .avif landen",
        p: [
          "AVIF (AV1 Image File Format) erzeugt deutlich kleinere Dateien als JPEG und WebP. CDNs wie Cloudflare und große Online-Shops liefern es daher automatisch an Chrome, Edge, Firefox und Safari aus.",
          "Während Browser AVIF nativ dekodieren, erwarten viele Desktop-Programme, Office-Pakete und Druckdienste weiterhin Standard-JPEG- oder PNG-Dateien."
        ]
      },
      {
        h2: "Schritt für Schritt: AVIF lokal in JPG umwandeln",
        steps: [
          "Öffnen Sie den Quicktoolls AVIF-zu-JPG-Konverter und ziehen Sie Ihre .avif-Datei in die Auswahl.",
          "Stellen Sie den JPG-Qualitätsregler ein (85–92 % bewahrt scharfe Details für Präsentationen und Web-Publishing).",
          "Klicken Sie auf In JPG umwandeln. Da Ihr Browser bereits einen nativen AVIF-Decoder besitzt, erfolgt die Umwandlung augenblicklich und ohne Upload.",
          "Prüfen Sie die Vorschau und klicken Sie auf JPG herunterladen, um Ihr kompatibles Bild zu speichern."
        ]
      },
      {
        h2: "AVIF vs. WebP vs. JPG",
        table: {
          headers: ["Format", "Kompression", "Transparenz", "Desktop- & App-Support"],
          rows: [
            ["AVIF", "Kleinste Dateien", "Ja", "Wachsend (in älteren Apps oft nicht unterstützt)"],
            ["WebP", "Sehr gut", "Ja", "Stark im Browser, gemischt in Office-Apps"],
            ["JPG", "Gut", "Nein (weißer Hintergrund)", "Universell in jeder App und auf jedem Gerät"]
          ]
        }
      },
      {
        h2: "Praxisbeispiel: Ein Produktfoto in PowerPoint oder Word einfügen",
        p: [
          "Speichert eine Lieferanten-Website Produktbilder als .avif und PowerPoint verweigert den Import, konvertieren Sie jede Datei mit AVIF zu JPG bei 90 % Qualität. Transparente Freisteller erhalten automatisch einen sauberen weißen Hintergrund, sodass sie nahtlos auf hellen Folien stehen."
        ]
      }
    ],
    faq: [
      ["Was passiert mit transparenten Bereichen beim Konvertieren von AVIF in JPG?", "JPEG unterstützt keine Transparenz, daher werden transparente Pixel sauber weiß gefüllt statt schwarz dargestellt."],
      ["Funktioniert das Tool nach dem Laden auch offline?", "Ja. Es nutzt ausschließlich den integrierten AVIF-Decoder Ihres Browsers und HTML5-Canvas — kein externer Server wird kontaktiert."],
      ["Kann ich das Bild nach dem Umwandeln auch skalieren?", "Ja. Nutzen Sie anschließend Bildgröße in Pixeln ändern, wenn Sie exakte Abmessungen für Blog oder Formular benötigen."],
      ["Warum meldet mein Browser, dass er eine AVIF-Datei nicht öffnen kann?", "Stellen Sie sicher, dass Sie eine aktuelle Version von Chrome, Edge, Firefox oder Safari (16+) nutzen, die natives AVIF-Decoding unterstützt."]
    ],
    conclusion: "Ärgern Sie sich nie wieder über unlesbare .avif-Downloads. Wandeln Sie jedes AVIF-Bild privat in universelles JPG um mit dem Quicktoolls AVIF-zu-JPG-Konverter."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Fotos für Websites ohne Qualitätsverlust verkleinern",
    meta: "Erfahren Sie die idealen Pixelmaße und Formate (WebP, JPG, PNG), um Fotos für schnelle Websites und starke Core Web Vitals zu skalieren.",
    intro: "Wer ein unbearbeitetes 4000×3000-Smartphone-Foto direkt in einen Blogbeitrag oder Online-Shop lädt, bläht eine einzelne Seite schnell um 4 MB auf — zulasten von Google Core Web Vitals (LCP) und mobilen Conversions. Auf die tatsächlich angezeigte Maximalbreite skaliert bleiben Fotos gestochen scharf bei einem Bruchteil der Dateigröße.",
    sections: [
      {
        h2: "Empfohlene Pixelmaße für typische Web-Einsätze",
        table: {
          headers: ["Platzierung", "Empfohlene Breite", "Seitenverhältnis", "Bestes Format"],
          rows: [
            ["Hero-Banner (volle Breite)", "1600–1920 px", "16:9", "WebP oder JPG (80–85 %)"],
            ["Blog-Inhaltsbild", "1200 px", "16:9 oder 4:3", "WebP oder JPG (82 %)"],
            ["E-Commerce-Produktfoto", "1000–1200 px", "1:1", "WebP oder JPG (85 %)"],
            ["Open-Graph- / Social-Vorschau", "1200 × 630 px", "1,91:1", "JPG oder PNG"],
            ["Avatar / Profilbild", "400 × 400 px", "1:1", "WebP oder PNG"]
          ]
        }
      },
      {
        h2: "3 Regeln für scharfes Skalieren ohne Verzerrung",
        p: [
          "1. Seitenverhältnis immer wahren: Quetschen Sie niemals ein 4:3-Foto in ein 16:9-Feld — schneiden Sie es zuerst zu, wenn Sie ein anderes Format brauchen.",
          "2. Kleine Bilder nie hochskalieren: Ein 400-px-Vorschaubild auf 1200 px zu vergrößern bringt nur Unschärfe und größere Dateien.",
          "3. Immer einmalig vom Original skalieren: Mehrfaches Neu-Speichern eines JPEGs verstärkt Kompressionsartefakte bei jedem Durchgang."
        ]
      },
      {
        h2: "Schritt für Schritt: Bilder lokal in Pixeln skalieren",
        steps: [
          "Öffnen Sie Quicktoolls Bildgröße in Pixeln ändern und ziehen Sie Ihr Originalfoto hinein.",
          "Geben Sie die gewünschte Maximalbreite ein (z. B. 1200) und lassen Sie die Maximalhöhe für proportionale Skalierung leer oder setzen Sie einen Rahmen.",
          "Wählen Sie das Ausgabeformat (WebP für schlanke Webseiten, JPG für universelle Fotos, PNG für scharfe UI-Grafiken) und passen Sie die Qualität an.",
          "Klicken Sie auf Bild skalieren, prüfen Sie exakte Abmessungen sowie Dateigröße und laden Sie das fertige Bild herunter."
        ]
      }
    ],
    faq: [
      ["Was passiert, wenn ich nur die Breite angebe und die Höhe leer lasse?", "Quicktoolls berechnet automatisch die exakt proportionale Höhe, damit Ihr Foto niemals verzerrt wird."],
      ["Vergrößert das Tool ein Foto, das kleiner ist als meine Zielbreite?", "Nein. Kleinere Bilder werden nicht hochskaliert, sodass keine verwaschenen oder pixeligen Ergebnisse entstehen."],
      ["Sollte ich WebP, JPG oder PNG für meine Website wählen?", "Für die meisten Webfotos ist WebP (80–85 % Qualität) optimal — meist 25–35 % kleiner als JPG bei gleicher Optik. Nutzen Sie PNG nur für scharfe Icons oder Screenshots mit verlustfreien Kanten."],
      ["Werden meine Bilder irgendwohin hochgeladen?", "Nein. Die Skalierung läuft lokal auf dem Canvas Ihres Browsers."]
    ],
    conclusion: "Schnellere Bilder bedeuten bessere Rankings und zufriedenere Besucher. Skalieren Sie Ihre Fotos pixelgenau mit Quicktoolls."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Wasserzeichen auf Fotos setzen vor dem Posten (kostenlos)",
    meta: "Versehen Sie Portfolio-, Etsy- und Immobilienfotos lokal im Browser mit dezenten Text-Wasserzeichen — kostenlos und ohne Qualitätsverlust.",
    intro: "Ob Sie Kundenabzüge teilen, handgemachte Produkte auf Etsy anbieten oder Immobilienfotos veröffentlichen: Ein dezentes Wasserzeichen sichert Ihren Urheberhinweis, ohne das Bild zu zerstören. So setzen Sie professionelle Wasserzeichen lokal im Browser ohne schwere Bildbearbeitung.",
    sections: [
      {
        h2: "Wo ein Wasserzeichen wirklich wirkt",
        p: [
          "Ein winziges Wasserzeichen ganz außen in der unteren Ecke ist in zwei Sekunden weggeschnitten. Umgekehrt verdirbt ein grelles, deckendes Banner quer durch die Mitte das Bild für echte Interessenten.",
          "Der goldene Mittelweg ist ein halbtransparentes Text-Wasserzeichen (20–35 % Deckkraft), leicht versetzt über einem detailreichen Bildbereich oder dezent gekachelt auf Kundenabzügen."
        ]
      },
      {
        h2: "Schritt für Schritt: Text-Wasserzeichen im Browser hinzufügen",
        steps: [
          "Öffnen Sie Quicktoolls Bild-Wasserzeichen und wählen Sie Ihr Foto aus.",
          "Geben Sie Ihren Markennamen, Ihre Domain (z. B. © studio.beispiel) oder „MUSTER“ in das Textfeld ein.",
          "Passen Sie Schriftgröße, Deckkraft (starten Sie bei ca. 25–35 %), Farbe und Position (Ecke, Mitte oder gekachelt) anhand der Live-Vorschau an.",
          "Klicken Sie auf Wasserzeichen anwenden & herunterladen, um eine geschützte Kopie zu speichern und Ihr Original unverändert zu behalten."
        ]
      },
      {
        h2: "Wasserzeichen-Einstellungen nach Einsatzzweck",
        table: {
          headers: ["Einsatzbereich", "Deckkraft", "Platzierung", "Empfohlener Text"],
          rows: [
            ["Portfolio- / Blogfotos", "20–30 %", "Unten rechts (eingerückt)", "© IhreMarke.de"],
            ["Kundenabzüge / Proofs", "30–40 %", "Mitte oder gekachelt", "MUSTER — NICHT DRUCKEN"],
            ["Immobilien / Inserate", "25–35 %", "Unten mittig", "Name der Agentur"],
            ["Vorschau digitaler Downloads", "35–45 %", "Diagonal / gekachelt", "NUR VORSCHAU"]
          ]
        }
      }
    ],
    faq: [
      ["Verändert das Wasserzeichen meine Originaldatei?", "Nein. Ihr Browser exportiert eine neue Bilddatei und überschreibt das Original niemals."],
      ["Sollte ich weißen oder schwarzen Text für das Wasserzeichen wählen?", "Weißer Text bei 25–35 % Deckkraft wirkt gut auf dunklen oder unruhigen Hintergründen; dunkler Text eignet sich besser auf hellem Himmel oder weißen Studioflächen."],
      ["Kann ich auch ein PDF-Dokument mit einem Wasserzeichen versehen?", "Ja. Nutzen Sie Quicktoolls PDF-Wasserzeichen hinzufügen für mehrseitige PDFs (inklusive Arabisch und Unicode-Text)."],
      ["Werden meine Fotos auf einen Server hochgeladen?", "Nein. Alles wird lokal in Ihrem Browser gezeichnet."]
    ],
    conclusion: "Schützen Sie Ihre Fotos und Produktbilder vor der Veröffentlichung. Fügen Sie in Sekunden ein individuelles Wasserzeichen mit Quicktoolls hinzu."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Bild als Base64 Data URI: Wann es sich lohnt (und wann nicht)",
    meta: "Konvertieren Sie Bilder in Base64 Data URIs für HTML und CSS, verstehen Sie den 33-%-Größenaufschlag und wann Inline-Einbettung hilft.",
    intro: "Mit einer Base64 Data URI betten Sie ein Bild direkt in ein HTML-<img>-Tag oder CSS background-image ein und sparen einen HTTP-Request. Bei winzigen UI-Icons beschleunigt das den Aufbau; bei großen Fotos bläht es Ihr Stylesheet auf und zerstört das Caching. Die richtige Grenze spart echte Millisekunden.",
    sections: [
      {
        h2: "Wie eine Base64 Data URI funktioniert",
        p: [
          "Eine Data URI kodiert die binären Bildbytes in druckbare ASCII-Zeichen mit vorangestelltem MIME-Typ, etwa data:image/png;base64,iVBORw0KGgo.... Da der Browser die Bilddaten bereits mit dem HTML oder CSS erhält, rendert er sie sofort ohne zweiten Netzwerk-Roundtrip.",
          "Der Haken: Base64 vergrößert die Datenmenge um rund 33 % (aus 3 Binärbytes werden 4 ASCII-Zeichen), und eingebettete Bilder lassen sich nicht unabhängig von der HTML- oder CSS-Datei cachen."
        ]
      },
      {
        h2: "Wann Inline-Base64 sinnvoll ist vs. normale Bilddateien",
        table: {
          headers: ["Asset-Typ", "Typische Größe", "Base64 Data URI?", "Warum"],
          rows: [
            ["Winzige UI-Icons / Bullets", "< 2 KB", "Ja (gut geeignet)", "Spart Overhead eines Extra-Requests"],
            ["Autarke HTML-E-Mails / Berichte", "< 20 KB", "Ja", "Eigenständig ohne defekte Bildlinks"],
            ["Hero-Banner & Fotos", "> 20 KB", "Nein", "Bläht HTML/CSS auf & verhindert Browser-Caching"],
            ["Vektor-Logos", "Beliebig", "Lieber Inline-<svg>", "Kleiner und schärfer als Base64-PNG"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Fertige HTML- & CSS-Snippets erzeugen",
        steps: [
          "Öffnen Sie den Quicktoolls Bild-zu-Base64-Konverter und ziehen Sie Ihr Icon oder kleines Bild hinein (bis 10 MB).",
          "Prüfen Sie den automatisch angezeigten Vergleich zwischen Originalgröße und Base64-Textgröße.",
          "Kopieren Sie die vollständige Data URI, den rohen Base64-String oder die fertigen CSS-background-image- und HTML-<img>-Snippets.",
          "Möchten Sie einen vorhandenen Base64-String prüfen? Fügen Sie ihn unten im Feld Data URI → Bild ein, um die dekodierte Datei anzuzeigen und herunterzuladen."
        ]
      }
    ],
    faq: [
      ["Warum ist Base64 etwa 33 % größer als die ursprüngliche Bilddatei?", "Base64 stellt jeweils 3 Bytes (24 Bit) Binärdaten als 4 ASCII-Zeichen (je 6 Bit) dar — das ergibt vor gzip/Brotli ein Verhältnis von 4:3 (~33,3 % Zuwachs)."],
      ["Funktioniert Base64 in HTML-E-Mail-Signaturen?", "Einige Mail-Clients (wie Gmail Web) blockieren data:-URIs aus Sicherheitsgründen. Testen Sie im Ziel-Client oder hosten Sie E-Mail-Logos per HTTPS."],
      ["Kann ich eine Base64 Data URI wieder in ein PNG oder JPG zurückwandeln?", "Ja. Fügen Sie jeden data:image/...;base64,...-String in den unteren Bereich des Konverters ein, um das Bild anzusehen und mit passender Endung herunterzuladen."],
      ["Wird mein Bild zur Konvertierung hochgeladen?", "Nein. Die Umwandlung nutzt lokal die FileReader-API Ihres Browsers."]
    ],
    conclusion: "Sie brauchen schnell eine HTML- oder CSS-Data-URI oder möchten ein kodiertes Bild prüfen? Nutzen Sie den Quicktoolls Bild-zu-Base64-Konverter lokal im Browser."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "JWT-Tokens sicher dekodieren und analysieren",
    meta: "Dekodieren Sie JSON Web Token Header, Payloads und exp/nbf/iat-Claims lokal im Browser — plus wichtige JWT-Sicherheitsfallen.",
    intro: "Wenn eine API plötzlich 401 Unauthorized liefert, zeigt ein Blick ins JSON Web Token (JWT) meist in Sekunden den Grund: ein abgelaufener exp-Claim, eine falsche aud-Audience oder ein fehlender Scope. Da JWT-Payloads nur Base64URL-kodiert — nicht verschlüsselt — sind, sollten Sie sie immer lokal im Browser prüfen und nie auf fremde Server schicken.",
    sections: [
      {
        h2: "Aufbau eines JSON Web Tokens (Header.Payload.Signature)",
        p: [
          "Ein standardmäßig signiertes JWT (JWS) besteht aus drei per Punkt getrennten Base64URL-Segmenten: Header (mit alg und typ), Payload (mit registrierten Claims wie iss, sub, aud, exp, nbf, iat sowie eigenen Claims) und Signature (kryptografische Integritätsprüfung).",
          "Ein verschlüsseltes Token (JWE) besitzt fünf durch Punkte getrennte Segmente und ist ohne Entschlüsselungsschlüssel nicht lesbar."
        ]
      },
      {
        h2: "Schritt für Schritt: Ein JWT lokal ohne Upload inspizieren",
        steps: [
          "Öffnen Sie den Quicktoolls JWT-Decoder und fügen Sie Ihr Token ein (mit oder ohne „Bearer “-Präfix).",
          "Prüfen Sie die formatierten JSON-Blöcke für Header und Payload und nutzen Sie bei Bedarf Header kopieren oder Payload kopieren.",
          "Kontrollieren Sie die Tabelle der registrierten Claims: Zeitstempel für exp, nbf und iat werden automatisch in lesbare ISO 8601 UTC-Daten umgerechnet, inklusive Warnung bei abgelaufenen oder noch nicht gültigen Tokens.",
          "Achten Sie auf die rote Warnung alg: 'none', die auf ein unsigniertes, unsicheres Token hinweist."
        ]
      },
      {
        h2: "Wichtige registrierte JWT-Claims einfach erklärt",
        table: {
          headers: ["Claim", "Bedeutung", "Debugging-Tipp"],
          rows: [
            ["exp", "Ablaufzeitpunkt (Unix-Sekunden)", "Mit aktueller UTC-Zeit vergleichen; Zeitabweichungen erzeugen 401-Fehler"],
            ["nbf", "Nicht gültig vor (Unix-Sekunden)", "Token ist erst ab diesem Zeitstempel gültig"],
            ["iat", "Ausgestellt am (Unix-Sekunden)", "Hilft beim Prüfen von Token-Alter und Refresh-Intervallen"],
            ["iss / aud", "Aussteller / Zielgruppe", "Muss exakt zu Auth-Provider und API-Kennung passen"],
            ["sub", "Subjekt (Benutzer-ID)", "Identifiziert den authentifizierten Nutzer oder Service-Account"]
          ]
        }
      },
      {
        h2: "Wichtiger Sicherheitshinweis: Dekodieren ist keine Verifizierung",
        p: [
          "Jeder kann Header und Payload eines JWT dekodieren — und ein unsigniertes Payload fälschen. Ein Browser-Decoder beweist nur, dass die Struktur lesbar ist. Ihr Backend muss die kryptografische Signatur stets gegen Ihr Secret oder Ihren JWKS-Public-Key prüfen und alg: 'none' strikt ablehnen."
        ]
      }
    ],
    faq: [
      ["Ist es sicher, ein JWT in den Quicktoolls JWT-Decoder einzufügen?", "Das Dekodieren läuft zu 100 % lokal in JavaScript ohne Netzwerk-Requests. Aus Prinzip empfiehlt es sich dennoch, auf Websites möglichst Staging- oder abgelaufene Tokens statt produktiver Admin-Tokens zu verwenden."],
      ["Warum hat mein JWT 5 durch Punkte getrennte Teile statt 3?", "Ein 5-teiliges Token ist ein verschlüsseltes JWE (JSON Web Encryption) statt eines signierten JWS; dessen Payload ist ohne privaten Schlüssel unlesbar."],
      ["Warum nutzt exp Sekunden statt Millisekunden?", "RFC 7519 definiert NumericDate-Werte (exp, nbf, iat) als Unix-Sekunden seit 1970-01-01T00:00:00Z — nicht als JavaScript-Millisekunden."],
      ["Kann dieses Tool meine HMAC- oder RSA-Signatur verifizieren?", "Nein. Die Signaturprüfung erfordert Ihr geheimes Secret oder Ihren JWKS-Endpunkt und gehört ins Backend oder in lokale Tests."]
    ],
    conclusion: "Debuggen Sie Auth-Header schneller, ohne Tokens an Drittserver preiszugeben. Fügen Sie Ihr Token zur sofortigen lokalen Prüfung in den Quicktoolls JWT-Decoder ein."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "JavaScript Regex Spickzettel mit Praxisbeispielen",
    meta: "Meistern Sie reguläre Ausdrücke in JavaScript mit Beispielen für E-Mails, URLs, Capture-Gruppen und Flags (g, i, m, s, u) zum Live-Testen.",
    intro: "Reguläre Ausdrücke ersetzen 40 Zeilen fehleranfälliger String-Zerlegung durch ein einziges klares Muster — oder übersehen still Randfälle, wenn ein einziges Flag fehlt. Dieser kompakte JavaScript-Regex-Spickzettel zeigt die Muster, die Entwickler wirklich im Alltag brauchen, plus Tipps fürs sichere Testen.",
    sections: [
      {
        h2: "Die wichtigsten JavaScript-Regex-Flags",
        table: {
          headers: ["Flag", "Name", "Wirkung"],
          rows: [
            ["g", "Global", "Findet alle Treffer statt nach dem ersten zu stoppen"],
            ["i", "Case-insensitive", "Behandelt A und a identisch"],
            ["m", "Multiline", "^ und $ gelten für Anfang/Ende jeder Zeile statt nur des Gesamtstrings"],
            ["s", "dotAll", "Erlaubt dem Punkt ., auch Zeilenumbrüche (\\n) zu erfassen"],
            ["u", "Unicode", "Aktiviert Unicode-Properties (\\p{L}) und korrekte Emoji-Surrogates"]
          ]
        }
      },
      {
        h2: "6 kopierfertige JavaScript-Regex-Muster",
        steps: [
          "ISO-Datum (JJJJ-MM-TT): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — mit benannten Capture-Gruppen.",
          "URL-Slug-Validierung: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — erlaubt nur Kleinbuchstaben, Ziffern und einfache Bindestriche.",
          "Hex-Farbcode (#RGB oder #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Alle Hashtags extrahieren (Unicode-sicher mit u-Flag): #[\\p{L}\\p{N}_]+.",
          "Einfacher E-Mail-Formatcheck: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (echte Zustellbarkeit per Bestätigungsmail prüfen).",
          "Doppelte Wörter nebeneinander: \\b(\\w+)\\s+\\1\\b (mit gi-Flags) — findet Tippfehler wie „der der“."
        ]
      },
      {
        h2: "Schritt für Schritt: Muster vor dem Release sicher testen",
        p: [
          "Öffnen Sie den Quicktoolls Regex-Tester, geben Sie Ihr Muster ein, setzen Sie die passenden Flags (g, i, m, s, u) und fügen Sie realistischen mehrzeiligen Beispieltext ein. Treffer werden live hervorgehoben, und sowohl nummerierte ($1, $2) als auch benannte Gruppen erscheinen in einer übersichtlichen Tabelle."
        ]
      },
      {
        h2: "Katastrophales Backtracking (ReDoS) vermeiden",
        p: [
          "Verschachteln Sie niemals mehrdeutige Quantifizierer wie (a+)+$ bei fremden Nutzereingaben — ein einziger manipulierter String kann die Node.js-Event-Loop einfrieren. Bevorzugen Sie klare Zeichenklassen wie [^\\s@]+ und verankern Sie Ihre Muster."
        ]
      }
    ],
    faq: [
      ["Warum findet meine Regex ohne g-Flag nur einen Treffer?", "Ohne das globale Flag (g) stoppt RegExp.exec() nach dem allerersten Treffer — genau wie String.prototype.match() im JS-Code."],
      ["Wann sollte ich das u-Flag (Unicode) aktivieren?", "Immer bei nicht-lateinischen Schriften (Arabisch, Hindi, CJK), Umlauten/Akzenten oder Emojis — ohne u zerlegt JavaScript 4-Byte-Emojis in zwei UTF-16-Einheiten."],
      ["Nutzt der Quicktoolls Regex-Tester dieselbe Engine wie mein Browser?", "Ja. Er verwendet die native JavaScript-RegExp-Engine Ihres Browsers, sodass Syntax und benannte Gruppen exakt übereinstimmen."],
      ["Werden meine Testtexte an einen Server gesendet?", "Nein. Alles läuft lokal in Ihrem Browser."]
    ],
    conclusion: "Prüfen Sie jede Capture-Gruppe und jeden Randfall vor dem Commit. Testen Sie Ihre Muster live im Quicktoolls Regex-Tester."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Unix-Timestamp: Sekunden vs. Millisekunden erklärt",
    meta: "Vermeiden Sie 1970- und Jahr-56000-Datumsbugs: 10-stellige Unix-Sekunden vs. 13-stellige JavaScript-Millisekunden, UTC und ISO 8601.",
    intro: "Wenn Ihre App plötzlich den 20. Januar 1970 — oder das Jahr 56.942 — als Anmeldedatum anzeigt, liegt fast sicher die klassische Verwechslung beim Unix-Timestamp vor. Sekunden (10 Stellen) und Millisekunden (13 Stellen) sehen in JSON-Logs zum Verwechseln ähnlich aus, bringen aber Ablaufzeiten, Charts und JWTs durcheinander.",
    sections: [
      {
        h2: "Sekunden vs. Millisekunden in verbreiteten Sprachen & APIs",
        table: {
          headers: ["Plattform / Standard", "Standard-Einheit", "Beispiel (2026-11-30T12:00:00Z)", "Stellen"],
          rows: [
            ["JavaScript (Date.now())", "Millisekunden", "1796040000000", "13 Stellen"],
            ["Java / Kotlin (System.currentTimeMillis)", "Millisekunden", "1796040000000", "13 Stellen"],
            ["Python (time.time()) / PHP / Go", "Sekunden", "1796040000", "10 Stellen"],
            ["JWT (exp, iat, nbf) & Stripe API", "Sekunden", "1796040000", "10 Stellen"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Sekunden", "1796040000", "10 Stellen"]
          ]
        }
      },
      {
        h2: "Warum Sekunden in new Date() den Januar 1970 anzeigen",
        p: [
          "JavaScripts new Date(value) erwartet Millisekunden. Übergeben Sie einen 10-stelligen Unix-Timestamp wie 1796040000 direkt an new Date(1796040000), interpretiert JavaScript ihn als 1,79 Milliarden Millisekunden (~20,7 Tage nach dem 1. Januar 1970). Die Multiplikation mit 1000 löst das sofort: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Schritt für Schritt: Jeden Epoch-Timestamp oder jedes ISO-Datum umrechnen",
        steps: [
          "Öffnen Sie den Quicktoolls Unix-Timestamp-Konverter und fügen Sie einen 10-stelligen, 13-stelligen, negativen (vor 1970) Wert oder ein ISO 8601-Datum ein.",
          "Belassen Sie die Einheit auf Automatisch erkennen oder erzwingen Sie Sekunden bzw. Millisekunden (nützlich für Daten nahe 1970).",
          "Lesen Sie Unix-Sekunden, Unix-Millisekunden, ISO 8601 (UTC), UTC-Zeit, Ortszeit und relative Zeitangabe auf einen Blick ab.",
          "Klicken Sie auf Aktuelle Zeit verwenden für einen frischen Epoch-Wert oder Alles kopieren für einen Bug-Report."
        ]
      }
    ],
    faq: [
      ["Was ist ein negativer Unix-Timestamp?", "Ein negativer Unix-Timestamp steht für ein Datum vor dem 1. Januar 1970 UTC — etwa entspricht -86400 Sekunden dem 31. Dezember 1969, 00:00:00 UTC."],
      ["Werden Unix-Timestamps von Zeitzonen oder Sommerzeit beeinflusst?", "Nein. Ein Unix-Epoch-Timestamp wird immer in UTC gezählt. Zeitzonen greifen erst bei der lesbaren Darstellung für Menschen."],
      ["Was ist das Jahr-2038-Problem?", "Vorzeichenbehaftete 32-Bit-Integer laufen bei 2.147.483.647 (19. Januar 2038 UTC) über. Moderne 64-Bit-Systeme und JavaScript-IEEE-754-Zahlen verarbeiten Daten Jahrtausende darüber hinaus problemlos."],
      ["Konvertiert Quicktoolls Timestamps lokal?", "Ja. Das gesamte Datumsparsing und die Zeitzonen-Formatierung laufen lokal in Ihrem Browser."]
    ],
    conclusion: "Prüfen Sie jeden Epoch-Wert in Sekunden, Millisekunden, UTC und Ortszeit ganz ohne Konsolen-Einzeiler im Quicktoolls Unix-Timestamp-Konverter."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "SQL-Abfragen sauber formatieren für klare Code-Reviews",
    meta: "Verwandeln Sie unleserliche einzeilige SQL-Queries in sauber eingerückte Klauseln — inklusive Strings, Kommentaren und Operatoren lokal.",
    intro: "Eine 600 Zeichen lange einzeilige SQL-Abfrage aus einem ORM-Log oder BI-Dashboard ist kaum zu debuggen — ein verrutschtes OR oder eine falsche JOIN-Bedingung kann Umsatzzahlen unbemerkt verdoppeln. Saubere SQL-Formatierung macht Logikfehler bei Debugging und Code-Reviews sofort sichtbar.",
    sections: [
      {
        h2: "5 SQL-Formatierungsregeln erfahrener Entwickler",
        steps: [
          "Schreiben Sie SQL-Schlüsselwörter groß (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) und Tabellen- sowie Spaltennamen klein oder in snake_case.",
          "Beginnen Sie jede Hauptklausel (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) auf einer eigenen Zeile.",
          "Rücken Sie boolesche Bedingungen (AND, OR, ON) unter WHERE und JOIN eine Ebene ein, damit die Filterlogik sofort ins Auge fällt.",
          "Verwenden Sie sprechende Tabellen-Aliase (u für users, o für orders statt kryptischer a, b, c) und qualifizieren Sie Spalten bei Multi-Table-Joins.",
          "Lassen Sie String-Literale und Kommentare unberührt — führen Sie nie blindes Suchen-und-Ersetzen auf rohem SQL aus."
        ]
      },
      {
        h2: "Vorher & Nachher: Warum Formatierung Bugs aufdeckt",
        table: {
          headers: ["Unformatierte Log-Abfrage", "Lesbare formatierte Struktur"],
          rows: [
            ["Fehlende Klammern um OR kaum erkennbar", "Jedes AND/OR steht eingerückt auf einer eigenen Zeile"],
            ["JOIN-Bedingungen mitten in der Zeile vergraben", "LEFT JOIN und ON sauber untereinander ausgerichtet"],
            ["Code-Review-Diffs zeigen die ganze Query als geändert", "Zeilen-Diffs markieren exakt den geänderten Filter"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: SQL-Abfragen privat formatieren",
        p: [
          "Öffnen Sie den Quicktoolls SQL-Formatierer, fügen Sie Ihre Abfrage aus Logs oder psql ein und klicken Sie auf SQL formatieren. Der Lexer-basierte Formatierer bewahrt Strings in Anführungszeichen ('a = b'), -- Zeilenkommentare, /* Blockkommentare */ und Mehrzeichen-Operatoren (!=, <>, <=, >=, ::), sodass Sie das Ergebnis lokal kopieren oder als .sql-Datei laden können, ohne Schemanamen hochzuladen."
        ]
      }
    ],
    faq: [
      ["Verändert der SQL-Formatierer Text innerhalb einfacher Anführungszeichen?", "Nein. String-Literale, doppelt gequotete oder geklammerte Bezeichner sowie SQL-Kommentare werden separat tokenisiert und bleiben unversehrt."],
      ["Beschädigt er PostgreSQL-Casts (::) oder !=-Operatoren?", "Nein. Mehrzeichen-Operatoren wie !=, <>, <=, >=, :=, => und :: werden sauber erhalten."],
      ["Wird meine Datenbankabfrage auf einen Server hochgeladen?", "Nein. Die Formatierung läuft lokal im Browser, sodass interne Tabellennamen und Daten niemals übertragen werden."],
      ["Validiert das Tool SQL gegen mein konkretes Datenbankschema?", "Es formatiert SQL-Syntax für bessere Lesbarkeit; prüfen Sie Schema und Performance immer mit EXPLAIN oder in Ihrer Staging-Datenbank."]
    ],
    conclusion: "Machen Sie Ihre nächste Abfrage einfacher lesbar, prüfbar und wartbar. Fügen Sie rohes SQL zur sofortigen lokalen Formatierung in den Quicktoolls SQL-Formatierer ein."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "CSS und HTML minifizieren für schnellere Ladezeiten",
    meta: "Verkleinern Sie CSS- und HTML-Dateien sicher — mit Erhalt von calc(), .card :hover und <script> — für bessere Core Web Vitals.",
    intro: "Jedes Kilobyte render-blockierendes CSS verzögert First Contentful Paint (FCP) und Largest Contentful Paint (LCP), besonders im Mobilfunknetz. Beim Minifizieren von CSS und HTML werden Kommentare, Einrückungen und überflüssige Semikolons entfernt — oft 15–35 % weniger Dateigröße noch vor Gzip oder Brotli.",
    sections: [
      {
        h2: "Was sichere CSS- & HTML-Minifizierung entfernt vs. bewahrt",
        table: {
          headers: ["Code-Element", "Aktion beim Minifizieren", "Warum es wichtig ist"],
          rows: [
            ["/* CSS-Kommentare */ & <!-- HTML-Kommentare -->", "Entfernt (behält <!--[if]>)", "Kein Laufzeiteffekt; reine Byte-Ersparnis"],
            ["Leerzeichen um { } ; , in CSS-Deklarationen", "Entfernt", "Kompakter Output ohne Änderung der Kaskade"],
            ["Leerzeichen vor : in Selektoren (.card :hover)", "Bleibt erhalten!", "Weglassen würde Descendant-:hover zu .card:hover ändern"],
            ["Leerzeichen in calc(100% - 20px)", "Bleiben erhalten!", "CSS calc() verlangt Leerzeichen um + und -"],
            ["<script>, <style>, <pre>, <textarea>", "Unverändert erhalten", "Verhindert defekte JS-Syntax oder Codeblöcke"],
            ["Leerzeichen zwischen <b>Hallo</b> <i>Welt</i>", "Auf 1 Leerzeichen reduziert", "Verhindert das Zusammenkleben zu HalloWelt"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Stylesheets und Markup lokal minifizieren",
        steps: [
          "Öffnen Sie den Quicktoolls CSS-Minifier (für Stylesheets) oder HTML-Minifier (für Markup-Snippets).",
          "Fügen Sie Ihren Quellcode ein und klicken Sie auf CSS minifizieren bzw. HTML minifizieren.",
          "Prüfen Sie die genaue Byte-Ersparnis (vorher → nachher sowie Prozentwert) in der Statusleiste.",
          "Klicken Sie auf Ergebnis kopieren oder Herunterladen, um die minifizierte .css- oder .html-Datei zu speichern."
        ]
      },
      {
        h2: "Lohnt sich Minifizierung trotz Brotli oder Gzip am Server?",
        p: [
          "Ja. Zwar komprimieren Brotli und Gzip wiederholte Leerzeichen sehr gut, doch vorheriges Minifizieren spart zusätzlich 5–15 % Übertragungsvolumen und verkürzt die Parse-Zeit auf langsameren Smartphone-CPUs."
        ]
      }
    ],
    faq: [
      ["Zerstört der Quicktoolls CSS-Minifier Custom-Property-Space-Toggles wie --x: ;?", "Nein. Der zustandsbasierte Minifier bewahrt gezielte Leerzeichen zwischen : und ; sowie Strings in Anführungszeichen und url(...)-Werte."],
      ["Kann der HTML-Minifier Inline-JavaScript in <script>-Tags beschädigen?", "Nein. Rohtext-Tags (<script>, <style>, <pre>, <code> und <textarea>) werden exakt unverändert übernommen."],
      ["Sollte ich minifizierte Dateien später direkt bearbeiten?", "Nein. Pflegen Sie immer lesbare Quelldateien in Git und behandeln Sie minifizierten Code als Deployment-Artefakt."],
      ["Werden meine Stylesheets oder Templates hochgeladen?", "Nein. Beide Minifier laufen komplett offline in Ihrem Browser."]
    ],
    conclusion: "Streichen Sie überflüssige Bytes aus Ihren Stylesheets und Templates ohne Risiko — direkt im Browser mit dem CSS- und HTML-Minifier von Quicktoolls."
  },
  "base64-encoding-explained-for-developers": {
    title: "Base64-Kodierung erklärt: UTF-8, URL-Safe & Praxis",
    meta: "Verstehen Sie Base64, den Unterschied zu Base64URL für JWTs und URLs, korrekte UTF-8-Kodierung und warum Base64 keine Verschlüsselung ist.",
    intro: "Base64 begegnet Webentwicklern überall: in HTTP-Basic-Auth-Headern, JWT-Segmenten, Kubernetes Secrets, E-Mail-Anhängen (MIME) und Inline Data URIs. Gleichzeitig wird Base64 häufig missverstanden — vor allem bei Unicode-Text und beim Thema Sicherheit.",
    sections: [
      {
        h2: "Was Base64 wirklich tut (und warum es KEINE Verschlüsselung ist)",
        p: [
          "Base64 übersetzt beliebige Binärbytes in 64 druckbare ASCII-Zeichen (A–Z, a–z, 0–9, +, / sowie = zum Auffüllen), damit Binärdaten textbasierte Protokolle wie JSON, HTTP-Header oder SMTP-E-Mails unbeschadet passieren.",
          "Base64 bietet keinerlei Vertraulichkeit: Jeder kann es ohne Schlüssel sofort zurückwandeln. Nutzen Sie Base64 niemals, um Passwörter oder API-Keys zu „verstecken“."
        ]
      },
      {
        h2: "Standard-Base64 vs. Base64URL",
        table: {
          headers: ["Variante", "62. & 63. Zeichen", "Padding (=)", "Typischer Einsatz"],
          rows: [
            ["Standard-Base64 (RFC 4648 §4)", "+ und /", "Meist erforderlich", "HTTP Basic Auth, MIME-E-Mail, Data URIs, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- und _", "Oft weggelassen", "JWT Header & Payloads, OAuth PKCE, URL-Parameter"]
          ]
        }
      },
      {
        h2: "Warum JavaScripts btoa() bei Emojis und Umlauten scheitert",
        p: [
          "Die Browser-Funktion btoa() akzeptiert nur Latin-1-Zeichen (0–255) und wirft bei Emojis, Arabisch, Hindi oder CJK einen InvalidCharacterError. Sauberes Kodieren wandelt den String zuerst per TextEncoder in UTF-8-Bytes um — genau das erledigt Quicktoolls Base64 kodieren & dekodieren automatisch."
        ]
      },
      {
        h2: "Schritt für Schritt: UTF-8 & Base64URL lokal kodieren oder dekodieren",
        steps: [
          "Öffnen Sie Quicktoolls Base64 kodieren & dekodieren und wählen Sie Standard-Base64 oder URL-sicheres Base64.",
          "Geben Sie UTF-8-Text (inkl. nicht-lateinischer Schriften oder JSON) im Kodieren-Feld ein oder fügen Sie Base64 im Dekodieren-Feld ein.",
          "Kopieren Sie das Live-Ergebnis — fehlerhafte Zeichen oder ungültige UTF-8-Sequenzen werden sofort gemeldet."
        ]
      }
    ],
    faq: [
      ["Macht Base64 meinen Text kleiner oder komprimiert es ihn?", "Nein. Base64 vergrößert Daten um etwa 33 %, da aus jeweils 3 Binärbytes 4 ASCII-Zeichen entstehen."],
      ["Warum enden manche Base64-Strings auf = oder ==?", "Das = füllt den letzten 4-Zeichen-Block auf, wenn die Byte-Länge nicht durch 3 teilbar ist. Base64URL lässt das Padding häufig weg."],
      ["Eignet sich Base64 zum Speichern von Passwörtern?", "Niemals. Passwörter müssen mit einem langsamen, gesalzenen Hash-Verfahren (Argon2id, bcrypt oder scrypt) gesichert werden — nie mit Base64."],
      ["Sendet Quicktoolls meine Base64-Strings an einen Server?", "Nein. Kodieren und Dekodieren laufen zu 100 % lokal im Browser."]
    ],
    conclusion: "Kodieren Sie UTF-8-Text oder dekodieren Sie Base64- und Base64URL-Strings sauber und ohne Server-Upload mit Quicktoolls Base64 kodieren & dekodieren."
  },
  "seo-url-slug-best-practices-guide": {
    title: "SEO URL-Slug Best Practices: Saubere Permalinks",
    meta: "Schreiben Sie lesbare SEO-URL-Slugs: Bindestriche vs. Unterstriche, optimale Länge, Stoppwörter und saubere Umlaut-Transliteration.",
    intro: "Ein sauberer URL-Slug verrät Lesern und Google schon vor dem Klick, worum es auf der Seite geht. Chaotische Slugs mit Großbuchstaben, kryptischen IDs, Unterstrichen oder 18-Wort-Überschriften wirken in Suchergebnissen wenig vertrauenswürdig und brechen beim Teilen leicht um. Mit wenigen klaren Regeln gelingt jeder Permalink.",
    sections: [
      {
        h2: "7 Regeln für starke SEO-URL-Slugs",
        steps: [
          "Bindestriche (-) statt Unterstriche (_) nutzen: Google empfiehlt ausdrücklich Bindestriche als Worttrenner, damit Suchmaschinen einzelne Wörter klar erkennen.",
          "Nur Kleinbuchstaben und Ziffern verwenden: Linux-Webserver unterscheiden Groß- und Kleinschreibung, was bei gemischter Schreibweise zu Duplicate Content führt.",
          "Slugs kurz halten (3–6 aussagekräftige Wörter, möglichst unter 60 Zeichen), damit sie in Such-Snippets vollständig sichtbar bleiben.",
          "Das Hauptthema natürlich einbauen — niemals Keywords künstlich aneinanderreihen.",
          "Überflüssige Füllwörter („der“, „die“, „ein“, „in“) streichen, solange die Aussage klar und natürlich lesbar bleibt.",
          "Umlaute und Sonderzeichen transliterieren (é → e, ß → ss, ø → o), damit ASCII-sichere URLs entstehen, die beim Kopieren nicht zu hässlichen %C3%A9-Ketten werden.",
          "Jahreszahlen in zeitlosen Slugs vermeiden (besser /seo-url-slug-guide/ als /seo-url-slug-guide-2026/), damit Updates ohne 301-Weiterleitung möglich bleiben."
        ]
      },
      {
        h2: "Gute vs. schlechte URL-Slugs",
        table: {
          headers: ["Artikeltitel", "Schwacher Slug", "Sauberer SEO-Slug"],
          rows: [
            ["10 Wege für eine schnellere Website", "/10_Wege_Schnellere_Website_2026/", "/schnellere-website/"],
            ["Café & Straße Guide", "/caf%C3%A9-%26-stra%C3%9Fe/", "/cafe-strasse-guide/"],
            ["Monatliche Kreditrate berechnen", "/post?id=4821", "/monatliche-kreditrate-berechnen/"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Saubere Slugs automatisch erzeugen",
        p: [
          "Öffnen Sie den Quicktoolls URL-Slug-Generator, fügen Sie Ihre Überschrift ein, aktivieren Sie bei Bedarf Füllwörter entfernen und Nur ASCII (Akzente transliterieren), legen Sie optional eine Maximallänge fest (es wird sauber an Wortgrenzen gekürzt) und klicken Sie auf Slug kopieren."
        ]
      }
    ],
    faq: [
      ["Sollte ich bestehende URL-Slugs ändern, die bereits bei Google ranken?", "Ändern Sie gut rankende URLs nur bei echtem Bedarf. Falls eine Umbenennung nötig ist, richten Sie zwingend eine permanente 301-Weiterleitung von der alten auf die neue URL ein."],
      ["Sind Bindestriche für SEO wirklich besser als Unterstriche?", "Ja. Googles offizielle Dokumentation zur URL-Struktur rät ausdrücklich zu Bindestrichen (-) statt Unterstrichen (_) als Worttrenner."],
      ["Sollte ich Stoppwörter aus jeder URL entfernen?", "Nur wenn der Sinn erhalten bleibt. „Die“ in „beste-kaffeemuehlen“ wegzulassen hilft; „ohne“ in „pdf-unterschreiben-ohne-ausdrucken“ zu streichen würde die Bedeutung verfälschen."],
      ["Unterstützt der URL-Slug-Generator auch nicht-englische Titel?", "Ja. Er beherrscht Unicode-Slugs (inkl. Arabisch und Devanagari) sowie optionale ASCII-Transliteration für europäische Zeichen wie ä, ö, ü, ß, ø, æ und ł."]
    ],
    conclusion: "Verwandeln Sie jede Überschrift in einer Sekunde in einen sauberen, suchmaschinenfreundlichen Permalink mit dem Quicktoolls URL-Slug-Generator."
  },
  "compare-two-text-files-find-differences": {
    title: "Zwei Texte online vergleichen und jede Änderung finden",
    meta: "Vergleichen Sie zwei Versionen eines Vertrags, Artikels oder einer Konfigurationsdatei zeilenweise — lokal und privat im Browser.",
    intro: "Wenn ein Kunde einen „nur leicht angepassten“ Vertrag zurückschickt oder ein Kollege eine Konfigurationsdatei ohne Änderungsverfolgung editiert, übersieht man beim bloßen Querlesen fast immer eine geänderte Zahl oder ein ausgetauschtes Wort. Ein Browser-Diff-Checker hebt jede Ergänzung und Löschung sofort hervor.",
    sections: [
      {
        h2: "Wann ein zeilenweiser Textvergleich Sie vor Fehlern bewahrt",
        p: [
          "Verträge & Freelance-Entwürfe: Prüfen Sie sofort, ob Zahlungsziele, Haftungsgrenzen oder Liefertermine stillschweigend geändert wurden.",
          "Lektorat & Übersetzungen: Sehen Sie auf einen Blick, was zwischen Entwurf 1 und Entwurf 2 gestrafft wurde.",
          "Konfigurations- & .env-Dateien: Vergleichen Sie Staging- und Produktions-JSON oder .env-Dateien lokal, ohne Geheimnisse an fremde Diff-Websites zu senden."
        ]
      },
      {
        h2: "Schritt für Schritt: Privaten Textvergleich starten",
        steps: [
          "Öffnen Sie den Quicktoolls Text-Diff-Checker und fügen Sie das Original links unter Originaltext sowie die geänderte Fassung unter Geänderter Text ein.",
          "Aktivieren Sie passende Optionen: Groß-/Kleinschreibung ignorieren, Überflüssige Leerzeichen ignorieren (ideal bei geänderter Einrückung) oder Nur geänderte Zeilen anzeigen für lange Dateien.",
          "Klicken Sie auf Texte vergleichen, um farblich markierte Ergänzungen (+) und Löschungen (−) mit exakten Zeilennummern und Zählung zu sehen."
        ]
      },
      {
        h2: "Die richtigen Vergleichsoptionen wählen",
        table: {
          headers: ["Szenario", "Groß-/Kleinschreibung ignor.", "Leerzeichen ignor.", "Nur Änderungen"],
          rows: [
            ["Vertrags- / Rechtsprüfung", "Aus", "Aus", "An (bei langen Dokumenten)"],
            ["Code oder JSON-Config", "Aus", "Optional", "An"],
            ["Blogtext / redaktionelle Prüfung", "Optional", "An", "Aus (Kontext behalten)"]
          ]
        }
      }
    ],
    faq: [
      ["Werden meine vertraulichen Verträge oder Config-Dateien hochgeladen?", "Nein. Der Diff-Algorithmus läuft vollständig in Ihrem Browser-Tab ohne jegliche Netzwerkverbindung."],
      ["Kann ich zwei lange, mehrseitige Dokumente vergleichen?", "Ja. Aktivieren Sie Nur geänderte Zeilen anzeigen, um direkt zu den modifizierten Absätzen zu springen, ohne unveränderte Passagen zu scrollen."],
      ["Warum wird jede Zeile als geändert markiert, obwohl nur ein Wort anders ist?", "Prüfen Sie, ob eine Version zusätzliche Leerzeichen am Zeilenende oder andere Einrückungen enthält — die Option Überflüssige Leerzeichen ignorieren filtert dieses Rauschen heraus."],
      ["Kann ich unsauberen Text vor dem Vergleich bereinigen?", "Ja. Bereinigen Sie beide Fassungen zuerst im Quicktoolls Text-Bereiniger, falls eine davon aus einem PDF kopiert wurde."]
    ],
    conclusion: "Übersehen Sie nie wieder eine versteckte Änderung. Fügen Sie beide Fassungen in den Quicktoolls Text-Diff-Checker ein und erkennen Sie jeden Unterschied lokal in Sekunden."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "Text aus PDF oder Word sauber bereinigen",
    meta: "Beheben Sie kaputte Zeilenumbrüche, doppelte Leerzeichen, typografische Anführungszeichen und HTML-Reste aus kopiertem PDF- oder Word-Text.",
    intro: "Wer einen Absatz aus einem PDF kopiert, erhält fast immer Zeichensalat: harte Zeilenumbrüche mitten im Satz, doppelte Leerzeichen, geschwungene Anführungszeichen und überflüssige Leerzeilen. Alles manuell mit der Rücktaste zu korrigieren kostet Nerven — ein dedizierter Text-Bereiniger räumt ganze Seiten mit einem Klick auf.",
    sections: [
      {
        h2: "Warum Kopieren aus PDFs jede Zeile zerreißt",
        p: [
          "Anders als Word oder HTML speichern PDF-Dateien keine fließenden Absätze, sondern platzieren jede Textzeile an festen X/Y-Koordinaten auf der Seite. Beim Kopieren fügt der PDF-Viewer am Ende jeder sichtbaren Zeile einen harten Umbruch ein — so zerfällt ein einziger Absatz in zwölf abgehackte Zeilen."
        ]
      },
      {
        h2: "Typische Copy-Paste-Probleme und ihre Lösung",
        table: {
          headers: ["Problem", "Typische Quelle", "Option im Quicktoolls Text-Bereiniger"],
          rows: [
            ["Abgebrochene Zeilen mitten im Satz", "PDF-Viewer & Plain-Text-E-Mails", "Umgebrochene Zeilen verbinden"],
            ["Doppelte oder dreifache Leerzeichen", "Blocksatz in PDFs & OCR", "Mehrfache Leerzeichen reduzieren + Zeilen trimmen"],
            ["Typografische Anführungszeichen (“ ” ‘ ’) in Code/CSV", "Microsoft Word & Google Docs", "Anführungszeichen begradigen"],
            ["Verbliebene <span>- oder <p>-Tags", "Webseiten & Rich-Text-Editoren", "HTML-Tags entfernen"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Unsauberen Text in Sekunden aufräumen",
        steps: [
          "Öffnen Sie den Quicktoolls Text-Bereiniger und fügen Sie Ihren Text in das obere Feld ein.",
          "Aktivieren Sie die gewünschten Regeln (Zeilen trimmen und Mehrfache Leerzeichen reduzieren sind standardmäßig an; ergänzen Sie Umgebrochene Zeilen verbinden für PDF-Text oder Anführungszeichen begradigen für Code).",
          "Prüfen Sie das Live-Ergebnis im Ausgabefeld und klicken Sie auf Kopieren."
        ]
      }
    ],
    faq: [
      ["Fügt „Umgebrochene Zeilen verbinden“ auch getrennte Absätze zusammen?", "Leerzeilen zwischen Absätzen bleiben als Absatzgrenzen erhalten; nur einzelne harte Umbrüche innerhalb eines Absatzes werden sauber zu Fließtext verbunden."],
      ["Warum verursachen typografische Anführungszeichen Fehler in JSON, SQL oder CSV?", "Programmiersprachen und Parser erwarten gerade ASCII-Anführungszeichen (\" und '), keine typografischen Zeichen (“ und ”) aus Word."],
      ["Kann ich auch doppelte Zeilen entfernen oder Listen sortieren?", "Ja. Mit den Quicktoolls Zeilen-Tools sortieren Sie alphabetisch, entfernen Duplikate oder fügen Präfixe und Suffixe hinzu."],
      ["Wird mein eingefügter Text gespeichert oder hochgeladen?", "Nein. Die Bereinigung läuft vollständig lokal per JavaScript in Ihrem Browser."]
    ],
    conclusion: "Schluss mit dem manuellen Ausbessern zerhackter PDF-Zeilen. Fügen Sie Ihren Text in den Quicktoolls Text-Bereiniger ein und kopieren Sie in Sekunden sauberen Fließtext."
  },
  "how-compound-interest-works-with-examples": {
    title: "Zinseszins einfach erklärt: Formel, Beispiele & Tabelle",
    meta: "Sehen Sie an konkreten Beispielen, wie der Zinseszins Ersparnisse wachsen lässt — inklusive monatlicher vs. jährlicher Verzinsung und Rechner.",
    intro: "Zinseszins bedeutet, dass Sie nicht nur auf Ihre ursprüngliche Einzahlung Zinsen erhalten, sondern auch auf die bereits angesammelten Zinsen. Über 5, 10 oder 30 Jahre — ob auf dem Tagesgeldkonto, im ETF-Sparplan oder in der Altersvorsorge — lässt dieser Schneeballeffekt aus regelmäßigen Sparraten ein beachtliches Vermögen entstehen.",
    sections: [
      {
        h2: "Die Zinseszinsformel verständlich erklärt",
        p: [
          "Für eine Einmalanlage ohne weitere Einzahlungen lautet die Formel A = P × (1 + r / n)^(n × t). Dabei ist P das Startkapital, r der jährliche Zinssatz als Dezimalzahl (z. B. 0,07 für 7 %), n die Anzahl der Zinsperioden pro Jahr (12 bei monatlich, 1 bei jährlich) und t die Laufzeit in Jahren.",
          "Kommen monatliche Sparraten hinzu, verzinst sich jede neue Einzahlung ab ihrem Zeitpunkt mit — deshalb macht ein um nur 5 Jahre früherer Start einen riesigen Unterschied."
        ]
      },
      {
        h2: "Praxisbeispiel: 5.000 $ Start + 250 $/Monat bei 7 % p. a. (monatlich verzinst)",
        table: {
          headers: ["Anlagehorizont", "Gesamteinzahlung", "Erzielte Zinsen", "Endkapital"],
          rows: [
            ["5 Jahre", "20.000 $", "4.987 $", "24.987 $"],
            ["10 Jahre", "35.000 $", "18.319 $", "53.319 $"],
            ["20 Jahre", "65.000 $", "85.427 $", "150.427 $"],
            ["30 Jahre", "95.000 $", "250.552 $", "345.552 $"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Eigenen Spar- oder Anlageplan simulieren",
        steps: [
          "Öffnen Sie den Quicktoolls Zinseszinsrechner und tragen Sie Startkapital sowie monatliche Sparrate ein.",
          "Geben Sie den erwarteten jährlichen Zinssatz (%) und die Laufzeit in Jahren an.",
          "Wählen Sie das Zinsintervall (Monatlich, Vierteljährlich, Täglich oder Jährlich), um Endsummen zu vergleichen und Einzahlungen direkt dem Zinsgewinn gegenüberzustellen."
        ]
      }
    ],
    faq: [
      ["Wie viel Unterschied macht monatliche gegenüber jährlicher Verzinsung?", "Bei 7 % über 20 Jahre auf 10.000 $ wächst das Kapital bei jährlicher Verzinsung auf 38.697 $, bei monatlicher hingegen auf 40.387 $ — ein Vorteil von 1.690 $."],
      ["Was ist die 72er-Regel?", "Teilen Sie 72 durch Ihren jährlichen Zinssatz, um grob zu ermitteln, nach wie vielen Jahren sich Ihr Kapital verdoppelt: Bei 7 % verdoppelt sich das Geld etwa alle 10,3 Jahre."],
      ["Berücksichtigt der Rechner Inflation oder Steuern?", "Er berechnet das nominale Wachstum; für die reale Kaufkraft ziehen Sie einfach die erwartete Inflation (z. B. 2,5–3 %) vom jährlichen Zinssatz ab."],
      ["Werden meine Finanzdaten gespeichert oder versendet?", "Nein. Alle Berechnungen erfolgen privat in Ihrem Browser."]
    ],
    conclusion: "Spielen Sie verschiedene Sparraten und Renditen direkt durch im kostenlosen Quicktoolls Zinseszinsrechner."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Monatliche Kreditrate und Gesamtzinsen berechnen",
    meta: "Verstehen Sie, wie Effektivzins, Laufzeit und Tilgung Ihre Monatsrate bei Auto-, Raten- und Immobilienkrediten beeinflussen — mit Beispielen.",
    intro: "Wer vor einem Autokredit, Ratenkredit oder einer Baufinanzierung nur auf die monatliche Rate schaut, tappt leicht in die Kostenfalle. Eine Laufzeitverlängerung von 3 auf 6 Jahre senkt zwar die Monatsrate, kann aber die gesamten Zinskosten mehr als verdoppeln. Wer Rate und Gesamtzinsen vorab berechnet, schützt sein Budget.",
    sections: [
      {
        h2: "Wie die Tilgung bei einem Annuitätendarlehen funktioniert",
        p: [
          "Bei einem Festzins-Annuitätendarlehen bleibt Ihre Monatsrate jeden Monat gleich und berechnet sich nach M = P × [r(1 + r)^n] / [(1 + r)^n − 1], wobei P die Kreditsumme, r der monatliche Zinssatz (Jahreszins ÷ 12) und n die Gesamtzahl der Monatsraten ist.",
          "In den ersten Monaten fließt ein größerer Anteil der Rate in die Zinsen; mit sinkender Restschuld wächst der Tilgungsanteil kontinuierlich an."
        ]
      },
      {
        h2: "Praxisbeispiel: 25.000 $ Autokredit zu 6,5 % nach Laufzeit",
        table: {
          headers: ["Laufzeit", "Monatsrate", "Gesamtzinsen", "Gesamtkosten"],
          rows: [
            ["36 Monate (3 Jahre)", "766,23 $", "2.584 $", "27.584 $"],
            ["48 Monate (4 Jahre)", "592,87 $", "3.458 $", "28.458 $"],
            ["60 Monate (5 Jahre)", "489,15 $", "4.349 $", "29.349 $"],
            ["72 Monate (6 Jahre)", "420,25 $", "5.258 $", "30.258 $"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Kreditangebote in Sekunden vergleichen",
        steps: [
          "Öffnen Sie den Quicktoolls Kreditrechner und geben Sie Kreditsumme, jährlichen Zinssatz (%) und Laufzeit in Jahren ein.",
          "Vergleichen Sie Monatsrate, Gesamtzinsen und Gesamtrückzahlung für zwei oder drei verschiedene Laufzeiten.",
          "Testen Sie einen um 0,5 % oder 1 % niedrigeren Zinssatz, um zu sehen, wie viel ein Bankenvergleich über die gesamte Laufzeit spart."
        ]
      }
    ],
    faq: [
      ["Was passiert bei einem Zinssatz von 0 %?", "Bei 0 % Finanzierung ergibt sich die Monatsrate einfach aus Kreditsumme geteilt durch die Anzahl der Monate — ganz ohne Zinsen."],
      ["Was ist der Unterschied zwischen Sollzins und Effektivzins (APR)?", "Der Sollzins beschreibt die reine Verzinsung der Kreditsumme; der Effektivzins (APR) berücksichtigt zusätzlich Nebenkosten und Gebühren und eignet sich daher besser zum Angebotsvergleich."],
      ["Enthält eine Immobilienrate bereits Grundsteuer und Versicherungen?", "Standard-Kreditrechner ermitteln Zins und Tilgung; planen Sie Grundsteuer, Wohngebäudeversicherung und Hausgeld separat für Ihr monatliches Wohnbudget ein."],
      ["Werden meine Kreditdaten auf einem Server gespeichert?", "Nein. Alle Berechnungen laufen lokal in Ihrem Browser."]
    ],
    conclusion: "Vergleichen Sie Monatsraten und Gesamtzinsen, bevor Sie unterschreiben. Rechnen Sie Ihre genauen Zahlen durch im Quicktoolls Kreditrechner."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Prozentrechnung: Erhöhung, Rabatt & Marge berechnen",
    meta: "Schnelle Formeln und Praxisbeispiele für prozentuale Veränderung, kombinierte Rabatte, Mehrwertsteuer sowie Aufschlag vs. Marge.",
    intro: "Prozentrechnung sorgt im Alltag oft für Stolperfallen — nicht weil das Rechnen schwer ist, sondern weil sich die Bezugsgröße ändert. Eine Preiserhöhung um 25 % gefolgt von 25 % Rabatt führt NICHT zurück zum Ausgangspreis, und 20 % Rabatt plus 10 % Extra-Rabatt ergeben 28 % Nachlass, nicht 30 %.",
    sections: [
      {
        h2: "Die 4 wichtigsten Prozentformeln für den Alltag",
        table: {
          headers: ["Fragestellung", "Formel", "Rechenbeispiel"],
          rows: [
            ["Wie viel sind X % von Y?", "(X ÷ 100) × Y", "15 % von 240 $ = 36 $"],
            ["X sind wie viel % von Y?", "(X ÷ Y) × 100", "45 sind 22,5 % von 200"],
            ["Prozentuale Zunahme / Abnahme", "((Neu − Alt) ÷ Alt) × 100", "80 $ → 100 $ = +25 %"],
            ["Preis nach D % Rabatt", "Original × (1 − D ÷ 100)", "120 $ mit 20 % Rabatt = 96 $"]
          ]
        }
      },
      {
        h2: "Warum +25 % und danach −25 % unter dem Startpreis landet",
        p: [
          "Starten Sie bei 100 $. Ein Aufschlag von 25 % erhöht den Preis auf 125 $. Ziehen Sie nun 25 % von 125 $ ab: 25 % von 125 $ sind 31,25 $, es bleiben also 93,75 $ — nicht 100 $. Da der Abschlag auf einer größeren Basis wirkt, sind prozentuale Gewinne und Verluste nie symmetrisch."
        ]
      },
      {
        h2: "Kalkulationsaufschlag vs. Gewinnmarge (für Selbstständige)",
        p: [
          "Kostet ein Produkt im Einkauf 60 $ und wird für 100 $ verkauft, beträgt Ihr Gewinn 40 $. Der Aufschlag auf den Einkaufspreis (Markup) liegt bei 40 $ ÷ 60 $ = 66,7 %, die Gewinnmarge bezogen auf den Umsatz hingegen bei 40 $ ÷ 100 $ = 40 %. Wer beides verwechselt, kalkuliert schnell zu knapp."
        ]
      }
    ],
    faq: [
      ["Wie funktionieren gestaffelte Rabatte (z. B. 20 % + extra 10 %)?", "Multiplizieren Sie die Restfaktoren: 0,80 × 0,90 = 0,72 — das entspricht 28 % Gesamtrabatt und nicht 30 %."],
      ["Wie berechne ich den ursprünglichen Preis vor einem Rabatt?", "Teilen Sie den reduzierten Preis durch (1 − Rabattsatz). Kostet ein Artikel nach 20 % Rabatt noch 80 $, lag der Originalpreis bei 80 $ ÷ 0,80 = 100 $."],
      ["Kann ich auch Umsatzsteuer und Trinkgeld berechnen?", "Ja. Quicktoolls bietet dafür eigene Tools: Rabattrechner, Mehrwertsteuerrechner und Trinkgeldrechner."],
      ["Unterstützt der Rechner auch negative prozentuale Veränderungen?", "Ja. Geben Sie einfach alten und neuen Wert ein, um exakte prozentuale Anstiege oder Rückgänge zu sehen."]
    ],
    conclusion: "Prüfen Sie jede prozentuale Änderung, Marge oder Rabattaktion in Sekunden ohne Formel-Zweifel im Quicktoolls Prozentrechner."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Mittelwert, Median, Modus & Standardabweichung erklärt",
    meta: "Verstehen Sie Mittelwert vs. Median, Stichproben- vs. Populations-Standardabweichung und IQR-Ausreißer — kompakt mit Beispielen.",
    intro: "Die Aussage „Das Durchschnittsgehalt liegt bei 95.000 $“ führt völlig in die Irre, wenn ein Vorstand 1,2 Millionen verdient und zehn Mitarbeitende 55.000 $. Wer weiß, wann der Median aussagekräftiger ist als der Mittelwert — und wann die Stichproben- statt Populations-Standardabweichung zählt — zieht aus Rohdaten verlässliche Schlüsse.",
    sections: [
      {
        h2: "Mittelwert, Median oder Modus: Welches Lagemaß passt?",
        table: {
          headers: ["Kennzahl", "Berechnung", "Am besten geeignet bei"],
          rows: [
            ["Mittelwert (Durchschnitt)", "Summe aller Werte ÷ Anzahl", "Weitgehend symmetrischen Daten ohne extreme Ausreißer"],
            ["Median", "Mittlerer Wert nach Sortierung", "Schiefen Daten mit Ausreißern (Gehälter, Immobilien, Latenzen)"],
            ["Modus", "Häufigster Wert / häufigste Werte", "Kategorialen oder diskreten Daten (Schuhgrößen, Bewertungen)"]
          ]
        }
      },
      {
        h2: "Stichproben- vs. Populations-Standardabweichung (N − 1 vs. N)",
        p: [
          "Die Standardabweichung misst, wie stark Werte um den Mittelwert streuen. Verwenden Sie die Populations-Standardabweichung (Division durch N) nur, wenn Sie tatsächlich jedes einzelne Element der Grundgesamtheit erfasst haben (z. B. alle 25 Schüler einer Klasse).",
          "Nutzen Sie die Stichproben-Standardabweichung (Division durch N − 1, Bessel-Korrektur), sobald Ihre Zahlen eine Stichprobe aus einer größeren Grundgesamtheit sind (z. B. 100 befragte Kunden). Bei nur einem Datenpunkt ist sie mathematisch undefiniert (—)."
        ]
      },
      {
        h2: "Ausreißer mit der 1,5 × IQR-Regel erkennen",
        p: [
          "Der Interquartilsabstand (IQR = Q3 − Q1) umfasst die mittleren 50 % Ihrer Daten. Jeder Wert unterhalb von Q1 − 1,5 × IQR oder oberhalb von Q3 + 1,5 × IQR wird als statistischer Ausreißer markiert und sollte auf Tippfehler oder Besonderheiten geprüft werden."
        ]
      }
    ],
    faq: [
      ["Warum zeigt Quicktoolls „—“ für die Stichprobenvarianz an, wenn ich nur 1 Zahl eingebe?", "Die Stichprobenvarianz teilt durch (N − 1); bei N = 1 wäre das eine Division durch Null, daher ist das korrekte Ergebnis undefiniert (—) und nicht 0."],
      ["Kann ein Datensatz keinen oder mehrere Modi haben?", "Ja. Kommt jeder Wert gleich oft vor, gibt es keinen Modus; liegen zwei Werte an der Spitze gleichauf, spricht man von einer bimodalen Verteilung."],
      ["Wie trenne ich Zahlen beim Einfügen in den Statistikrechner?", "Kommas, Leerzeichen, Semikolons und Zeilenumbrüche funktionieren alle — Sie können direkt eine Spalte aus Excel oder Google Sheets einfügen."],
      ["Werden meine Daten zur Berechnung hochgeladen?", "Nein. Alle statistischen Berechnungen laufen lokal in Ihrem Browser."]
    ],
    conclusion: "Fügen Sie beliebige Zahlenreihen in den Quicktoolls Statistikrechner ein und erhalten Sie Mittelwert, Median, Modus, Quartile, IQR-Grenzen und Standardabweichungen sofort."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "CSV sauber in JSON konvertieren für APIs und Web-Apps",
    meta: "Wandeln Sie CSV-Tabellen (Komma, Semikolon oder Tab) lokal in valides JSON um — ohne Kommas in Anführungszeichen zu zerstören.",
    intro: "Tabellenkalkulationen eignen sich hervorragend für Produktkataloge, Kundenlisten oder Übersetzungstabellen, doch Web-Apps und REST-APIs erwarten JSON. Einfache Split-by-Comma-Skripte scheitern, sobald eine Beschreibung ein Komma, Anführungszeichen oder das europäische Semikolon enthält. So wandeln Sie CSV zuverlässig in JSON um.",
    sections: [
      {
        h2: "Warum naives CSV-Parsing bei echten Tabellen scheitert",
        p: [
          "RFC-4180-konforme CSV-Dateien erlauben Kommas und sogar Zeilenumbrüche innerhalb von Anführungszeichen (wie \"Berlin, DE\"), maskierte Anführungszeichen (\"\") und verschiedene Trennzeichen — Excel im deutschsprachigen Raum exportiert standardmäßig Semikolons (;) statt Kommas (,).",
          "Der Quicktoolls CSV ↔ JSON-Konverter erkennt das Trennzeichen automatisch über mehrere Zeilen hinweg unter Beachtung von Anführungszeichen, ohne Spalten zu verschieben."
        ]
      },
      {
        h2: "CSV- vs. JSON-Struktur im direkten Vergleich",
        table: {
          headers: ["Aspekt", "CSV (tabellarisch)", "JSON (Array von Objekten)"],
          rows: [
            ["Ideal für", "Excel, Google Sheets, Massenexporte", "APIs, JavaScript-/Python-Apps, NoSQL"],
            ["Spaltenköpfe", "Erste Textzeile", "Schlüssel in jedem JSON-Objekt wiederholt"],
            ["Verschachtelte Daten", "Nicht nativ unterstützt", "Unterstützt verschachtelte Objekte & Arrays"],
            ["Formelsicherheit", "Zellen ab = können Excel-Formeln auslösen", "Reine Datenstrings, keine Formelausführung"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: CSV in JSON (oder JSON zurück in CSV) wandeln",
        steps: [
          "Öffnen Sie den Quicktoolls CSV ↔ JSON-Konverter und fügen Sie Ihre CSV-Daten ein oder ziehen Sie eine .csv-Datei hinein (lokale Verarbeitung).",
          "Klicken Sie auf CSV → JSON, um ein sauber formatiertes JSON-Array aus Objekten anhand Ihrer Kopfzeile zu erzeugen.",
          "Andersherum nötig? Fügen Sie ein JSON-Array ein und klicken Sie auf JSON → CSV — der Export schützt Kommas sowie Tabellenformeln und lässt negative Zahlen wie -42 unverändert.",
          "Klicken Sie auf Kopieren oder Herunterladen, um Ihre .json- oder .csv-Datei zu speichern."
        ]
      }
    ],
    faq: [
      ["Funktioniert CSV zu JSON auch mit Semikolon-getrennten Excel-Exporten?", "Ja. Der Parser erkennt Komma, Semikolon und Tabulator automatisch und respektiert Felder in Anführungszeichen."],
      ["Kann ich eine große CSV-Tabelle vor dem Konvertieren prüfen?", "Ja. Öffnen Sie den Quicktoolls CSV-Viewer, um Spalten zuerst in einer durchsuch- und sortierbaren Tabelle zu inspizieren."],
      ["Was passiert, wenn mein JSON verschachtelte Objekte enthält?", "Beim Konvertieren von JSON nach CSV werden verschachtelte Werte sauber serialisiert, sodass keine Daten still verloren gehen."],
      ["Werden meine Tabellendaten auf einen Server hochgeladen?", "Nein. Die Umwandlung läuft zu 100 % lokal im Browser — Kundenlisten und Preisdaten bleiben privat."]
    ],
    conclusion: "Machen Sie aus Tabellen im Handumdrehen API-fertiges JSON — oder exportieren Sie JSON zurück nach Excel — privat mit dem Quicktoolls CSV ↔ JSON-Konverter."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "WCAG-Farbkontraste einfach erklärt (AA vs. AAA Guide)",
    meta: "Erfüllen Sie WCAG 2.1 & 2.2 AA (4,5:1) und AAA (7:1) Kontrastanforderungen für lesbare Websites, Barrierefreiheit und Dark Mode.",
    intro: "Hellgrauer Text auf weißem Hintergrund wirkt auf einem kalibrierten Monitor vielleicht minimalistisch, wird aber am Smartphone in der Sonne — oder für hunderte Millionen Menschen mit Sehschwäche — unlesbar. Klare WCAG-Kontrastverhältnisse verbessern Barrierefreiheit und Conversion-Raten gleichermaßen.",
    sections: [
      {
        h2: "WCAG 2.1 / 2.2 Kontrast-Schwellenwerte auf einen Blick",
        table: {
          headers: ["Inhaltstyp", "WCAG AA (gesetzlicher Standard)", "WCAG AAA (erhöht)"],
          rows: [
            ["Normaler Fließtext (< 18 pt / < 24 px)", "4,5 : 1", "7,0 : 1"],
            ["Großer Text (≥ 18 pt / 24 px oder ≥ 14 pt / 18,66 px fett)", "3,0 : 1", "4,5 : 1"],
            ["UI-Komponenten, Rahmen & Icons (SC 1.4.11)", "3,0 : 1", "3,0 : 1"]
          ]
        }
      },
      {
        h2: "Warum WCAG AA (4,5:1) weltweit der Maßstab ist",
        p: [
          "WCAG 2.1 Stufe AA bildet die Grundlage für das Barrierefreiheitsstärkungsgesetz (BFSG) und den European Accessibility Act (EAA), die US-Normen ADA und Section 508 sowie britische, kanadische (AODA) und australische Vorgaben.",
          "Der Quicktoolls Kontrastprüfer verwendet den exakten sRGB-Linearisierungsschwellenwert von WCAG 2.1/2.2 (0,04045), sodass Ihre Ergebnisse offiziellen Audits entsprechen."
        ]
      },
      {
        h2: "Schritt für Schritt: Marken-Farbpaare prüfen und korrigieren",
        steps: [
          "Öffnen Sie den Quicktoolls Farbkontrast-Prüfer und geben Sie Text-HEX sowie Hintergrund-HEX ein (oder nutzen Sie die Farbwähler und den Tauschen-Button).",
          "Prüfen Sie das Live-Kontrastverhältnis (von 1:1 bis 21:1) und die vier AA/AAA-Badges für normalen und großen Text.",
          "Fällt eine Markenfarbe auf Weiß durch AA (z. B. helles Orange oder Cyan mit weißer Schrift), dunkeln Sie den Button leicht ab oder wechseln Sie die Schriftfarbe auf #111827, bis mindestens 4,5:1 erreicht sind."
        ]
      }
    ],
    faq: [
      ["Was ist das höchstmögliche Kontrastverhältnis?", "Reines Schwarz (#000000) auf reinem Weiß (#FFFFFF) erreicht das Maximum von 21:1."],
      ["Müssen Markenlogos oder deaktivierte Buttons ebenfalls 4,5:1 erfüllen?", "Laut WCAG 2.1 SC 1.4.3 sind rein dekorative Elemente, inaktive/deaktivierte Steuerelemente und Wort-/Bildmarken ausgenommen — dennoch verbessert gute Lesbarkeit die UX."],
      ["Gilt 4,5:1 auch für den Dark Mode?", "Ja. Prüfen Sie besonders gedämpfte Sekundärtexte und Platzhalter im Dark Mode — dunkles Grau auf dunklem Schiefer fällt oft unter 3:1."],
      ["Kann ich aus einer Markenfarbe eine komplette barrierefreie Palette erstellen?", "Ja. Kombinieren Sie den Quicktoolls Farbpaletten-Generator mit dem Kontrastprüfer, um Abstufungen direkt zu testen."]
    ],
    conclusion: "Prüfen Sie jedes Text-, Button- und Dark-Mode-Farbpaar in Sekunden mit dem Quicktoolls Farbkontrast-Prüfer."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Moderne CSS-Verläufe & Box-Shadows: Praxis-Guide",
    meta: "Erstellen Sie sanfte lineare, radiale und konische CSS-Gradients sowie realistische Karten-Schatten ohne matschige Farben oder schwere Bilder.",
    intro: "Fein abgestimmte CSS-Verläufe und dezente Box-Shadows verleihen Web-Oberflächen Tiefe und Hierarchie, ohne eine einzige Bilddatei zu laden. Der Unterschied zwischen veralteten 2010er-Schlagschatten und modernem UI-Design liegt in Winkel, Deckkraft, negativem Spread und Farbharmonie.",
    sections: [
      {
        h2: "3 Tipps für sanfte, leuchtende CSS-Verläufe",
        p: [
          "1. Bleiben Sie innerhalb von 30–60 Grad auf dem Farbkreis (z. B. Indigo #4f46e5 zu Cyan #06b6d4): Ein direkter Verlauf zwischen Komplementärfarben (Rot zu Grün) erzeugt in der Mitte ein matschiges Grau.",
          "2. Nutzen Sie 135deg-Linearverläufe für natürliches Licht von oben links auf Hero-Karten und Buttons.",
          "3. Probieren Sie konische Verläufe (conic-gradient) für subtile Ringe, Fortschrittsanzeigen und Akzentrahmen."
        ]
      },
      {
        h2: "Box-Shadow-Rezepte für moderne UI-Karten",
        table: {
          headers: ["Stil", "Offset / Blur / Spread", "Deckkraft", "Ideal für"],
          rows: [
            ["Sanft angehobene Karte", "0px 10px 15px -3px", "10–20 %", "Inhaltskarten, Preistabellen"],
            ["Schwebendes Modal / Popover", "0px 20px 35px -8px", "20–28 %", "Dialoge, Dropdown-Menüs"],
            ["Harter Neo-Brutalismus-Offset", "8px 8px 0px 0px", "100 %", "Markante Badges & CTAs"],
            ["Innenliegender Fokus (inset)", "inset 0px 2px 6px 0px", "12–18 %", "Gedrückte Buttons & Eingabefelder"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Reines CSS visuell bauen und kopieren",
        steps: [
          "Öffnen Sie den Quicktoolls CSS-Verlaufs-Generator, wählen Sie Linear, Radial oder Konisch, setzen Sie bis zu 5 Farbstopps und kopieren Sie die fertige background-Regel.",
          "Öffnen Sie den Quicktoolls CSS-Box-Shadow-Generator, um X/Y-Versatz, Weichzeichner, Spread, Farbe und Deckkraft einzustellen — oder starten Sie von einer Vorlage — und kopieren Sie die exakte box-shadow-Regel.",
          "Prüfen Sie den Textkontrast stets über dem hellsten und dunkelsten Punkt Ihres Verlaufs mit dem Farbkontrast-Prüfer."
        ]
      }
    ],
    faq: [
      ["Warum macht ein negativer Spread (z. B. -3px) Kartenschatten eleganter?", "Ein leichter negativer Spread zieht den Schatten seitlich etwas nach innen und ahmt natürliches Deckenlicht nach, statt einen verschwommenen Kranz um alle vier Seiten zu legen."],
      ["Bremsen CSS-Verläufe die Ladezeit der Seite aus?", "Nein. CSS-Verläufe werden nativ vom Browser-Compositor gerendert, ganz ohne Bild-Downloads."],
      ["Wie gestaltet man Box-Shadows im Dark Mode?", "Kombinieren Sie auf dunklen Flächen dezent dunklere Schatten mit einer feinen hellen 1px-Kontur (z. B. rgba(255,255,255,0.08)), damit Karten klar abgegrenzt bleiben."],
      ["Kann ich mein fertiges CSS danach noch minifizieren?", "Ja. Fügen Sie Ihr Stylesheet vor dem Deployment einfach in den Quicktoolls CSS-Minifier ein."]
    ],
    conclusion: "Gestalten Sie scharfe Verläufe und geschichtete Schatten interaktiv statt im Blindflug mit den CSS-Generatoren von Quicktoolls."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "Arbeitstage zwischen zwei Daten berechnen (mit Feiertagen)",
    meta: "Zählen Sie Werktage zwischen zwei Daten ohne Wochenenden (Sa–So oder Fr–Sa) und benutzerdefinierte Feiertage — exakt und ohne Fehler.",
    intro: "Wenn ein Vertrag „Lieferung binnen 15 Werktagen“ nennt oder die Personalabteilung Urlaubstage rund um Feiertage berechnet, führt das Abzählen am Wandkalender schnell zu Fehlern — besonders über Monatswechsel, Schaltjahre und unterschiedliche regionale Wochenenden hinweg.",
    sections: [
      {
        h2: "Enddatum inklusive oder exklusive: den klassischen 1-Tag-Fehler vermeiden",
        p: [
          "Der häufigste Planungsfehler ist die Frage, ob das Enddatum mitzählt. Von Montag bis Freitag sind es 4 verstrichene Tage (exklusive — üblich bei Lieferzeiten wie „trifft in 4 Werktagen ein“), aber 5 Arbeitstage (inklusive — maßgeblich für Urlaubstage und Sprint-Kapazität).",
          "Der Quicktoolls Arbeitstage-Rechner bietet eine klare Option „Enddatum ebenfalls mitzählen“, sodass sowohl HR- als auch Logistikteams exakt die richtige Zahl erhalten."
        ]
      },
      {
        h2: "Regionale Wochenend-Regelungen weltweit",
        table: {
          headers: ["Region", "Standard-Wochenende", "Arbeitswoche"],
          rows: [
            ["EU, USA, UK, Kanada, Australien, VAE", "Samstag & Sonntag", "Montag – Freitag (5 Tage)"],
            ["Saudi-Arabien, Ägypten, Katar, Kuwait, Jordanien", "Freitag & Samstag", "Sonntag – Donnerstag (5 Tage)"],
            ["Teile Indiens & Einzelhandel", "Nur Sonntag", "Montag – Samstag (6 Tage)"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Arbeitstage ohne Feiertage zählen",
        steps: [
          "Öffnen Sie den Quicktoolls Arbeitstage-Rechner und wählen Sie Startdatum sowie Enddatum.",
          "Wählen Sie die passende Wochenend-Regel (Samstag & Sonntag, Freitag & Samstag oder Nur Sonntag) und aktivieren Sie bei Bedarf „Enddatum ebenfalls mitzählen“.",
          "Fügen Sie gesetzliche oder betriebliche Feiertage (ein JJJJ-MM-TT-Datum pro Zeile) in das Ausschlussfeld ein — ungültige Angaben werden automatisch markiert.",
          "Prüfen Sie die exakte Zahl an Arbeitstagen, Kalendertagen, Wochenendtagen und abgezogenen Feiertagen und klicken Sie auf Ergebnis kopieren."
        ]
      }
    ],
    faq: [
      ["Was passiert, wenn ein Feiertag auf ein Wochenende fällt?", "Der Rechner zieht zuerst die Wochenendtage ab, sodass ein Feiertag am Samstag oder Sonntag niemals doppelt abgezogen wird."],
      ["Verfälscht die Zeitumstellung (Sommer-/Winterzeit) die Anzahl der Arbeitstage?", "Nein. Alle Berechnungen erfolgen in UTC-Kalendertagen, sodass Zeitumstellungen keine Abweichungen um einen Tag erzeugen."],
      ["Was passiert, wenn das Enddatum vor dem Startdatum liegt?", "Quicktoolls berechnet automatisch die absolute Spanne zwischen beiden Daten und weist auf die vertauschte Reihenfolge hin."],
      ["Kann ich auch einen Countdown bis zu einer Deadline anzeigen?", "Ja. Nutzen Sie Quicktoolls Tage bis zum Datum für einen Live-Countdown in Tagen, Stunden und Minuten."]
    ],
    conclusion: "Berechnen Sie Projektfristen, SLAs und Urlaubstage in Sekunden fehlerfrei mit dem Quicktoolls Arbeitstage-Rechner."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Sicheres Passwort erstellen (Länge vs. Komplexität)",
    meta: "Erfahren Sie, warum Passwortlänge komplizierte Sonderzeichen schlägt, wie Entropie funktioniert und wie Sie Passwörter lokal generieren.",
    intro: "Jahrzehntelang zwangen Websites Nutzer zu kurzen, kryptischen Passwörtern wie P@ssw0rd! — schwer zu merken für Menschen, aber von modernen GPUs in Sekunden geknackt. Aktuelle NIST-Richtlinien drehen diese Regel um: Länge und echter Zufall schlagen clevere Zeichenersetzungen jedes Mal.",
    sections: [
      {
        h2: "Warum Länge Komplexität schlägt (Entropie-Mathematik)",
        p: [
          "Die Passwortstärke wird in Entropie-Bits gemessen: Entropie = Länge × log₂(Zeichenvorrat). Vier zusätzliche Zufallszeichen vervielfachen den Rateaufwand exponentiell — weit stärker, als ein „a“ durch „@“ zu ersetzen.",
          "Moderne Offline-GPU-Cluster prüfen über 10 Milliarden schwache Hash-Versuche pro Sekunde, während gedrosselte Online-Logins etwa 100 Versuche pro Stunde zulassen. Hohe Entropie schützt Ihr Konto selbst dann, wenn eine Passwortdatenbank abfließt."
        ]
      },
      {
        h2: "Passwortlänge & geschätzte Offline-Knackzeit (10 Mrd./Sek.)",
        table: {
          headers: ["Passwort-Stil", "Länge", "Ca. Entropie", "Offline-Brute-Force-Zeit"],
          rows: [
            ["Alltagswort + Ziffern (z. B. Sommer2026!)", "11 Zeichen", "< 30 Bit (Wörterbuch)", "Sekunden bis Minuten"],
            ["8 Zufallszeichen (gemischt + Symbole)", "8 Zeichen", "~52 Bit", "Wenige Tage"],
            ["14 Zufallszeichen (gemischt + Symbole)", "14 Zeichen", "~91 Bit", "Milliarden Jahre"],
            ["16–20 Zufallszeichen (Passwortmanager)", "16–20 Zeichen", "105–131 Bit", "Praktisch unknackbar"]
          ]
        }
      },
      {
        h2: "Schritt für Schritt: Passwörter privat erzeugen und prüfen",
        steps: [
          "Öffnen Sie den Quicktoolls Passwort-Generator, der die kryptografische Browser-API crypto.getRandomValues() nutzt — niemals das vorhersagbare Math.random().",
          "Stellen Sie mindestens 16 Zeichen mit Groß-, Kleinbuchstaben, Ziffern und Symbolen ein (oder schließen Sie verwechselbare Zeichen wie l, 1, O, 0 zum Abtippen aus).",
          "Möchten Sie die Entropie eines bestehenden Passworts ohne Netzwerkübertragung prüfen? Fügen Sie es in den Quicktoolls Passwortstärke-Prüfer ein, um Entropie-Bits sowie realistische Offline- und Online-Knackzeiten lokal zu sehen."
        ]
      }
    ],
    faq: [
      ["Werden von Quicktoolls erzeugte Passwörter an einen Server gesendet?", "Niemals. Die Generierung nutzt lokal die Web Crypto API (crypto.getRandomValues) Ihres Browsers ohne jeglichen Netzwerkverkehr."],
      ["Sollte ich mein starkes Passwort alle 90 Tage wechseln?", "NIST SP 800-63B rät ausdrücklich von pauschalen Pflichtwechseln ab, da sie zu schwächeren, vorhersagbaren Mustern führen. Wechseln Sie sofort bei Verdacht auf ein Datenleck — und nutzen Sie pro Dienst ein eigenes Passwort."],
      ["Reicht eine zufällige Passphrase aus 4 Wörtern aus?", "Vier wirklich zufällige Wörter aus einer 7.776-Wörter-Diceware-Liste liefern ~51,7 Bit Entropie; 5–6 Zufallswörter erreichen 64–77+ Bit und lassen sich am Handy deutlich leichter tippen."],
      ["Was ist neben der Länge die wichtigste Sicherheitsregel?", "Verwenden Sie niemals dasselbe Passwort für zwei Dienste und aktivieren Sie Zwei-Faktor-Authentifizierung (2FA) für E-Mail, Banking und Arbeitskonten."]
    ],
    conclusion: "Schluss mit schwachen oder wiederverwendeten Passwörtern. Erzeugen Sie kryptografisch zufällige Passwörter ab 16 Zeichen lokal mit einem Klick im Quicktoolls Passwort-Generator."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Metrisch in Imperial umrechnen: Alltagstabelle",
    meta: "Praktische Umrechnungstabelle für cm in Zoll, kg in Pfund, Celsius in Fahrenheit, km in Meilen und Liter in Gallonen — plus Live-Rechner.",
    intro: "Ob beim Nachbacken eines US-Rezepts, beim Ablesen von Meilen im Mietwagen, beim internationalen Paketversand oder am Thermostat im Urlaub: Das sichere Umrechnen zwischen metrischem System (SI) und imperialen bzw. US-Einheiten verhindert teure Irrtümer.",
    sections: [
      {
        h2: "Alltags-Umrechnungstabelle Metrisch ↔ Imperial",
        table: {
          headers: ["Kategorie", "Metrische Einheit", "Imperiales / US-Äquivalent", "Schnelle Kopfrechen-Regel"],
          rows: [
            ["Länge", "1 Zoll (Inch) = 2,54 cm", "1 Meter ≈ 3,281 Fuß", "10 cm ≈ 4 Zoll"],
            ["Entfernung", "1 km ≈ 0,6214 Meilen", "1 Meile = 1,609 km", "100 km/h ≈ 62 mph"],
            ["Gewicht", "1 kg ≈ 2,2046 lb", "1 lb = 453,6 g", "kg verdoppeln + 10 %"],
            ["Volumen (US)", "1 Liter ≈ 0,2642 US-Gal.", "1 US-Cup ≈ 236,6 mL", "4 Liter ≈ 1,06 US-Gal."],
            ["Temperatur", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (Raumtemp.)"]
          ]
        }
      },
      {
        h2: "Vorsicht bei US- vs. britischen (UK) Gallonen und Pints",
        p: [
          "Eine US-Gallone entspricht 3,785 Litern (16 US-Cups), eine britische Imperial-Gallone dagegen 4,546 Litern — ganze 20 % mehr! Prüfen Sie bei Rezepten oder Verbrauchsangaben immer, ob US- oder UK-Einheiten gemeint sind."
        ]
      },
      {
        h2: "Schritt für Schritt: Jede Einheit präzise umrechnen",
        steps: [
          "Öffnen Sie den Quicktoolls Einheitenumrechner und wählen Sie eine Kategorie: Länge, Gewicht, Temperatur, Fläche, Volumen, Geschwindigkeit, Datenspeicher oder Kraftstoffverbrauch.",
          "Geben Sie Ihren Wert ein (sowohl arabische als auch Standardziffern funktionieren) und wählen Sie Ausgangs- sowie Zieleinheit.",
          "Klicken Sie auf Tauschen, um die Richtung sofort umzukehren, und nutzen Sie die Plausibilitätsprüfung (das Tool warnt sogar bei Temperaturen unter dem absoluten Nullpunkt von −273,15 °C)."
        ]
      }
    ],
    faq: [
      ["Wie lautet die exakte Formel für Celsius in Fahrenheit?", "Multiplizieren Sie Grad Celsius mit 9/5 (1,8) und addieren Sie 32. Beispiel: 25 °C × 1,8 + 32 = 77 °F. Zurück rechnen Sie minus 32 und geteilt durch 1,8."],
      ["Wie viele Zentimeter sind 5 Fuß 9 Zoll?", "5 Fuß 9 Zoll = 69 Zoll; 69 × 2,54 = 175,26 cm."],
      ["Was ist der Unterschied zwischen MB (dezimal) und MiB (binär)?", "Speicherhersteller rechnen dezimal (1 MB = 1.000 KB), Betriebssysteme oft binär (1 MiB = 1.024 KiB) — deshalb zeigt eine 1-TB-Festplatte unter Windows etwa 931 GiB an."],
      ["Funktioniert der Quicktoolls Einheitenumrechner offline?", "Ja. Einmal geladen laufen alle Umrechnungen verzögerungsfrei direkt im Browser."]
    ],
    conclusion: "Erhalten Sie präzise Umrechnungen für Länge, Gewicht, Temperatur, Volumen, Geschwindigkeit und Datenmengen ganz ohne Auswendiglernen im Quicktoolls Einheitenumrechner."
  }
};
