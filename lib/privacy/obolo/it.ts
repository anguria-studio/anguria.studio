import type { OboloPrivacyPolicy } from "../obolo-policy";

export const policy: OboloPrivacyPolicy = {
  title: "Informativa sulla privacy di Obolo",
  description: "Come Obolo conserva i tuoi dati su Mac e iPhone, legge le email e i file che importi, usa la sincronizzazione facoltativa con iCloud e richiede loghi e tassi di cambio.",
  intro: [
    "Obolo è un’app di Anguria Studio per tenere traccia degli abbonamenti su Mac e iPhone. La tua libreria viene creata sul tuo dispositivo. Obolo non richiede un account Obolo e non invia ad Anguria Studio dati di analisi né rapporti sugli arresti anomali. Anguria Studio non usa i dati di Obolo per pubblicità o tracciamento e non li vende.",
  ],
  sections: {
    "on-your-mac": {
      heading: "Sul tuo Mac",
      blocks: [
        "Obolo conserva gli abbonamenti e le categorie che inserisci o importi, insieme a prezzi, date di rinnovo, note, link ed etichette dei metodi di pagamento. Conserva anche le immagini dei loghi, i tassi di cambio e le preferenze. Tiene traccia delle informazioni che inserisci senza collegarsi a conti di pagamento né elaborare pagamenti.",
        { kind: "p", runs: [
          "Obolo programma sul tuo Mac notifiche per i rinnovi. Le notifiche possono mostrare il nome dell’abbonamento e l’importo. Quando esegui ",
          { kind: "strong", text: "Show Next Renewal" },
          " in Comandi Rapidi, Obolo restituisce al tuo comando rapido il nome, la data di rinnovo e l’importo.",
        ] },
        { kind: "p", runs: [
          "Attiva ",
          { kind: "strong", text: "Add payments to a calendar" },
          " in ",
          { kind: "strong", text: "Settings → Reminders" },
          " per aggiungere gli eventi di rinnovo al calendario che hai scelto. Obolo richiede l’accesso completo a Calendario per poter aggiornare e rimuovere in seguito gli eventi che ha creato. Gli eventi includono il nome dell’abbonamento, l’importo e la valuta, le date, la frequenza di ripetizione, le note e gli eventuali avvisi che hai impostato. Il fornitore del servizio di calendario e le persone con cui condividi il calendario possono vedere questi dettagli anche se la sincronizzazione di Obolo con iCloud è disattivata. Usa ",
          { kind: "strong", text: "Remove calendar reminders" },
          " nello stesso pannello per rimuovere gli eventi di Obolo e disattivare la sincronizzazione con il calendario. Puoi anche gestire le autorizzazioni del calendario e delle notifiche nelle Impostazioni di Sistema di macOS.",
        ] },
        { kind: "p", runs: [
          "Obolo legge i file CSV e i backup che scegli sul tuo Mac. In ",
          { kind: "strong", text: "Settings → Data" },
          " puoi esportare un CSV o salvare un backup JSON nella posizione che preferisci. Il backup JSON non include le immagini dei loghi. Le esportazioni e i backup sono copie separate che puoi gestire nel Finder.",
        ] },
      ],
    },
    "email-and-file-import": {
      heading: "Importazione da email e file",
      blocks: [
        { kind: "p", runs: [
          "Quando avvii una scansione delle email su Mac o iPhone, Obolo si collega al tuo fornitore di posta tramite IMAP in sola lettura. La configurazione dell’account può usare il DNS per trovare il server di posta. Se scegli di memorizzare un account, Obolo ne conserva i dati di accesso nel Portachiavi di quel dispositivo. Su Mac puoi rimuovere un account in ",
          { kind: "strong", text: "Settings → Data" },
          ". Su iPhone puoi rimuoverlo nella schermata ",
          { kind: "strong", text: "Import" },
          ".",
        ] },
        { kind: "p", runs: [
          "Obolo analizza messaggi, PDF, estratti conto e screenshot sul dispositivo su cui li importi, usando Apple Intelligence quando è disponibile. Conserva su quel dispositivo i risultati dell’ultima scansione. Questi possono includere dettagli sul mittente e sull’account, oggetti dei messaggi, brevi estratti, date, importi e nomi dei file. Obolo non include nei risultati i messaggi completi né i documenti di origine. Su Mac, ",
          { kind: "strong", text: "Settings → Data → Last scan → Clear" },
          " rimuove i risultati salvati. Su iPhone, una nuova scansione delle email sostituisce i risultati precedenti delle email e l’eliminazione dell’app rimuove tutti i risultati salvati. Quando i risultati vengono rimossi o sostituiti, gli abbonamenti che hai già aggiunto restano.",
        ] },
      ],
    },
    "icloud-sync": {
      heading: "Sincronizzazione facoltativa con iCloud",
      blocks: [
        { kind: "p", runs: [
          { kind: "strong", text: "Sync with iCloud" },
          " è inizialmente disattivata su ogni dispositivo. Seleziona ",
          { kind: "strong", text: "Turn on" },
          " nella schermata Home vuota oppure usa ",
          { kind: "strong", text: "Settings → Data" },
          " su Mac o ",
          { kind: "strong", text: "Settings → Sync with iCloud" },
          " su iPhone. La sincronizzazione usa lo stesso Apple Account su ogni dispositivo. Prima della prima unione dei dati, Obolo crea una copia di sicurezza locale. Se entrambe le librerie contengono abbonamenti, Obolo mostra le modifiche proposte. Seleziona ",
          { kind: "strong", text: "Continue" },
          " per applicarle o ",
          { kind: "strong", text: "Cancel" },
          " per disattivare la sincronizzazione su questo dispositivo.",
        ] },
        "Obolo usa CloudKit di Apple per conservare questi dati nel tuo database privato di iCloud:",
        { kind: "ul", items: [
          "Dettagli degli abbonamenti, tra cui prezzi e storico dei prezzi, informazioni su rinnovi e promemoria, etichette dei metodi di pagamento, note e link",
          "Categorie e immagini dei loghi degli abbonamenti, comprese le immagini che scegli tu",
          "Tassi di cambio inseriti manualmente, valuta di base e anticipo predefinito dei promemoria",
        ] },
        { kind: "p", runs: [
          "Obolo usa anche un identificativo dell’account iCloud sul tuo dispositivo per rilevare i cambi di account. La sincronizzazione di Obolo con iCloud non include l’aspetto, le impostazioni di avvio, l’orario delle notifiche, la scelta del calendario, l’impostazione ",
          { kind: "strong", text: "Fetch logos" },
          ", i tassi di cambio automatici, le varianti scure dei loghi e i file di backup. Anguria Studio non può vedere i dati nel tuo database privato. Apple gestisce l’archiviazione su iCloud secondo la propria ",
          { kind: "link", text: "informativa sulla privacy", href: "https://www.apple.com/legal/privacy/" },
          ".",
        ] },
        { kind: "p", runs: [
          "Disattivando ",
          { kind: "strong", text: "Sync with iCloud" },
          ", interrompi la sincronizzazione di Obolo su quel dispositivo. La libreria locale e i dati già presenti su iCloud restano disponibili. Gli altri dispositivi su cui la sincronizzazione è attiva possono continuare a sincronizzarsi. Se la riattivi, Obolo può unire i dati conservati su iCloud a quelli della libreria locale.",
        ] },
      ],
    },
    "network-requests": {
      heading: "Richieste di loghi e tassi di cambio",
      blocks: [
        { kind: "p", runs: [
          { kind: "strong", text: "Icone dei siti web." },
          " Obolo parte dalla pagina iniziale del dominio indicato nel campo Website dell’abbonamento. Su Mac, se il campo è vuoto, usa il nome host del link di gestione. Segue i reindirizzamenti, cerca nella pagina i link alle icone e prova percorsi comuni come ",
          { kind: "code", text: "/favicon.ico" },
          ". Il sito può indirizzare Obolo a un altro host, per esempio a una rete di distribuzione dei contenuti. Questi host possono vedere il tuo indirizzo IP, l’indirizzo richiesto e le intestazioni standard della richiesta. Obolo invia le richieste direttamente dal tuo dispositivo senza usare cookie. Anguria Studio non ne riceve una copia. Obolo legge la pagina e i file delle icone senza eseguire gli script del sito.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Recupero dei loghi." },
          " Obolo richiede i loghi solo quando ",
          { kind: "strong", text: "Fetch logos from websites" },
          " è attiva. La trovi in ",
          { kind: "strong", text: "Settings → General" },
          " su Mac o in ",
          { kind: "strong", text: "Settings → Import & export" },
          " su iPhone. Nell’edizione del Mac App Store e nelle nuove librerie su iPhone questa impostazione è inizialmente disattivata. Nelle librerie su iPhone che contengono già abbonamenti e nelle edizioni di GitHub e Homebrew è inizialmente attiva. Puoi consentire le richieste di loghi anche nella schermata Home vuota o nel selettore dell’icona di un abbonamento. Quando la attivi, Obolo recupera i loghi mancanti in tutta la libreria. L’impostazione vale per un solo dispositivo e non viene inclusa nella sincronizzazione con iCloud né nei backup JSON. Se la disattivi, quel dispositivo non invia nuove richieste di loghi, comprese quelle per il catalogo e l’importazione. Le richieste già inviate possono essere completate. I loghi già scaricati restano e gli abbonamenti senza logo mostrano la propria iniziale.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Icone del catalogo." },
          " Su iPhone e nell’edizione diretta per Mac da GitHub o Homebrew, l’apertura di New Subscription o Import può avviare in background il download dei loghi del catalogo pubblico dei servizi, anche se annulli. L’elenco non dipende dalle tue email, dai tuoi file o dalla tua libreria. Su iPhone, ",
          { kind: "strong", text: "Fetch logos from websites" },
          " controlla questi download. L’edizione diretta per Mac ha anche un’opzione separata, ",
          { kind: "strong", text: "Settings → General → Prefetch catalog logos" },
          ". L’edizione del Mac App Store non esegue questi download.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Risultati dell’importazione." },
          " Su iPhone, quando ",
          { kind: "strong", text: "Fetch logos from websites" },
          " è attiva, Import può contattare i siti web degli esercenti suggeriti e dei fornitori di posta prima che tu aggiunga un abbonamento. Queste richieste possono rivelare quali servizi sono emersi da una scansione. Per evitarle su iPhone, disattiva ",
          { kind: "strong", text: "Fetch logos from websites" },
          " prima di aprire Import. L’edizione diretta per Mac ha un’opzione separata, ",
          { kind: "strong", text: "Settings → General → Fetch logos for import results" },
          ", inizialmente disattivata. Se in questa edizione la ricerca con Google è attiva, si applica anche alle richieste per il catalogo e l’importazione. In Import, l’edizione del Mac App Store usa i loghi già memorizzati nella cache. Su iPhone Obolo non ricorre mai a Google.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Icone della libreria." },
          " Quando ",
          { kind: "strong", text: "Fetch logos" },
          " è attiva, Obolo può recuperare un logo quando salvi un abbonamento in modalità logo al di fuori di Import, usi ",
          { kind: "strong", text: "Fetch logos" },
          " o lasci selezionata l’opzione ",
          { kind: "strong", text: "Fetch logos after import" },
          " per le importazioni CSV. Per un logo già presente o appena sincronizzato, può anche cercare sul sito una variante scura. Il nome host può contenere un sottodominio specifico della tua organizzazione. I siti che ricevono queste richieste applicano le proprie informative sulla privacy e possono conservare registri del server. Per evitare ricerche basate su un abbonamento, lascia vuoti il campo del sito web e il link di gestione e tieni disattivate le ricerche automatiche durante l’importazione.",
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Ricerca di icone con Google nell’edizione scaricata direttamente." },
          " Se l’icona del sito manca o è piccola, l’edizione scaricata direttamente può inviare a Google anche il dominio del servizio e le dimensioni dell’icona richiesta. Google riceve le normali informazioni di connessione, compreso il tuo indirizzo IP. Questa ricerca alternativa è attiva per impostazione predefinita. Puoi modificarla anche quando il recupero dei loghi è disattivato. Disattivala in ",
          { kind: "strong", text: "Settings → General → Look up missing logos with Google" },
          " per usare soltanto le icone dei siti web. L’edizione del Mac App Store usa la ricerca diretta sul sito descritta sopra e non ricorre a Google. ",
          { kind: "link", text: "Informativa sulla privacy di Google", href: "https://policies.google.com/privacy" },
        ] },
        { kind: "p", runs: [
          { kind: "strong", text: "Tassi di cambio." },
          " Gli aggiornamenti automatici dei tassi sono attivi per impostazione predefinita. Quando serve un tasso di cambio, Obolo invia a Frankfurter i codici della valuta di base e della valuta di destinazione. Il servizio dichiara di non conservare registri degli indirizzi IP o degli URL richiesti. Disattiva ",
          { kind: "strong", text: "Update rates automatically" },
          " in ",
          { kind: "strong", text: "Settings → Currencies" },
          " per interrompere le richieste. Puoi inserire i tassi manualmente. ",
          { kind: "link", text: "Informazioni di Frankfurter sulla privacy", href: "https://frankfurter.dev/#faq" },
        ] },
      ],
    },
    "retention-and-deletion": {
      heading: "Conservazione ed eliminazione",
      blocks: [
        { kind: "p", runs: [
          "Puoi eliminare singoli abbonamenti in Obolo. Se la sincronizzazione con iCloud è attiva, le modifiche e le eliminazioni vengono sincronizzate quando il Mac si connette. Per trovare la libreria locale e i relativi file, usa ",
          { kind: "strong", text: "Settings → Data → Stored at" },
          " per mostrarne la posizione nel Finder. Chiudi Obolo prima di eliminare questi dati locali. Le copie di sicurezza e le copie che hai esportato o salvato separatamente restano finché non le rimuovi.",
        ] },
        { kind: "p", runs: [
          "Se elimini l’app o disattivi la sincronizzazione, la copia su iCloud rimane. Per verificare se macOS consente di rimuovere i dati di Obolo da iCloud, apri ",
          { kind: "strong", text: "Impostazioni di Sistema" },
          ", fai clic sul tuo nome, poi su ",
          { kind: "strong", text: "iCloud → Gestisci" },
          ". Salva le copie che vuoi tenere e disattiva la sincronizzazione sui tuoi Mac prima di rimuovere i dati da iCloud. Apple illustra le opzioni in ",
          { kind: "link", text: "Gestire lo spazio di archiviazione su iCloud sul Mac", href: "https://support.apple.com/guide/mac-help/manage-icloud-storage-mh36833/mac" },
          ".",
        ] },
      ],
    },
    "contact": {
      heading: "Aggiornamenti dell’app e contatti",
      blocks: [
        { kind: "p", runs: [
          "Apple gestisce gli aggiornamenti dell’edizione del Mac App Store. L’edizione scaricata direttamente contatta GitHub per verificare la disponibilità di aggiornamenti e scaricarli. GitHub riceve le normali informazioni della richiesta, come l’indirizzo IP. Puoi disattivare la verifica automatica degli aggiornamenti in ",
          { kind: "strong", text: "Settings → Updates" },
          ". ",
          { kind: "link", text: "Informativa sulla privacy di GitHub", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
        ] },
        { kind: "p", runs: [
          "Per richieste relative alla privacy o all’eliminazione dei dati, scrivi ad Anguria Studio all’indirizzo ",
          { kind: "email" },
          ". Usiamo le informazioni che scegli di inviarci per gestire la tua richiesta.",
        ] },
      ],
    },
  },
};
