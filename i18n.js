/*
  Testi della presentazione in sei lingue.
  Italiano resta la lingua predefinita se non c'è una scelta salvata.
  Se il browser blocca il salvataggio, il selettore continua a funzionare.
*/
(function () {
  var CODES = ["it", "en", "fr", "es", "de", "pt"];
  var NAMES = {
    it: "Italiano",
    en: "English",
    fr: "Français",
    es: "Español",
    de: "Deutsch",
    pt: "Português"
  };
  var STORAGE_KEY = "mc-lang";
  var current = "it";
  var listeners = [];

  var MESSAGES = {
    it: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections è un’app in collaudo per catalogare collezioni, oggetti ed esemplari sul dispositivo.",
      "a11y.skip": "Vai al contenuto",
      "nav.aria": "Principale",
      "nav.home": "Presentazione",
      "nav.privacy": "Privacy",
      "nav.contact": "Contatto",
      "lang.choose": "Lingua",
      "hero.badge": "App in collaudo",
      "hero.title": "Un solo posto per tutto ciò che collezioni.",
      "hero.lead": "My Collections, negli store indicata come My Collections: Oggetti, serve a catalogare collezioni, oggetti ed esemplari. I dati della collezione restano sul dispositivo. L’app è ancora in collaudo: questa pagina non offre download pubblici né versioni di prova.",
      "hero.privacy": "Leggi l’informativa privacy",
      "hero.contact": "Vai ai contatti",
      "hero.iconAlt": "Icona di My Collections: teca con orologio, francobollo, moneta e stella",
      "features.title": "Cosa puoi fare nell’app",
      "features.lead": "Le funzioni elencate sono quelle già presenti nella versione in collaudo.",
      "features.collections.title": "Collezioni, oggetti ed esemplari",
      "features.collections.text": "Crei collezioni per monete, francobolli, orologi, schede telefoniche, figurine, vini o una categoria personalizzata. Per ogni oggetto puoi registrare più esemplari, con stato, condizione, collocazione e note.",
      "features.photos.title": "Foto, allegati e titolo da foto",
      "features.photos.text": "Aggiungi fotografie da fotocamera o galleria e allegati documentali. Puoi anche leggere il titolo di un oggetto da una foto: il riconoscimento del testo avviene sul dispositivo.",
      "features.values.title": "Valori, spese e statistiche",
      "features.values.text": "Registri prezzi, stime, vendite e spese extra. Le statistiche mostrano capitale investito, valore stimato e vendite. Se serve un cambio, l’app chiede solo valuta e data, senza inviare gli importi.",
      "features.wishlist.title": "Wishlist, ricerca e collocazioni",
      "features.wishlist.text": "Tieni una lista dei desideri, cerchi nell’archivio e organizzi i luoghi in cui conservi gli esemplari, anche in modo annidato.",
      "features.fields.title": "Campi, etichette e cataloghi",
      "features.fields.text": "Aggiungi campi personalizzati ed etichette. Per alcune categorie puoi aprire, se lo scegli, una ricerca su cataloghi esterni come Numista, Colnect, uCoin, StampWorld, Chrono24 o Wine-Searcher.",
      "features.backup.title": "Importazione, esportazione e backup",
      "features.backup.text": "Importi Excel o CSV in una collezione nuova. Esporti catalogo PDF, Excel o CSV. Crei un backup ZIP e lo salvi dove preferisci, anche in una cartella collegata a un servizio cloud.",
      "extra.aria": "Altre caratteristiche",
      "extra.languages.title": "Lingue e temi",
      "extra.languages.text": "L’interfaccia è disponibile in italiano, inglese, francese, spagnolo, tedesco e portoghese. Puoi scegliere il tema chiaro Pearl & Slate o il tema scuro Sage & Gold.",
      "extra.privacy.title": "Modalità privacy",
      "extra.privacy.text": "Toccando l’occhio in alto puoi nascondere importi, riepiloghi economici e allegati mentre mostri l’app ad altre persone. Titoli, note e fotografie restano visibili.",
      "extra.device.title": "Dati sul dispositivo",
      "extra.device.text": "Collezioni, foto, allegati e preferenze restano sul telefono o sul tablet. Alcune funzioni usano la rete: cambi valuta, cataloghi aperti da te, metriche tecniche di ML Kit e, nelle versioni distribuite configurate, RevenueCat per acquisto, verifica Pro e ripristino.",
      "trial.title": "Stato del collaudo",
      "trial.text": "My Collections è in collaudo. Non è ancora presentata come app pubblica sugli store e questa pagina non contiene collegamenti di download. Per assistenza, privacy o suggerimenti usa la sezione contatti:",
      "contact.title": "Privacy e contatto",
      "contact.owner": "Titolare: Daniele Camilli, Italia. Marchio: Hope & Trust. L’informativa completa spiega quali dati restano sul dispositivo e quali trattamenti possono coinvolgere servizi esterni.",
      "contact.privacy": "Informativa sulla privacy",
      "contact.emailLabel": "Email:",
      "contact.copy": "Copia email",
      "contact.copied": "Email copiata.",
      "contact.copyFail": "Copia non riuscita. Seleziona l’indirizzo e copialo a mano.",
      "contact.hint": "Puoi selezionare l’indirizzo anche senza programma di posta. Il collegamento email apre il programma configurato sul dispositivo.",
      "apps.title": "Altre app dello sviluppatore",
      "apps.mbg": "Organizza garage, tecnica, officina, spese e documenti delle tue biciclette, con esportazione Excel.",
      "apps.open": "Apri il sito di My Bike Garage",
      "footer.privacy": "Privacy policy"
    },
    en: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections is a trial app for cataloguing collections, objects and specimens on the device.",
      "a11y.skip": "Skip to content",
      "nav.aria": "Main",
      "nav.home": "Overview",
      "nav.privacy": "Privacy",
      "nav.contact": "Contact",
      "lang.choose": "Language",
      "hero.badge": "Trial app",
      "hero.title": "One place for everything you collect.",
      "hero.lead": "My Collections, listed in the stores as My Collections: Oggetti, is used to catalogue collections, objects and specimens. Collection data stays on the device. The app is still in trial: this page does not offer public downloads or trial versions.",
      "hero.privacy": "Read the privacy policy (in Italian)",
      "hero.contact": "Go to contacts",
      "hero.iconAlt": "My Collections icon: a display case with a watch, stamp, coin and star",
      "features.title": "What you can do in the app",
      "features.lead": "The listed features are those already present in the trial version.",
      "features.collections.title": "Collections, objects and specimens",
      "features.collections.text": "You create collections for coins, stamps, watches, phone cards, stickers, wines or a custom category. For each object you can record several specimens, with status, condition, location and notes.",
      "features.photos.title": "Photos, attachments and title from a photo",
      "features.photos.text": "You add photographs from the camera or gallery and documentary attachments. You can also read an object title from a photo: text recognition happens on the device.",
      "features.values.title": "Values, expenses and statistics",
      "features.values.text": "You record prices, estimates, sales and extra expenses. Statistics show invested capital, estimated value and sales. If a conversion is needed, the app asks only for currency and date, without sending the amounts.",
      "features.wishlist.title": "Wishlist, search and locations",
      "features.wishlist.text": "You keep a wish list, search the archive and organise the places where you store specimens, including nested locations.",
      "features.fields.title": "Fields, labels and catalogues",
      "features.fields.text": "You add custom fields and labels. For some categories you can choose to open a search on external catalogues such as Numista, Colnect, uCoin, StampWorld, Chrono24 or Wine-Searcher.",
      "features.backup.title": "Import, export and backup",
      "features.backup.text": "You import Excel or CSV into a new collection. You export a PDF, Excel or CSV catalogue. You create a ZIP backup and save it where you prefer, including a folder linked to a cloud service.",
      "extra.aria": "Other features",
      "extra.languages.title": "Languages and themes",
      "extra.languages.text": "The interface is available in Italian, English, French, Spanish, German and Portuguese. You can choose the light Pearl & Slate theme or the dark Sage & Gold theme.",
      "extra.privacy.title": "Privacy mode",
      "extra.privacy.text": "By tapping the eye at the top you can hide amounts, financial summaries and attachments while you show the app to other people. Titles, notes and photographs stay visible.",
      "extra.device.title": "Data on the device",
      "extra.device.text": "Collections, photos, attachments and preferences stay on the phone or tablet. Some features use the network: currency conversions, catalogues you open yourself, ML Kit technical metrics and, in configured distributed versions, RevenueCat for purchase, Pro verification and restore.",
      "trial.title": "Trial status",
      "trial.text": "My Collections is in trial. It is not yet presented as a public store app and this page contains no download links. For support, privacy or suggestions, use the contacts section:",
      "contact.title": "Privacy and contact",
      "contact.owner": "Controller: Daniele Camilli, Italy. Brand: Hope & Trust. The full notice explains which data stay on the device and which processing may involve external services. The linked privacy policy is in Italian.",
      "contact.privacy": "Privacy policy (in Italian)",
      "contact.emailLabel": "Email:",
      "contact.copy": "Copy email",
      "contact.copied": "Email copied.",
      "contact.copyFail": "Copy failed. Select the address and copy it yourself.",
      "contact.hint": "You can select the address even without a mail app. The email link opens the mail program configured on the device.",
      "apps.title": "Other apps by the developer",
      "apps.mbg": "Organise garage, technical data, workshop, expenses and documents for your bicycles, with Excel export.",
      "apps.open": "Open the My Bike Garage website",
      "footer.privacy": "Privacy policy (in Italian)"
    },
    fr: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections est une application en phase d’essai pour cataloguer collections, objets et exemplaires sur l’appareil.",
      "a11y.skip": "Aller au contenu",
      "nav.aria": "Principal",
      "nav.home": "Présentation",
      "nav.privacy": "Confidentialité",
      "nav.contact": "Contact",
      "lang.choose": "Langue",
      "hero.badge": "Application en essai",
      "hero.title": "Un seul endroit pour tout ce que vous collectionnez.",
      "hero.lead": "My Collections, indiquée dans les stores sous le nom My Collections: Oggetti, sert à cataloguer collections, objets et exemplaires. Les données de la collection restent sur l’appareil. L’application est encore en essai : cette page n’offre ni téléchargement public ni version d’essai.",
      "hero.privacy": "Lire la politique de confidentialité (en italien)",
      "hero.contact": "Aller aux contacts",
      "hero.iconAlt": "Icône de My Collections : vitrine avec montre, timbre, pièce et étoile",
      "features.title": "Ce que vous pouvez faire dans l’application",
      "features.lead": "Les fonctions listées sont celles déjà présentes dans la version d’essai.",
      "features.collections.title": "Collections, objets et exemplaires",
      "features.collections.text": "Vous créez des collections pour pièces, timbres, montres, télécartes, images, vins ou une catégorie personnalisée. Pour chaque objet, vous pouvez enregistrer plusieurs exemplaires, avec état, condition, emplacement et notes.",
      "features.photos.title": "Photos, pièces jointes et titre à partir d’une photo",
      "features.photos.text": "Vous ajoutez des photographies depuis l’appareil photo ou la galerie et des pièces jointes documentaires. Vous pouvez aussi lire le titre d’un objet à partir d’une photo : la reconnaissance du texte se fait sur l’appareil.",
      "features.values.title": "Valeurs, dépenses et statistiques",
      "features.values.text": "Vous enregistrez prix, estimations, ventes et dépenses supplémentaires. Les statistiques montrent le capital investi, la valeur estimée et les ventes. Si un change est nécessaire, l’application demande seulement la devise et la date, sans envoyer les montants.",
      "features.wishlist.title": "Liste d’envies, recherche et emplacements",
      "features.wishlist.text": "Vous tenez une liste d’envies, recherchez dans les archives et organisez les lieux où vous conservez les exemplaires, y compris de façon imbriquée.",
      "features.fields.title": "Champs, étiquettes et catalogues",
      "features.fields.text": "Vous ajoutez des champs personnalisés et des étiquettes. Pour certaines catégories, vous pouvez ouvrir, si vous le choisissez, une recherche sur des catalogues externes comme Numista, Colnect, uCoin, StampWorld, Chrono24 ou Wine-Searcher.",
      "features.backup.title": "Import, export et sauvegarde",
      "features.backup.text": "Vous importez Excel ou CSV dans une nouvelle collection. Vous exportez un catalogue PDF, Excel ou CSV. Vous créez une sauvegarde ZIP et l’enregistrez où vous préférez, y compris dans un dossier lié à un service cloud.",
      "extra.aria": "Autres caractéristiques",
      "extra.languages.title": "Langues et thèmes",
      "extra.languages.text": "L’interface est disponible en italien, anglais, français, espagnol, allemand et portugais. Vous pouvez choisir le thème clair Pearl & Slate ou le thème sombre Sage & Gold.",
      "extra.privacy.title": "Mode confidentialité",
      "extra.privacy.text": "En touchant l’œil en haut, vous pouvez masquer montants, résumés économiques et pièces jointes lorsque vous montrez l’application à d’autres personnes. Titres, notes et photographies restent visibles.",
      "extra.device.title": "Données sur l’appareil",
      "extra.device.text": "Collections, photos, pièces jointes et préférences restent sur le téléphone ou la tablette. Certaines fonctions utilisent le réseau : changes de devises, catalogues ouverts par vous, métriques techniques de ML Kit et, dans les versions distribuées configurées, RevenueCat pour l’achat, la vérification Pro et la restauration.",
      "trial.title": "État de l’essai",
      "trial.text": "My Collections est en essai. Elle n’est pas encore présentée comme application publique dans les stores et cette page ne contient pas de liens de téléchargement. Pour l’assistance, la confidentialité ou des suggestions, utilisez la section contacts :",
      "contact.title": "Confidentialité et contact",
      "contact.owner": "Responsable : Daniele Camilli, Italie. Marque : Hope & Trust. La notice complète explique quelles données restent sur l’appareil et quels traitements peuvent impliquer des services externes. La politique de confidentialité liée est en italien.",
      "contact.privacy": "Politique de confidentialité (en italien)",
      "contact.emailLabel": "E-mail :",
      "contact.copy": "Copier l’e-mail",
      "contact.copied": "E-mail copié.",
      "contact.copyFail": "La copie a échoué. Sélectionnez l’adresse et copiez-la vous-même.",
      "contact.hint": "Vous pouvez sélectionner l’adresse même sans logiciel de messagerie. Le lien e-mail ouvre le programme configuré sur l’appareil.",
      "apps.title": "Autres applications du développeur",
      "apps.mbg": "Organisez garage, technique, atelier, dépenses et documents de vos vélos, avec export Excel.",
      "apps.open": "Ouvrir le site de My Bike Garage",
      "footer.privacy": "Politique de confidentialité (en italien)"
    },
    es: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections es una app en prueba para catalogar colecciones, objetos y ejemplares en el dispositivo.",
      "a11y.skip": "Ir al contenido",
      "nav.aria": "Principal",
      "nav.home": "Presentación",
      "nav.privacy": "Privacidad",
      "nav.contact": "Contacto",
      "lang.choose": "Idioma",
      "hero.badge": "App en prueba",
      "hero.title": "Un solo lugar para todo lo que coleccionas.",
      "hero.lead": "My Collections, indicada en las tiendas como My Collections: Oggetti, sirve para catalogar colecciones, objetos y ejemplares. Los datos de la colección permanecen en el dispositivo. La app sigue en prueba: esta página no ofrece descargas públicas ni versiones de prueba.",
      "hero.privacy": "Leer la política de privacidad (en italiano)",
      "hero.contact": "Ir a los contactos",
      "hero.iconAlt": "Icono de My Collections: vitrina con reloj, sello, moneda y estrella",
      "features.title": "Qué puedes hacer en la app",
      "features.lead": "Las funciones enumeradas son las que ya están en la versión de prueba.",
      "features.collections.title": "Colecciones, objetos y ejemplares",
      "features.collections.text": "Creas colecciones de monedas, sellos, relojes, tarjetas telefónicas, cromos, vinos o una categoría personalizada. Para cada objeto puedes registrar varios ejemplares, con estado, condición, ubicación y notas.",
      "features.photos.title": "Fotos, adjuntos y título desde una foto",
      "features.photos.text": "Añades fotografías desde la cámara o la galería y adjuntos documentales. También puedes leer el título de un objeto desde una foto: el reconocimiento del texto ocurre en el dispositivo.",
      "features.values.title": "Valores, gastos y estadísticas",
      "features.values.text": "Registras precios, estimaciones, ventas y gastos extra. Las estadísticas muestran el capital invertido, el valor estimado y las ventas. Si hace falta un cambio, la app pide solo moneda y fecha, sin enviar los importes.",
      "features.wishlist.title": "Lista de deseos, búsqueda y ubicaciones",
      "features.wishlist.text": "Mantienes una lista de deseos, buscas en el archivo y organizas los lugares donde guardas los ejemplares, también de forma anidada.",
      "features.fields.title": "Campos, etiquetas y catálogos",
      "features.fields.text": "Añades campos personalizados y etiquetas. En algunas categorías puedes abrir, si lo eliges, una búsqueda en catálogos externos como Numista, Colnect, uCoin, StampWorld, Chrono24 o Wine-Searcher.",
      "features.backup.title": "Importación, exportación y copia de seguridad",
      "features.backup.text": "Importas Excel o CSV en una colección nueva. Exportas un catálogo PDF, Excel o CSV. Creas una copia ZIP y la guardas donde prefieras, también en una carpeta vinculada a un servicio en la nube.",
      "extra.aria": "Otras características",
      "extra.languages.title": "Idiomas y temas",
      "extra.languages.text": "La interfaz está disponible en italiano, inglés, francés, español, alemán y portugués. Puedes elegir el tema claro Pearl & Slate o el tema oscuro Sage & Gold.",
      "extra.privacy.title": "Modo privacidad",
      "extra.privacy.text": "Al tocar el ojo de arriba puedes ocultar importes, resúmenes económicos y adjuntos mientras muestras la app a otras personas. Títulos, notas y fotografías siguen visibles.",
      "extra.device.title": "Datos en el dispositivo",
      "extra.device.text": "Colecciones, fotos, adjuntos y preferencias permanecen en el teléfono o la tableta. Algunas funciones usan la red: cambios de moneda, catálogos que abres tú, métricas técnicas de ML Kit y, en las versiones distribuidas configuradas, RevenueCat para compra, verificación Pro y restauración.",
      "trial.title": "Estado de la prueba",
      "trial.text": "My Collections está en prueba. Todavía no se presenta como app pública en las tiendas y esta página no contiene enlaces de descarga. Para asistencia, privacidad o sugerencias, usa la sección de contactos:",
      "contact.title": "Privacidad y contacto",
      "contact.owner": "Responsable: Daniele Camilli, Italia. Marca: Hope & Trust. El aviso completo explica qué datos permanecen en el dispositivo y qué tratamientos pueden implicar servicios externos. La política de privacidad enlazada está en italiano.",
      "contact.privacy": "Política de privacidad (en italiano)",
      "contact.emailLabel": "Correo:",
      "contact.copy": "Copiar correo",
      "contact.copied": "Correo copiado.",
      "contact.copyFail": "No se pudo copiar. Selecciona la dirección y cópiala a mano.",
      "contact.hint": "Puedes seleccionar la dirección aunque no haya un programa de correo. El enlace de correo abre el programa configurado en el dispositivo.",
      "apps.title": "Otras apps del desarrollador",
      "apps.mbg": "Organiza garaje, técnica, taller, gastos y documentos de tus bicicletas, con exportación a Excel.",
      "apps.open": "Abrir el sitio de My Bike Garage",
      "footer.privacy": "Política de privacidad (en italiano)"
    },
    de: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections ist eine App in der Erprobung zum Katalogisieren von Sammlungen, Objekten und Exemplaren auf dem Gerät.",
      "a11y.skip": "Zum Inhalt springen",
      "nav.aria": "Hauptnavigation",
      "nav.home": "Vorstellung",
      "nav.privacy": "Datenschutz",
      "nav.contact": "Kontakt",
      "lang.choose": "Sprache",
      "hero.badge": "App in der Erprobung",
      "hero.title": "Ein Ort für alles, was du sammelst.",
      "hero.lead": "My Collections, in den Stores als My Collections: Oggetti angegeben, dient zum Katalogisieren von Sammlungen, Objekten und Exemplaren. Die Sammlungsdaten bleiben auf dem Gerät. Die App ist noch in der Erprobung: diese Seite bietet keine öffentlichen Downloads und keine Testversionen.",
      "hero.privacy": "Datenschutzerklärung lesen (auf Italienisch)",
      "hero.contact": "Zu den Kontakten",
      "hero.iconAlt": "Symbol von My Collections: Vitrine mit Uhr, Briefmarke, Münze und Stern",
      "features.title": "Was du in der App tun kannst",
      "features.lead": "Die aufgeführten Funktionen sind die, die in der Erprobungsversion bereits vorhanden sind.",
      "features.collections.title": "Sammlungen, Objekte und Exemplare",
      "features.collections.text": "Du legst Sammlungen für Münzen, Briefmarken, Uhren, Telefonkarten, Sammelbilder, Weine oder eine eigene Kategorie an. Für jedes Objekt kannst du mehrere Exemplare mit Status, Zustand, Standort und Notizen erfassen.",
      "features.photos.title": "Fotos, Anhänge und Titel aus einem Foto",
      "features.photos.text": "Du fügst Fotos von der Kamera oder aus der Galerie sowie dokumentarische Anhänge hinzu. Du kannst auch den Titel eines Objekts aus einem Foto lesen: die Texterkennung erfolgt auf dem Gerät.",
      "features.values.title": "Werte, Ausgaben und Statistiken",
      "features.values.text": "Du erfasst Preise, Schätzungen, Verkäufe und Zusatzkosten. Die Statistiken zeigen eingesetztes Kapital, geschätzten Wert und Verkäufe. Wenn ein Wechselkurs nötig ist, fragt die App nur Währung und Datum, ohne die Beträge zu senden.",
      "features.wishlist.title": "Wunschliste, Suche und Standorte",
      "features.wishlist.text": "Du führst eine Wunschliste, suchst im Archiv und ordnest die Orte, an denen du die Exemplare aufbewahrst, auch verschachtelt.",
      "features.fields.title": "Felder, Etiketten und Kataloge",
      "features.fields.text": "Du fügst eigene Felder und Etiketten hinzu. Für einige Kategorien kannst du, wenn du es wählst, eine Suche in externen Katalogen wie Numista, Colnect, uCoin, StampWorld, Chrono24 oder Wine-Searcher öffnen.",
      "features.backup.title": "Import, Export und Sicherung",
      "features.backup.text": "Du importierst Excel oder CSV in eine neue Sammlung. Du exportierst einen Katalog als PDF, Excel oder CSV. Du erstellst eine ZIP-Sicherung und speicherst sie, wo du möchtest, auch in einem Ordner, der mit einem Cloud-Dienst verbunden ist.",
      "extra.aria": "Weitere Merkmale",
      "extra.languages.title": "Sprachen und Designs",
      "extra.languages.text": "Die Oberfläche ist auf Italienisch, Englisch, Französisch, Spanisch, Deutsch und Portugiesisch verfügbar. Du kannst das helle Design Pearl & Slate oder das dunkle Design Sage & Gold wählen.",
      "extra.privacy.title": "Datenschutzmodus",
      "extra.privacy.text": "Wenn du oben auf das Auge tippst, kannst du Beträge, wirtschaftliche Übersichten und Anhänge ausblenden, während du die App anderen Personen zeigst. Titel, Notizen und Fotos bleiben sichtbar.",
      "extra.device.title": "Daten auf dem Gerät",
      "extra.device.text": "Sammlungen, Fotos, Anhänge und Einstellungen bleiben auf dem Telefon oder Tablet. Einige Funktionen nutzen das Netz: Wechselkurse, Kataloge, die du selbst öffnest, technische ML-Kit-Metriken und, in konfigurierten verteilten Versionen, RevenueCat für Kauf, Pro-Prüfung und Wiederherstellung.",
      "trial.title": "Stand der Erprobung",
      "trial.text": "My Collections ist in der Erprobung. Sie wird noch nicht als öffentliche Store-App vorgestellt, und diese Seite enthält keine Download-Links. Für Hilfe, Datenschutz oder Vorschläge nutze den Kontaktbereich:",
      "contact.title": "Datenschutz und Kontakt",
      "contact.owner": "Verantwortlicher: Daniele Camilli, Italien. Marke: Hope & Trust. Die vollständige Erklärung beschreibt, welche Daten auf dem Gerät bleiben und welche Verarbeitungen externe Dienste einbeziehen können. Die verlinkte Datenschutzerklärung ist auf Italienisch.",
      "contact.privacy": "Datenschutzerklärung (auf Italienisch)",
      "contact.emailLabel": "E-Mail:",
      "contact.copy": "E-Mail kopieren",
      "contact.copied": "E-Mail kopiert.",
      "contact.copyFail": "Kopieren fehlgeschlagen. Markiere die Adresse und kopiere sie selbst.",
      "contact.hint": "Du kannst die Adresse auch ohne E-Mail-Programm markieren. Der E-Mail-Link öffnet das auf dem Gerät eingerichtete Programm.",
      "apps.title": "Weitere Apps des Entwicklers",
      "apps.mbg": "Organisiere Garage, Technik, Werkstatt, Ausgaben und Dokumente deiner Fahrräder, mit Excel-Export.",
      "apps.open": "Website von My Bike Garage öffnen",
      "footer.privacy": "Datenschutzerklärung (auf Italienisch)"
    },
    pt: {
      "meta.title": "My Collections: Oggetti",
      "meta.description": "My Collections é uma app em teste para catalogar coleções, objetos e exemplares no dispositivo.",
      "a11y.skip": "Ir para o conteúdo",
      "nav.aria": "Principal",
      "nav.home": "Apresentação",
      "nav.privacy": "Privacidade",
      "nav.contact": "Contacto",
      "lang.choose": "Idioma",
      "hero.badge": "App em teste",
      "hero.title": "Um só lugar para tudo o que colecionas.",
      "hero.lead": "My Collections, indicada nas lojas como My Collections: Oggetti, serve para catalogar coleções, objetos e exemplares. Os dados da coleção ficam no dispositivo. A app ainda está em teste: esta página não oferece transferências públicas nem versões de teste.",
      "hero.privacy": "Ler a política de privacidade (em italiano)",
      "hero.contact": "Ir para os contactos",
      "hero.iconAlt": "Ícone de My Collections: vitrine com relógio, selo, moeda e estrela",
      "features.title": "O que podes fazer na app",
      "features.lead": "As funções listadas são as que já existem na versão de teste.",
      "features.collections.title": "Coleções, objetos e exemplares",
      "features.collections.text": "Crias coleções de moedas, selos, relógios, cartões telefónicos, cromos, vinhos ou uma categoria personalizada. Para cada objeto podes registar vários exemplares, com estado, condição, localização e notas.",
      "features.photos.title": "Fotos, anexos e título a partir de uma foto",
      "features.photos.text": "Adicionas fotografias da câmara ou da galeria e anexos documentais. Também podes ler o título de um objeto a partir de uma foto: o reconhecimento do texto acontece no dispositivo.",
      "features.values.title": "Valores, despesas e estatísticas",
      "features.values.text": "Registas preços, estimativas, vendas e despesas extra. As estatísticas mostram o capital investido, o valor estimado e as vendas. Se for preciso um câmbio, a app pede apenas a moeda e a data, sem enviar os montantes.",
      "features.wishlist.title": "Lista de desejos, pesquisa e localizações",
      "features.wishlist.text": "Manténs uma lista de desejos, pesquisas no arquivo e organizas os locais onde guardas os exemplares, também de forma aninhada.",
      "features.fields.title": "Campos, etiquetas e catálogos",
      "features.fields.text": "Adicionas campos personalizados e etiquetas. Em algumas categorias podes abrir, se o escolheres, uma pesquisa em catálogos externos como Numista, Colnect, uCoin, StampWorld, Chrono24 ou Wine-Searcher.",
      "features.backup.title": "Importação, exportação e cópia de segurança",
      "features.backup.text": "Importas Excel ou CSV para uma coleção nova. Exportas um catálogo PDF, Excel ou CSV. Crias uma cópia ZIP e guardas onde preferires, também numa pasta ligada a um serviço na nuvem.",
      "extra.aria": "Outras características",
      "extra.languages.title": "Idiomas e temas",
      "extra.languages.text": "A interface está disponível em italiano, inglês, francês, espanhol, alemão e português. Podes escolher o tema claro Pearl & Slate ou o tema escuro Sage & Gold.",
      "extra.privacy.title": "Modo de privacidade",
      "extra.privacy.text": "Ao tocar no olho no topo podes ocultar montantes, resumos económicos e anexos enquanto mostras a app a outras pessoas. Títulos, notas e fotografias continuam visíveis.",
      "extra.device.title": "Dados no dispositivo",
      "extra.device.text": "Coleções, fotos, anexos e preferências ficam no telemóvel ou no tablet. Algumas funções usam a rede: câmbios de moeda, catálogos que abres tu, métricas técnicas do ML Kit e, nas versões distribuídas configuradas, RevenueCat para compra, verificação Pro e restauro.",
      "trial.title": "Estado do teste",
      "trial.text": "My Collections está em teste. Ainda não é apresentada como app pública nas lojas e esta página não contém ligações de transferência. Para assistência, privacidade ou sugestões, usa a secção de contactos:",
      "contact.title": "Privacidade e contacto",
      "contact.owner": "Responsável: Daniele Camilli, Itália. Marca: Hope & Trust. O aviso completo explica que dados ficam no dispositivo e que tratamentos podem envolver serviços externos. A política de privacidade ligada está em italiano.",
      "contact.privacy": "Política de privacidade (em italiano)",
      "contact.emailLabel": "Email:",
      "contact.copy": "Copiar email",
      "contact.copied": "Email copiado.",
      "contact.copyFail": "Não foi possível copiar. Seleciona o endereço e copia-o manualmente.",
      "contact.hint": "Podes selecionar o endereço mesmo sem programa de correio. A ligação de email abre o programa configurado no dispositivo.",
      "apps.title": "Outras apps do programador",
      "apps.mbg": "Organiza garagem, técnica, oficina, despesas e documentos das tuas bicicletas, com exportação para Excel.",
      "apps.open": "Abrir o sítio de My Bike Garage",
      "footer.privacy": "Política de privacidade (em italiano)"
    }
  };

  function normalize(value) {
    var code = String(value || "").trim().toLowerCase().split("-")[0];
    return CODES.indexOf(code) === -1 ? "" : code;
  }

  function readSaved() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY) || "");
    } catch (error) {
      return "";
    }
  }

  function writeSaved(code) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
      return true;
    } catch (error) {
      return false;
    }
  }

  function t(key) {
    var pack = MESSAGES[current] || MESSAGES.it;
    if (pack[key]) {
      return pack[key];
    }
    return MESSAGES.it[key] || "";
  }

  function apply(code) {
    current = code;
    document.documentElement.lang = code;
    document.title = t("meta.title");
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t("meta.description"));
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n-aria"));
      if (value) {
        node.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n-alt"));
      if (value) {
        node.alt = value;
      }
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var selected = button.getAttribute("data-set-lang") === code;
      button.setAttribute("aria-checked", selected ? "true" : "false");
    });

    var currentLabel = document.querySelector(".lang-current");
    if (currentLabel) {
      currentLabel.textContent = NAMES[code];
      currentLabel.lang = code;
    }
  }

  function setLang(code, manual) {
    var next = normalize(code);
    if (!next) {
      return false;
    }
    apply(next);
    if (manual) {
      writeSaved(next);
    }
    listeners.forEach(function (listener) {
      listener(next);
    });
    return true;
  }

  function bindSwitcher() {
    var root = document.querySelector(".lang-switch");
    var toggle = document.getElementById("lang-toggle");
    var list = document.getElementById("lang-list");
    if (!root || !toggle || !list) {
      return;
    }

    function options() {
      return Array.prototype.slice.call(list.querySelectorAll("[data-set-lang]"));
    }

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function closeLang(focusToggle) {
      list.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (focusToggle) {
        toggle.focus();
      }
    }

    function openLang() {
      list.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      var selected = list.querySelector("[aria-checked='true']") || options()[0];
      if (selected) {
        selected.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (isOpen()) {
        closeLang(false);
      } else {
        openLang();
      }
    });

    toggle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!isOpen()) {
          openLang();
        }
        var items = options();
        if (!items.length) {
          return;
        }
        if (event.key === "ArrowUp") {
          items[items.length - 1].focus();
        }
      }
      if (event.key === "Escape" && isOpen()) {
        event.preventDefault();
        closeLang(true);
      }
    });

    function choiceFromEvent(event) {
      var node = event.target;
      if (!node) {
        return null;
      }
      if (node.nodeType !== 1) {
        node = node.parentElement;
      }
      if (!node || typeof node.closest !== "function") {
        return null;
      }
      return node.closest("[data-set-lang]");
    }

    function selectChoice(choice) {
      if (!choice) {
        return;
      }
      setLang(choice.getAttribute("data-set-lang"), true);
      closeLang(true);
    }

    list.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }
      var choice = choiceFromEvent(event);
      if (!choice) {
        return;
      }
      event.preventDefault();
      selectChoice(choice);
    });

    list.addEventListener("click", function (event) {
      selectChoice(choiceFromEvent(event));
    });

    list.addEventListener("keydown", function (event) {
      var items = options();
      var index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      }
      if (event.key === "ArrowUp" && items.length) {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
      }
      if (event.key === "Home" && items.length) {
        event.preventDefault();
        items[0].focus();
      }
      if (event.key === "End" && items.length) {
        event.preventDefault();
        items[items.length - 1].focus();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        closeLang(true);
      }
      if ((event.key === "Enter" || event.key === " ") && index !== -1) {
        event.preventDefault();
        items[index].click();
      }
    });

    root.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (!root.contains(document.activeElement)) {
          closeLang(false);
        }
      }, 0);
    });

    document.addEventListener("click", function (event) {
      if (!root.contains(event.target)) {
        closeLang(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        closeLang(true);
      }
    });
  }

  function start() {
    current = readSaved() || "it";
    apply(current);
    bindSwitcher();
  }

  window.SiteI18n = {
    t: t,
    getLang: function () {
      return current;
    },
    setLang: setLang,
    onChange: function (listener) {
      listeners.push(listener);
    }
  };

  start();
})();
