# Alberto Averna, PhD

[Website](https://averna7.github.io/) · [Publications](https://averna7.github.io/#publications) · [Actions](https://github.com/Averna7/Averna7.github.io/actions)

## Aggiornare il sito da GitHub

Sul ramo master aprire il file, scegliere la matita, modificare solo il testo tra virgolette e scegliere Commit changes. Verificare la pubblicazione in Actions. Per le immagini usare Add file → Upload files nella cartella prevista.

- dist/profile.js contiene la frase di apertura e i paragrafi della biografia.
- dist/data.js contiene email e news.
- dist/app.js contiene i testi di Research, i titoli e i tre PMID in evidenza nella home.
- dist/alberto-averna.jpg e dist/cover.jpg sono ritratto e copertina. Per sostituirli mantenere nome e proporzioni.
- dist/style.css contiene colori e caratteri. Le onde nelle schede sono illustrazioni sintetiche.
- dist/publications.js è una copia generata. Per intervenire sull’elenco usare pubmed.json.
- Per vedere una copia locale eseguire `python3 -m http.server 8000 -d dist` e aprire http://localhost:8000/.

## Pubblicazioni e immagini
Ogni lunedì alle 05.17 UTC e a ogni push su master, sync.py cerca il nome completo e ORCID su PubMed, unisce gli ID inclusi ed esclude quelli in exclude di pubmed.json. Controllare periodicamente omonimie o lavori indicizzati con sole iniziali. Se i dati mancano, la build si ferma prima della pubblicazione. L'indice è generato nell'artefatto senza modificare il ramo. Eseguire sync.py solo in una copia di build.

Per aggiungere una figura caricare tramite GitHub in dist/figures un PNG, JPEG o WebP con il PMID come nome, per esempio 42648906.png. Un solo file per articolo. Aggiungere 42648906.txt per il testo alternativo in inglese. Usare materiale pubblicabile senza dati identificativi. Per aggiornare le news aggiungere un elemento in testa a news in dist/data.js con anno, titolo, sintesi, PMID (oppure 0) e identificativo del post, ad esempio 'urn:li:activity:7500124794017710080'.

## Contatti
Il form apre una bozza indirizzata ad alberto.averna@insel.ch. Per la consegna web diretta serve un endpoint HTTPS per moduli approvato e verificato con quell'indirizzo. Configurare CONTACT_ENDPOINT come URL pubblico in Settings → Secrets and variables → Actions → Variables, senza chiavi o segreti. Accetta POST con name, email, subject, message. Verificare prima dell'uso la consegna, la gestione spam e l'informativa privacy del servizio.

## News e LinkedIn

I quattro contenuti selezionati e il link alle attività sono disponibili senza credenziali. Per importare anche i post futuri serve un'app LinkedIn approvata per r_member_social, con il consenso del proprietario. La sessione del browser non abilita questa API.

In Settings → Secrets and variables → Actions impostare LINKEDIN_TOKEN come repository secret OAuth, LINKEDIN_AUTHOR come variabile nel formato urn:li:person:ID e LINKEDIN_VERSION come variabile per una versione supportata dell’API (default 202606). Non inserire il token nel codice. Rinnovarlo quando scade. Riferimento https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api

A ogni build si aggiungono ai quattro contenuti fissi fino a otto estratti di post pubblici personali con testo dal 18 dicembre 2026. L’integrazione ignora gli annunci e le condivisioni disabilitate. In assenza di autorizzazione o in caso di errore restano i contenuti fissi. Se un post viene ritirato, rimuovere la relativa scheda manuale e rilanciare il workflow. Verificare periodicamente le esecuzioni pianificate nella scheda Actions.
