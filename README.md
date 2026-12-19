# Alberto Averna, PhD

[Website](https://albertoaverna.github.io/) · [Publications](https://albertoaverna.github.io/publications/) · [Actions](https://github.com/albertoaverna/albertoaverna.github.io/actions)

## Aggiornare il sito da GitHub

Sul ramo master aprire il file, scegliere la matita, modificare solo il testo tra virgolette e scegliere Commit changes. Verificare la pubblicazione in Actions. Per le immagini usare Add file → Upload files nella cartella prevista.

- dist/profile.js contiene la frase di apertura, la biografia, le due timeline e le sintesi dei tre articoli.
- dist/data.js contiene email e news.
- dist/app.js contiene i testi di Research ed Expertise, i titoli e i tre PMID in evidenza nella home.
- dist/alberto-averna.jpg e dist/cover.jpg sono ritratto e copertina. Per sostituirli mantenere nome e proporzioni.
- dist/style.css contiene colori e caratteri.
- dist/publications.js è una copia generata. Per intervenire sull’elenco usare pubmed.json.
- Per vedere una copia locale, in una copia temporanea della cartella con Node.js e Python 3 eseguire `python3 sync.py`, poi `python3 -m http.server 8000 -d dist` e aprire http://localhost:8000/.

## Pubblicazioni e immagini
Ogni lunedì alle 05.17 UTC e a ogni push su master, sync.py cerca il nome completo e ORCID su PubMed, unisce gli ID inclusi ed esclude quelli in exclude di pubmed.json. Controllare periodicamente omonimie o lavori indicizzati con sole iniziali. Se i dati mancano, la build si ferma prima della pubblicazione. Il sito generato viene pubblicato nel ramo gh-pages. Eseguire sync.py solo in una copia di build.

Per aggiungere una figura caricare tramite GitHub in dist/figures un PNG, JPEG o WebP con il PMID come nome, per esempio 42648906.png. Un solo file per articolo. Aggiungere 42648906.txt per il testo alternativo in inglese. Usare materiale pubblicabile senza dati identificativi. Per aggiornare le news aggiungere un elemento in testa a news in dist/data.js con anno, titolo, sintesi, PMID (oppure 0) e identificativo del post, ad esempio 'urn:li:activity:7500124794017710080'.

## Contatti
Il form apre una bozza indirizzata ad alberto.averna@insel.ch. Per la consegna web diretta serve un endpoint HTTPS per moduli approvato e verificato con quell'indirizzo. Configurare CONTACT_ENDPOINT come URL pubblico in Settings → Secrets and variables → Actions → Variables, senza chiavi o segreti. Accetta POST con name, email, subject, message. Verificare prima dell'uso la consegna, la gestione spam e l'informativa privacy del servizio.

## News e LinkedIn

I quattro contenuti selezionati e il link alle attività sono disponibili senza credenziali. Per importare anche i post futuri serve un'app LinkedIn approvata per r_member_social, con il consenso del proprietario. La sessione del browser non abilita questa API.

In Settings → Secrets and variables → Actions impostare LINKEDIN_TOKEN come repository secret OAuth, LINKEDIN_AUTHOR come variabile nel formato urn:li:person:ID e LINKEDIN_VERSION come variabile per una versione supportata dell’API (default 202606). Non inserire il token nel codice. Rinnovarlo quando scade. Riferimento https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api

A ogni build si aggiungono ai quattro contenuti fissi fino a otto estratti di post pubblici personali con testo dal 18 dicembre 2026. L’integrazione ignora gli annunci e le condivisioni disabilitate. In assenza di autorizzazione o in caso di errore restano i contenuti fissi. Se un post viene ritirato, rimuovere la relativa scheda manuale e rilanciare il workflow. Verificare periodicamente le esecuzioni pianificate nella scheda Actions.

## Figure dei metodi

Le figure pubblicate sono originali non modificate. Ogni scheda rimanda alla figura su PubMed Central e alla sua licenza. Per i riferimenti vedere methods.json, che associa il PMID alla fonte e alla firma SHA-256 del file. Per aggiungere nuove figure scegliere lo schema metodologico dopo aver letto la didascalia. Il numero della figura varia da articolo ad articolo. Per articoli privi di figura metodologica la scheda resta testuale. Le immagini con licenza CC BY-NC-ND sono incluse per uso accademico non commerciale e non rientrano nella licenza del codice.

## Pagine e indicizzazione

A ogni pubblicazione sync.py esegue build.cjs con Node.js per generare le pagine HTML, gli URL canonici, i dati strutturati, robots.txt e sitemap.xml. Modificare i sorgenti su master. I vecchi collegamenti con # continuano a funzionare. La mappa del sito è disponibile su https://albertoaverna.github.io/sitemap.xml.

## Scopus author metrics

The Monday deployment refreshes document count, citations and h-index for Scopus author 57219912392. Set SCOPUS_API_KEY in Settings → Secrets and variables → Actions → New repository secret. If Elsevier requires an institutional token for off-campus access, store it as SCOPUS_INST_TOKEN. Keep both out of the source code. Run Actions → Update PubMed and publish Pages → Run workflow for an immediate refresh. The Scopus step reports access errors separately. Only validated counts and their retrieval date reach Pages. On errors the previous dated snapshot is retained if available. Without a snapshot the site links directly to Scopus. PubMed counts refer only to the separate publication archive.
