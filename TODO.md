# TODO pinocaccia (appunti)

Aggiornato 7 dicembre 2026.

## Struttura del sito (decisa)
- **Blog** (`_posts/`): news e guide. Categorie: Normativa, News, Guide, Salute animali (peste suina, mixomatosi...), Cani, Recensioni.
- **Enciclopedia** (`_enciclopedia/`): schede stabili di specie, razze, fucili, attrezzatura. Non e' un blog: niente date.
- **Calendari venatori** (`_data/regioni.json` + `_pages/cal-*.md`): sezione separata, 20 regioni.
- **Strumenti** (`_pages/`): orari caccia, checklist; poi quiz esame venatorio.
- **Shop** (`_negozio/`): solo prodotti in libera vendita (niente armi e munizioni).

## Fatto
- Calendari: 20 pagine regione + hub 4x5 simmetrico.
- Fonti ufficiali 2026/27 per Veneto, Toscana, Piemonte, Lombardia, Emilia-Romagna, Basilicata; nota per il Lazio.
- Articoli: legge 157/92, come leggere un calendario.
- Link rotti sistemati: i link `/percorso/` senza baseurl nei post e il link Contatti dell'autore.

## Da fare (in ordine)
1. Calendari: compilare `periodi` (specie e date) leggendo i PDF ufficiali, una regione alla volta, riscrivendo. Poi le altre 13 regioni (fonte, note, stagione).
2. Link: riscrivere nei contenuti ogni link interno con `relative_url`, mai `/percorso/` nudo. Rifare il crawl dopo ogni deploy.
3. Calendari: aggiungere data di verifica e avviso "puo' essere cambiato" in ogni pagina (gia' presente in forma generale).
4. Blog: 10 news brevi riscritte con link alla fonte (riforma 157/92, sentenze TAR, chiusure anticipate).
5. Salute animali: peste suina africana, mixomatosi, trichinella, pseudorabbia.
6. Enciclopedia: foto e testi veri per le 9 voci di esempio; schede razza cani; calendario prove cinofile.
7. Guide: licenza di porto di fucile, tesserino venatorio, scelta dell'ATC, cucinare la selvaggina.
8. Elenco ATC, associazioni, poligoni per provincia.
9. Strumenti: quiz esame venatorio.
10. Newsletter e canale WhatsApp/Telegram.
11. Profitto: recensioni con link affiliati, shop (solo libera vendita), schede a pagamento per ATC e aziende, pubblicita' a traffico alto.

## Regole
- Testi riscritti, mai copiati dagli altri siti.
- Ogni pagina normativa: data di aggiornamento + link alla fonte ufficiale.
- Nessuna password o token nel repo.

## Da verificare subito (prossima sessione)
- Link a https://cialdecompatibili-netizen.github.io (senza /pinocaccia/) presente in tutte le pagine: trovare da dove arriva (probabile tema o site-name) e correggerlo.
- Ricontrollare il sito live dopo il deploy: calendari 4x5, articoli normativa, link Contatti dell'autore.
- Crawler per i link rotti: C:\Users\mirco\Desktop\claudetemp\crawl2.py (cerca i link senza /pinocaccia/).
- Calendari: il Lazio ha un ricorso al TAR, verificare che il testo sia ancora in vigore.
- Repo prestatemplate (privata) creata con solo README: https://github.com/cialdecompatibili-netizen/prestatemplate
