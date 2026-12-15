"use strict";
module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "Signer un PDF sans l'imprimer (gratuit et privé)",
    meta: "Signez vos contrats, baux et formulaires PDF en ligne sans imprimer ni scanner. Dessinez ou saisissez votre signature localement dans le navigateur.",
    intro: "Imprimer un PDF uniquement pour le signer au stylo puis le numériser gaspille du papier, dégrade la netteté du document et ralentit vos démarches. Vous pouvez ajouter une signature manuscrite ou tapée directement sur n'importe quelle page PDF en quelques secondes, sans installer Adobe Acrobat ni envoyer de contrats confidentiels sur un serveur tiers.",
    sections: [
      {
        h2: "Quand une signature électronique sur PDF est-elle acceptée ?",
        p: [
          "Pour les documents professionnels et personnels du quotidien — baux locatifs, accords de confidentialité (NDA), contrats freelance, autorisations parentales ou formulaires RH — une signature électronique d'apparence manuscrite intégrée au PDF est largement reconnue dans l'UE (signature électronique simple eIDAS), aux États-Unis (ESIGN Act), au Royaume-Uni, au Canada et en Australie.",
          "Seules certaines procédures juridiques spécifiques (actes notariés ou marchés publics exigeant un certificat cryptographique) requièrent un certificat numérique PKI. Pour tout le reste, apposer une signature propre sur la ligne prévue est rapide et juridiquement valable."
        ]
      },
      {
        h2: "Étapes : signer un PDF directement dans votre navigateur",
        steps: [
          "Ouvrez l'outil Signer un PDF de Quicktoolls et glissez votre fichier PDF dans la zone de dépôt (jusqu'à 50 Mo, traité en local).",
          "Choisissez le numéro de page exact où figure la zone de signature, puis sélectionnez la taille (Petite, Moyenne ou Grande) et la position (Bas gauche, Bas centre ou Bas droite).",
          "Dessinez votre signature sur le pavé blanc à la souris, au trackpad, au doigt ou au stylet, ou saisissez votre nom dans le champ de signature tapée pour un rendu italique soigné. Alternez entre encre noire et encre bleue selon vos besoins.",
          "Cliquez sur Signer le PDF et télécharger. L'outil recadre les marges blanches superflues, respecte l'orientation des pages pivotées et enregistre une nouvelle copie signée sans modifier votre fichier d'origine."
        ]
      },
      {
        h2: "Signature dessinée, tapée ou par certificat",
        table: {
          headers: ["Type de signature", "Meilleurs usages", "Confidentialité et mise en place", "Certificat requis ?"],
          rows: [
            ["Dessinée sur canevas", "Contrats, baux, formulaires scolaires et RH", "100 % dans le navigateur, zéro envoi", "Non"],
            ["Texte tapé en italique", "Validation rapide au clavier sur ordinateur", "100 % dans le navigateur, accessible", "Non"],
            ["Par certificat (PKI)", "Actes notariés, démarches administratives", "Nécessite un jeton ou une carte à puce payante", "Oui"]
          ]
        }
      },
      {
        h2: "Exemple concret : signer un bail d'appartement de 4 pages",
        p: [
          "Imaginez que votre propriétaire vous envoie par e-mail un bail PDF de 4 pages avec l'encadré de signature du locataire en bas à droite de la page 4. Plutôt que de chercher une imprimante, ouvrez le bail dans l'outil Signer un PDF, indiquez la page 4, choisissez Bas droite et taille Moyenne, dessinez votre signature à l'encre bleue (bien distincte du texte imprimé en noir) et téléchargez le PDF signé prêt à être renvoyé par e-mail."
        ]
      }
    ],
    faq: [
      ["La signature en ligne envoie-t-elle mon contrat sur un serveur ?", "Non. Quicktoolls intègre votre signature localement dans votre navigateur grâce au moteur PDF embarqué : vos contrats confidentiels ne quittent jamais votre appareil."],
      ["Puis-je signer un PDF depuis un iPhone ou un smartphone Android ?", "Oui. Le pavé de signature prend en charge l'écran tactile et le stylet sur les navigateurs mobiles sans installer d'application."],
      ["La signature écrase-t-elle mon PDF d'origine ?", "Non. Votre navigateur télécharge un nouveau fichier se terminant par -signed.pdf tout en conservant votre document original intact."],
      ["Que se passe-t-il si ma page PDF est pivotée sur le côté ?", "L'outil lit l'orientation et la zone de recadrage de chaque page afin que votre signature s'affiche droite et non de travers."]
    ],
    conclusion: "Oubliez l'imprimante et le scanner la prochaine fois que vous recevrez un formulaire. Ouvrez l'outil gratuit Signer un PDF de Quicktoolls, ajoutez votre signature en local et renvoyez un PDF net en moins d'une minute."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Extraire le texte d'un PDF scanné gratuitement (OCR)",
    meta: "Transformez vos pages PDF scannées et photos en texte modifiable et copiable grâce à l'OCR gratuit dans le navigateur, en toute confidentialité.",
    intro: "Si vous avez déjà tenté de sélectionner un passage dans un PDF scanné avant de réaliser que toute la page n'est qu'une image plate, vous avez besoin de la reconnaissance optique de caractères (OCR). L'OCR moderne dans le navigateur permet d'extraire du texte modifiable depuis des PDF scannés et des photos de documents en toute confidentialité, sans envoyer vos scans vers une API cloud.",
    sections: [
      {
        h2: "Pourquoi est-il impossible de copier le texte d'un PDF scanné ?",
        p: [
          "Il existe deux types de PDF : les PDF générés numériquement (exportés depuis Word ou Google Docs, qui contiennent de vrais caractères) et les PDF composés d'images (créés par un scanner ou l'appareil photo d'un téléphone, qui ne stockent que des pixels).",
          "Comme un PDF image ne possède aucune couche texte, la recherche Ctrl+F et le copier-coller restent inopérants. L'OCR analyse la forme des pixels, détecte les lignes et les lettres, puis génère un texte brut que vous pouvez modifier, citer ou traduire."
        ]
      },
      {
        h2: "Étapes : extraire du texte avec l'OCR local dans le navigateur",
        steps: [
          "Ouvrez l'outil OCR PDF de Quicktoolls et sélectionnez votre PDF scanné (jusqu'à 10 pages, 20 Mo) ou une photo nette au format PNG, JPG ou WebP.",
          "Choisissez la langue principale du document (anglais, arabe, espagnol ou hindi). Sélectionner le bon modèle linguistique améliore nettement la précision.",
          "Cliquez sur Extraire le texte du PDF. Lors du premier lancement, le navigateur télécharge le modèle linguistique local directement depuis Quicktoolls et exécute Tesseract en WebAssembly sur votre appareil.",
          "Relisez le texte extrait page par page, puis cliquez sur Copier ou Télécharger TXT pour enregistrer un fichier .txt modifiable."
        ]
      },
      {
        h2: "Conseils pour maximiser la précision de l'OCR",
        table: {
          headers: ["Facteur de scan", "Réglage recommandé", "Pourquoi c'est important"],
          rows: [
            ["Résolution", "200 à 300 DPI", "Les petits caractères (9–10 pt) deviennent flous sous 150 DPI"],
            ["Éclairage et contraste", "Lumière uniforme, texte sombre sur fond blanc", "Les ombres et plis génèrent de faux caractères"],
            ["Orientation", "À l'endroit (0°)", "Redressez d'abord les scans couchés avec l'outil Pivoter un PDF"],
            ["Modèle linguistique", "Adapter à l'alphabet principal", "Évite les erreurs sur les accents, l'arabe ou le devanagari"]
          ]
        }
      },
      {
        h2: "Exemple concret : récupérer les clauses d'une facture ou d'un bail scanné",
        p: [
          "Au lieu de ressaisir manuellement une facture d'équipement scannée de 3 pages dans un tableur, passez-la dans l'outil OCR PDF. En quelques secondes, vous obtenez des blocs de texte séparés par page, prêts à être copiés dans Excel, Notion ou Word — et si le scan est penché, redressez-le d'abord avec Pivoter les pages PDF pour une détection de lignes plus propre."
        ]
      }
    ],
    faq: [
      ["Mes documents scannés sont-ils envoyés vers un serveur OCR externe ?", "Non. Le rendu du PDF comme le moteur Tesseract OCR s'exécutent localement dans votre onglet via WebAssembly."],
      ["Puis-je lancer l'OCR sur une simple photo JPG ou PNG au lieu d'un PDF ?", "Oui. L'outil accepte directement les fichiers PDF ainsi que les images PNG, JPG et WebP."],
      ["Pourquoi l'OCR fait-il parfois des erreurs sur l'écriture manuscrite ?", "Les modèles LSTM de Tesseract sont entraînés avant tout sur des polices imprimées ; les majuscules bien formées passent correctement, mais l'écriture cursive demande généralement une relecture manuelle."],
      ["L'outil crée-t-il un PDF indexable ou du texte modifiable ?", "Il génère un texte brut propre et modifiable que vous pouvez copier ou télécharger au format .txt."]
    ],
    conclusion: "Ne perdez plus de temps à retaper vos pages scannées. Passez vos documents dans l'outil gratuit OCR PDF de Quicktoolls pour extraire un texte modifiable en local dans votre navigateur."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "Supprimer les métadonnées d'un PDF avant de le partager",
    meta: "Effacez le nom d'auteur, le logiciel utilisé, les dates et les métadonnées XMP cachées de vos PDF en local avant tout partage.",
    intro: "Chaque PDF exporté depuis Word, Aperçu sur macOS ou Adobe InDesign embarque discrètement des métadonnées cachées : votre nom complet, votre identifiant d'entreprise, le logiciel d'édition, les dates de création et des flux XML (XMP). Avant d'envoyer une candidature anonyme, un appel d'offres ou un rapport public, nettoyer ces informations ne prend que quelques secondes.",
    sections: [
      {
        h2: "Quelles métadonnées cachées se trouvent dans un PDF ?",
        p: [
          "Un PDF enregistre ses propriétés à deux endroits distincts : le dictionnaire Info classique (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) et les flux XML XMP (/Metadata) rattachés au catalogue du document ou à des pages précises.",
          "Beaucoup d'outils en ligne basiques se contentent de vider le dictionnaire Info — voire d'inscrire le nom de leur propre site dans Creator et Producer — en laissant les flux XMP intacts. Un nettoyage complet supprime à la fois les champs Info et les flux XMP sans injecter de nouvelles balises."
        ]
      },
      {
        h2: "Étapes : nettoyer les métadonnées d'un PDF en toute confidentialité",
        steps: [
          "Ouvrez l'outil Supprimer les métadonnées PDF de Quicktoolls et sélectionnez ou glissez votre fichier PDF.",
          "Cliquez sur Supprimer les métadonnées PDF. L'outil analyse le dictionnaire Info et les flux XMP localement dans votre navigateur.",
          "Téléchargez la copie nettoyée (-metadata-clean.pdf) et consultez le récapitulatif affichant les champs effacés.",
          "Ouvrez le PDF téléchargé dans Adobe Reader, Chrome ou Aperçu, puis appuyez sur Ctrl+D (Cmd+D sur Mac) pour vérifier que les propriétés du document sont vides."
        ]
      },
      {
        h2: "Ce que la suppression des métadonnées efface — et ce qu'elle conserve",
        table: {
          headers: ["Élément de données", "Supprimé ?", "Remarques"],
          rows: [
            ["Auteur, Titre, Objet, Mots-clés", "Oui", "Effacés du dictionnaire Info"],
            ["Créateur, Producteur et horodatages", "Oui", "Enregistré avec updateMetadata: false"],
            ["Flux XML XMP /Metadata", "Oui", "Supprimés du catalogue et des pages"],
            ["Texte visible, en-têtes, images", "Non", "Nécessite une modification ou un masquage manuel"]
          ]
        }
      },
      {
        h2: "Exemple concret : soumettre un article académique anonyme ou un dossier d'appel d'offres",
        p: [
          "Les évaluations par les pairs en double aveugle et certains marchés publics disqualifient les fichiers qui révèlent le nom de l'auteur ou de l'organisation dans les propriétés du document. Passer votre export final dans Supprimer les métadonnées PDF garantit la disparition de votre identifiant et des traces logicielles tout en préservant intacte la mise en page."
        ]
      }
    ],
    faq: [
      ["La suppression des métadonnées modifie-t-elle l'apparence ou l'impression du PDF ?", "Non. Le contenu visuel, les polices et la mise en page restent strictement identiques ; seuls les dictionnaires de propriétés et flux XMP cachés sont retirés."],
      ["Quicktoolls inscrit-il son propre nom comme Producteur du PDF ?", "Non. Le fichier est enregistré avec la mise à jour des métadonnées désactivée afin qu'aucun Creator, Producer ni horodatage de remplacement ne soit écrit."],
      ["Supprimer les métadonnées revient-il à caviarder du texte sensible ?", "Non. L'opération efface uniquement les propriétés cachées du fichier : les noms, logos ou commentaires visibles sur la page doivent toujours être retirés avant l'export."],
      ["Mes fichiers sont-ils envoyés sur un serveur ?", "Non. Tout le traitement PDF s'effectue localement dans votre navigateur."]
    ],
    conclusion: "Protégez votre vie privée avant de cliquer sur Envoyer. Passez votre document final dans l'outil Supprimer les métadonnées PDF de Quicktoolls pour effacer les propriétés cachées en quelques secondes."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Aplatir un formulaire PDF remplissable avant envoi",
    meta: "Verrouillez les champs remplis d'un formulaire PDF en contenu statique pour éviter qu'ils ne soient modifiés ou n'apparaissent vides ailleurs.",
    intro: "Vous est-il déjà arrivé de remplir un formulaire PDF, de l'envoyer par e-mail et de vous entendre répondre qu'il est arrivé complètement vierge ? Cela se produit parce que les lecteurs PDF affichent différemment les champs interactifs AcroForm — et les laissent modifiables. Aplatir votre PDF fige définitivement vos réponses dans la page.",
    sections: [
      {
        h2: "Pourquoi les formulaires PDF interactifs posent problème d'un lecteur à l'autre",
        p: [
          "Les formulaires PDF interactifs stockent vos réponses dans des objets de champs séparés (widgets AcroForm) superposés à la page. Lorsqu'un destinataire ouvre ce fichier dans Aperçu sur Mac, sur un navigateur mobile ou sur le logiciel d'un imprimeur, les champs non aplatis peuvent s'afficher vides, se décaler ou être modifiés par erreur.",
          "L'aplatissement fusionne chaque zone de texte, case à cocher, bouton radio et liste déroulante directement dans le rendu graphique de la page pour un affichage identique partout."
        ]
      },
      {
        h2: "Étapes : aplatir un formulaire PDF en quelques secondes",
        steps: [
          "Terminez de remplir votre formulaire PDF et enregistrez-le sur votre appareil.",
          "Ouvrez l'outil Aplatir un PDF de Quicktoolls et déposez le PDF rempli dans le sélecteur.",
          "Cliquez sur Aplatir le PDF. L'outil vérifie la présence de champs AcroForm, les fige en contenu statique et indique le nombre exact de champs verrouillés.",
          "Ouvrez le fichier téléchargé (-flattened.pdf) et vérifiez que vos réponses s'affichent clairement et ne sont plus cliquables ni modifiables."
        ]
      },
      {
        h2: "PDF aplati vs PDF protégé par mot de passe",
        table: {
          headers: ["Fonctionnalité", "PDF aplati", "PDF protégé par mot de passe"],
          rows: [
            ["Verrouille les valeurs des champs", "Oui (définitif)", "Seulement si le lecteur respecte les droits"],
            ["Corrige les bugs de champs vides", "Oui", "Non"],
            ["Exige un mot de passe à l'ouverture", "Non", "Optionnel (mot de passe utilisateur)"],
            ["Idéal pour", "Formulaires RH, fiscaux, scolaires et clients", "Chiffrer des fichiers confidentiels"]
          ]
        }
      },
      {
        h2: "Exemple concret : verrouiller un formulaire fiscal ou d'intégration RH",
        p: [
          "Après avoir saisi les coordonnées de votre entreprise dans un formulaire fournisseur ou un dossier RH remplissable, signez-le avec Signer un PDF puis passez-le dans Aplatir un PDF. Vos interlocuteurs sur Windows, macOS et mobile verront exactement les mêmes valeurs figées, sans risque d'effacer accidentellement un identifiant fiscal ou une case cochée."
        ]
      }
    ],
    faq: [
      ["Les champs d'un PDF aplati peuvent-ils être modifiés par la suite ?", "Non. L'aplatissement convertit définitivement les widgets en contenu statique : conservez toujours votre PDF remplissable d'origine si vous devez le réviser."],
      ["Que se passe-t-il si j'importe un PDF sans champs de formulaire interactifs ?", "Quicktoolls détecte l'absence de champs AcroForm et vous en informe au lieu de modifier le fichier inutilement."],
      ["L'aplatissement supprime-t-il les liens hypertextes ou les notes ?", "L'aplatissement cible spécifiquement les champs de formulaire interactifs ; les liens standards de page et les annotations hors formulaire peuvent rester actifs."],
      ["Mon formulaire rempli est-il envoyé sur un serveur ?", "Non. Tout s'exécute localement dans votre navigateur afin que vos données personnelles et financières restent sur votre appareil."]
    ],
    conclusion: "Assurez-vous que vos formulaires arrivent exactement tels que vous les avez remplis. Utilisez l'outil gratuit Aplatir un PDF de Quicktoolls pour verrouiller les champs interactifs en local avant envoi ou impression."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Découper un gros PDF pour l'envoyer par e-mail",
    meta: "Divisez les fichiers PDF trop lourds en parties sous 5 Mo, 10 Mo ou 20 Mo pour Gmail, Outlook et les portails en ligne, en local dans le navigateur.",
    intro: "Rien ne bloque plus vite une échéance qu'un e-mail rejeté avec l'erreur « La pièce jointe dépasse la taille maximale autorisée ». Lorsque la compression d'un gros PDF ne suffit pas — ou que vous ne pouvez pas dégrader la qualité des photos — découper le PDF selon une taille cible permet d'envoyer des pages nettes en respectant toutes les limites.",
    sections: [
      {
        h2: "Limites courantes des pièces jointes par e-mail et portails",
        table: {
          headers: ["Service / Plateforme", "Taille max de pièce jointe", "Taille cible recommandée"],
          rows: [
            ["Gmail (envoi)", "25 Mo au total", "15 à 18 Mo (compense le surcoût Base64)"],
            ["Outlook / Microsoft 365", "20 Mo par défaut", "12 à 15 Mo"],
            ["Yahoo Mail", "25 Mo au total", "15 à 18 Mo"],
            ["Portails emploi, visa et universités", "2 Mo à 10 Mo", "2 Mo, 5 Mo ou 8 Mo"]
          ]
        }
      },
      {
        h2: "Pourquoi les limites d'e-mail sont plus basses qu'elles n'y paraissent",
        p: [
          "Les protocoles de messagerie encodent les pièces jointes binaires en Base64, ce qui augmente le poids d'un PDF d'environ 33 %. Un PDF de 19 Mo pèse près de 25,3 Mo pendant le transfert et risque d'être rejeté par une limite fixée à 25 Mo. Choisir une taille cible inférieure de 25 à 30 % au plafond annoncé évite les refus de livraison."
        ]
      },
      {
        h2: "Étapes : découper un PDF par taille cible en mégaoctets",
        steps: [
          "Ouvrez l'outil Découper un PDF par taille de Quicktoolls et sélectionnez votre gros PDF (jusqu'à 150 Mo).",
          "Saisissez la taille cible par partie en mégaoctets — par exemple 5 Mo pour un portail strict ou 15 Mo pour Gmail/Outlook (les décimales comme 0,5 Mo ou 2,5 Mo sont acceptées).",
          "Cliquez sur Découper le PDF par taille. Le navigateur regroupe les pages consécutives en plusieurs fichiers sans recompresser ni flouter vos pages.",
          "Téléchargez chaque partie individuellement ou cliquez sur Tout télécharger (ZIP) pour récupérer l'ensemble numéroté d'un coup."
        ]
      },
      {
        h2: "Exemple concret : envoyer un portfolio d'architecture de 38 Mo via Outlook",
        p: [
          "Si votre portfolio de 24 pages pèse 38 Mo et qu'Outlook limite les pièces jointes à 20 Mo, entrez 12 Mo comme taille cible. Quicktoolls découpe le PDF en trois parties séquentielles propres (partie 1, partie 2, partie 3) en affichant les plages de pages exactes pour les envoyer dans trois e-mails clairement nommés."
        ]
      }
    ],
    faq: [
      ["Découper un PDF par taille réduit-il la qualité des images ou du texte ?", "Non. Les pages sont copiées sans perte dans des fichiers PDF plus petits, sans nouveau rendu ni flou."],
      ["Pourquoi une partie dépasse-t-elle légèrement ma taille cible ?", "Si une page unique contient un scan haute résolution plus lourd que votre cible, elle ne peut pas être scindée : l'outil l'isole dans sa propre partie et vous avertit."],
      ["Quand faut-il compresser un PDF plutôt que le découper ?", "Si un portail n'accepte qu'un seul fichier sous 200 Ko ou 1 Mo, utilisez Compresser un PDF à 200 Ko ; si vous pouvez envoyer plusieurs fichiers en qualité d'impression, découpez par taille."],
      ["Mes fichiers PDF sont-ils téléversés pendant le découpage ?", "Non. Tout le découpage et la création de l'archive ZIP s'exécutent localement dans votre navigateur."]
    ],
    conclusion: "Évitez les rejets de pièces jointes sans sacrifier la qualité de vos documents. Utilisez l'outil Découper un PDF par taille de Quicktoolls pour obtenir des fichiers prêts à l'envoi en quelques secondes."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "Numéroter les pages d'un PDF (en ignorant la couverture)",
    meta: "Ajoutez des numéros de page en haut ou en bas de vos PDF, choisissez le numéro de départ et ignorez la page de couverture en local.",
    intro: "Après avoir fusionné plusieurs PDF en un rapport, un mémoire ou une proposition commerciale, la pagination est rarement cohérente — et personne ne souhaite voir un « 1 » imprimé sur la page de couverture. Vous pouvez ajouter une numérotation propre et bien alignée à n'importe quel PDF tout en ignorant la couverture en moins d'une minute.",
    sections: [
      {
        h2: "Pourquoi laisser la page de couverture sans numéro ?",
        p: [
          "Les normes éditoriales (APA, MLA, Chicago et chartes de rapports d'entreprise) laissent la page de titre non numérotée afin de préserver son design, puis font débuter la numérotation à la page 2 — soit à « 1 » (première page de contenu), soit à « 2 » (deuxième page du document).",
          "Lorsque vous assemblez des chapitres exportés depuis différents logiciels avec Fusionner des PDF, ajouter une nouvelle pagination à la fin unifie tout le dossier en une séquence continue."
        ]
      },
      {
        h2: "Étapes : numéroter un PDF en sautant la page 1",
        steps: [
          "Ouvrez l'outil Numéroter les pages d'un PDF de Quicktoolls et déposez votre PDF fusionné.",
          "Définissez le Numéro de départ sur 1 (ou 2 si vous voulez que la deuxième page porte le numéro « 2 »).",
          "Choisissez la Position souhaitée : Bas centre, Bas droite, Haut centre ou Haut droite.",
          "Cochez Ignorer la première page (couverture), puis cliquez sur Ajouter les numéros de page pour télécharger votre PDF numéroté."
        ]
      },
      {
        h2: "Choisir le meilleur emplacement pour les numéros de page",
        table: {
          headers: ["Type de document", "Position recommandée", "Réglage de couverture"],
          rows: [
            ["Rapports et propositions commerciales", "Bas droite", "Ignorer la 1re page, démarrer à 1"],
            ["Travaux universitaires (APA / MLA)", "Haut droite", "Ignorer la page de titre si requis"],
            ["Manuels imprimés et livrets", "Bas centre", "Ignorer la couverture, démarrer à 1"],
            ["Pièces juridiques et dossiers", "Bas droite", "Numéroter toutes les pages dès 1"]
          ]
        }
      },
      {
        h2: "Exemple concret : finaliser un dossier trimestriel de 15 pages",
        p: [
          "Assemblez votre page de garde, la synthèse et les annexes financières avec Fusionner des PDF, puis ouvrez Numéroter les pages d'un PDF. Choisissez Bas droite, activez Ignorer la première page et démarrez à 1. Même les pages au format paysage restent parfaitement alignées, car l'outil tient compte de l'orientation et des marges de chaque page."
        ]
      }
    ],
    faq: [
      ["Les numéros de page risquent-ils de chevaucher mon pied de page existant ?", "Les numéros sont placés proprement dans la marge extérieure de 24 pt. Vérifiez toujours la première et la dernière page numérotée si vos pieds de page sont très bas."],
      ["Cela fonctionne-t-il sur un PDF mêlant pages portrait et paysage ?", "Oui. L'outil lit les dimensions visibles et la rotation de chaque page afin que les numéros restent droits dans la bonne marge."],
      ["Puis-je commencer la numérotation à un nombre supérieur à 1 ?", "Oui. Saisissez n'importe quel entier (par exemple 15 pour un chapitre 2) dans le champ Numéro de départ."],
      ["Mon PDF est-il envoyé sur un serveur ?", "Non. La numérotation s'effectue localement dans votre navigateur."]
    ],
    conclusion: "Offrez une finition soignée à vos rapports et dossiers fusionnés. Ouvrez l'outil Numéroter les pages d'un PDF de Quicktoolls pour paginer vos documents sans toucher à la couverture."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "Convertir des photos iPhone HEIC en JPG sur Windows",
    meta: "Convertissez vos photos iPhone HEIC et HEIF en fichiers JPG standards sur Windows ou tout navigateur — jusqu'à 20 photos par lot en local.",
    intro: "Les iPhone enregistrent par défaut les photos au format HEIC (High Efficiency Image Container) pour économiser de l'espace, mais les PC Windows, les anciens éditeurs d'images et de nombreux portails administratifs ou de recrutement refusent encore les fichiers .heic. Vous pouvez convertir jusqu'à 20 photos HEIC en JPG directement dans votre navigateur, sans acheter d'extension Windows ni envoyer vos photos privées en ligne.",
    sections: [
      {
        h2: "Pourquoi Windows et les sites web refusent les fichiers HEIC",
        p: [
          "Le format HEIC repose sur le codec HEVC (H.265), soumis à des licences de brevets. Windows demande donc une extension vidéo HEVC séparée pour l'aperçu natif, et la plupart des formulaires web n'autorisent encore que les extensions .jpg, .png et .webp.",
          "Convertir vos fichiers HEIC en JPG garantit une compatibilité universelle sur tous les systèmes d'exploitation, messageries, CMS et bornes d'impression."
        ]
      },
      {
        h2: "Étapes : convertir un lot de photos HEIC en JPG en local",
        steps: [
          "Ouvrez le Convertisseur HEIC en JPG de Quicktoolls et glissez jusqu'à 20 photos .heic ou .heif dans la zone de dépôt.",
          "Choisissez la qualité JPG souhaitée : Fichier léger (78 %), Équilibrée (88 % — recommandée pour la plupart des photos) ou Haute qualité (94 %).",
          "Cliquez sur Convertir HEIC en JPG. Le décodeur WebAssembly local intégré convertit chaque image directement sur votre appareil.",
          "Téléchargez les photos une par une ou cliquez sur Tout télécharger en JPG (ZIP) pour récupérer le lot entier d'un seul clic."
        ]
      },
      {
        h2: "HEIC vs JPG : comparatif rapide",
        table: {
          headers: ["Critère", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Taille moyenne", "30 à 50 % plus léger que JPG", "Un peu plus lourd, très optimisé"],
            ["Support Windows et portails web", "Limité sans extensions", "Universel (100 % compatible)"],
            ["E-mail et réseaux sociaux", "Souvent reconverti automatiquement", "Fonctionne partout immédiatement"],
            ["Idéal pour", "Économiser le stockage iPhone", "Téléverser, imprimer et partager"]
          ]
        }
      },
      {
        h2: "Astuce bonus : transférer automatiquement en JPG depuis l'iPhone",
        p: [
          "Sur votre iPhone, ouvrez Réglages → Photos → Transfert vers Mac ou PC et sélectionnez Automatique. Lorsque vous brancherez votre téléphone à Windows en USB, iOS transférera directement des fichiers JPG compatibles — et pour les fichiers HEIC déjà présents sur votre ordinateur, Quicktoolls les convertit en quelques secondes."
        ]
      }
    ],
    faq: [
      ["Mes photos iPhone personnelles sont-elles envoyées sur un serveur cloud ?", "Non. Quicktoolls exécute le décodeur HEIC localement dans votre navigateur via WebAssembly : vos photos ne quittent jamais votre appareil."],
      ["Puis-je convertir plusieurs photos HEIC en même temps ?", "Oui. Sélectionnez jusqu'à 20 fichiers HEIC ou HEIF (30 Mo chacun maximum) et téléchargez-les séparément ou dans une seule archive ZIP."],
      ["La conversion HEIC vers JPG fait-elle perdre en qualité ?", "Avec les réglages Équilibrée (88 %) ou Haute qualité (94 %), la différence visuelle est pratiquement imperceptible à l'œil nu."],
      ["L'outil fonctionne-t-il aussi sur Mac, Chromebook et Android ?", "Oui. Il tourne dans n'importe quel navigateur moderne sur ordinateur ou mobile."]
    ],
    conclusion: "Besoin de vos photos iPhone en JPG immédiatement ? Ouvrez le Convertisseur HEIC en JPG gratuit de Quicktoolls et convertissez-les par lot en toute confidentialité."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "Convertir une image AVIF en JPG pour tout logiciel ou site",
    meta: "Une image web enregistrée en .avif ne s'ouvre pas dans Photoshop, Word ou votre CMS ? Convertissez AVIF en JPG standard en local dans le navigateur.",
    intro: "De plus en plus de sites servent leurs images au format AVIF afin d'alléger drastiquement les pages. Le problème surgit lorsque vous enregistrez une image sur votre ordinateur et que Microsoft Word, PowerPoint, d'anciennes versions de Photoshop ou vos outils d'e-mailing refusent d'ouvrir le fichier .avif. La conversion en JPG règle le souci instantanément.",
    sections: [
      {
        h2: "Pourquoi les images téléchargées sur le web sont au format .avif",
        p: [
          "AVIF (AV1 Image File Format) offre des fichiers plus légers que JPEG et WebP ; les CDN comme Cloudflare et les grands sites e-commerce le livrent donc automatiquement à Chrome, Edge, Firefox et Safari.",
          "Si les navigateurs décodent l'AVIF nativement, de nombreux logiciels de bureau, suites bureautiques et services d'impression attendent encore des fichiers JPEG ou PNG standards."
        ]
      },
      {
        h2: "Étapes : convertir un fichier AVIF en JPG localement",
        steps: [
          "Ouvrez le Convertisseur AVIF en JPG de Quicktoolls et glissez votre fichier .avif dans le sélecteur.",
          "Réglez le curseur de qualité JPG (85 à 92 % conserve des détails nets pour les présentations et le web).",
          "Cliquez sur Convertir en JPG. Comme votre navigateur possède déjà un décodeur AVIF natif, la conversion est instantanée et sans aucun envoi serveur.",
          "Vérifiez l'aperçu et cliquez sur Télécharger JPG pour enregistrer votre image compatible."
        ]
      },
      {
        h2: "AVIF vs WebP vs JPG",
        table: {
          headers: ["Format", "Compression", "Transparence", "Support logiciels et appareils"],
          rows: [
            ["AVIF", "Fichiers les plus légers", "Oui", "En progression (souvent ignoré par les anciens logiciels)"],
            ["WebP", "Très bonne", "Oui", "Excellent sur navigateur, variable en bureautique"],
            ["JPG", "Bonne", "Non (fond blanc)", "Universel sur tous les logiciels et appareils"]
          ]
        }
      },
      {
        h2: "Exemple concret : insérer une photo produit dans PowerPoint ou Word",
        p: [
          "Si le site d'un fournisseur enregistre ses visuels produits en .avif et que PowerPoint refuse de les importer, convertissez chaque fichier avec AVIF en JPG à 90 % de qualité. Les détourages transparents reçoivent automatiquement un fond blanc propre afin de s'intégrer naturellement sur vos diapositives."
        ]
      }
    ],
    faq: [
      ["Que deviennent les zones transparentes lors de la conversion AVIF vers JPG ?", "Le format JPEG ne gère pas la transparence : les pixels transparents sont donc remplis d'un blanc propre au lieu de devenir noirs."],
      ["Cet outil fonctionne-t-il hors ligne une fois la page chargée ?", "Oui. Il s'appuie sur le décodeur AVIF intégré de votre navigateur et le canevas HTML5, sans contacter aucun serveur externe."],
      ["Puis-je aussi redimensionner l'image après la conversion ?", "Oui. Ouvrez l'outil Redimensionner une image en pixels si vous avez besoin de dimensions précises pour un blog ou un formulaire."],
      ["Pourquoi mon navigateur indique-t-il qu'il ne peut pas ouvrir un fichier AVIF ?", "Assurez-vous d'utiliser une version récente de Chrome, Edge, Firefox ou Safari (16+), qui prennent tous en charge le décodage AVIF natif."]
    ],
    conclusion: "Ne restez plus bloqué face à un téléchargement .avif illisible. Convertissez n'importe quelle image AVIF en JPG universel localement avec le Convertisseur AVIF en JPG de Quicktoolls."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Redimensionner des photos pour le web sans perte de qualité",
    meta: "Découvrez les bonnes dimensions en pixels et formats (WebP, JPG, PNG) pour redimensionner vos photos web et booster vos Core Web Vitals.",
    intro: "Importer directement une photo de smartphone brute de 4000×3000 pixels dans un article de blog ou une boutique en ligne peut ajouter 4 Mo inutiles à une seule page — pénalisant les Core Web Vitals (LCP) et les conversions mobiles. Redimensionner à la largeur réelle d'affichage garde vos visuels parfaitement nets pour une fraction du poids.",
    sections: [
      {
        h2: "Dimensions en pixels recommandées selon l'usage web",
        table: {
          headers: ["Emplacement", "Largeur recommandée", "Ratio", "Meilleur format"],
          rows: [
            ["Bannière hero pleine largeur", "1600–1920 px", "16:9", "WebP ou JPG (80–85 %)"],
            ["Image d'article de blog", "1200 px", "16:9 ou 4:3", "WebP ou JPG (82 %)"],
            ["Photo produit e-commerce", "1000–1200 px", "1:1", "WebP ou JPG (85 %)"],
            ["Aperçu Open Graph / réseaux", "1200 × 630 px", "1,91:1", "JPG ou PNG"],
            ["Avatar / photo de profil", "400 × 400 px", "1:1", "WebP ou PNG"]
          ]
        }
      },
      {
        h2: "3 règles pour un redimensionnement net sans déformation",
        p: [
          "1. Conservez toujours les proportions : ne forcez jamais une photo 4:3 dans un cadre 16:9 en l'étirant — recadrez d'abord si vous changez de ratio.",
          "2. N'agrandissez jamais une petite image : passer une miniature de 400 px à 1200 px crée uniquement du flou et un fichier plus lourd.",
          "3. Redimensionnez une seule fois depuis l'original : réenregistrer un JPEG plusieurs fois accumule les artefacts de compression."
        ]
      },
      {
        h2: "Étapes : redimensionner vos images en pixels en local",
        steps: [
          "Ouvrez l'outil Redimensionner une image en pixels de Quicktoolls et déposez votre photo originale.",
          "Indiquez la Largeur maximale cible (par ex. 1200) et laissez la Hauteur maximale vide pour conserver les proportions, ou fixez un cadre maximum.",
          "Choisissez le format de sortie (WebP pour des pages ultra-légères, JPG pour une compatibilité universelle, PNG pour les interfaces nettes) et ajustez la qualité.",
          "Cliquez sur Redimensionner l'image pour vérifier les dimensions exactes et le poids final, puis téléchargez le fichier."
        ]
      }
    ],
    faq: [
      ["Que se passe-t-il si j'indique la largeur sans renseigner la hauteur ?", "Quicktoolls calcule automatiquement la hauteur proportionnelle exacte afin que votre photo ne soit jamais déformée."],
      ["L'outil va-t-il agrandir une photo plus petite que ma largeur cible ?", "Non. Il n'agrandit jamais les petites images, évitant tout rendu flou ou pixelisé."],
      ["Dois-je choisir WebP, JPG ou PNG pour mon site web ?", "Privilégiez WebP (qualité 80–85 %) pour la majorité des photos web : il est en moyenne 25 à 35 % plus léger que JPG à qualité équivalente. Réservez PNG aux icônes ou captures nécessitant une netteté sans perte."],
      ["Mes images sont-elles envoyées sur un serveur ?", "Non. Le redimensionnement s'exécute localement sur le canevas de votre navigateur."]
    ],
    conclusion: "Des images plus légères signifient un meilleur référencement et des visiteurs plus satisfaits. Redimensionnez vos photos aux dimensions exactes avec Quicktoolls."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Ajouter un filigrane sur ses photos en ligne (gratuit)",
    meta: "Ajoutez des filigranes texte discrets et propres sur vos photos de portfolio, boutiques Etsy ou annonces immobilières, localement dans le navigateur.",
    intro: "Que vous partagiez des épreuves clients, vendiez des créations sur Etsy ou publiiez des annonces immobilières, un filigrane discret protège votre crédit sans gâcher le cliché. Voici comment poser un filigrane professionnel localement sans installer de logiciel lourd.",
    sections: [
      {
        h2: "Où placer un filigrane pour qu'il soit efficace ?",
        p: [
          "Un minuscule filigrane collé tout en bas dans un coin se recadre en deux secondes. À l'inverse, un bandeau opaque au centre ruine la photo pour les clients légitimes.",
          "Le bon équilibre consiste en un filigrane texte semi-transparent (opacité de 20 à 35 %) placé légèrement décentré sur une zone détaillée, ou répété en motif léger sur les épreuves clients."
        ]
      },
      {
        h2: "Étapes : ajouter un filigrane texte dans votre navigateur",
        steps: [
          "Ouvrez l'outil Filigrane d'image de Quicktoolls et sélectionnez votre photo.",
          "Saisissez votre nom de marque, votre domaine (ex. © studio.exemple) ou « ÉPREUVE » dans le champ texte du filigrane.",
          "Ajustez la taille de police, l'opacité (commencez vers 25–35 %), la couleur et la position (coin, centre ou mosaïque) en observant l'aperçu en direct.",
          "Cliquez sur Appliquer le filigrane et télécharger pour enregistrer une copie marquée tout en gardant votre original intact."
        ]
      },
      {
        h2: "Réglages de filigrane selon l'usage",
        table: {
          headers: ["Usage", "Opacité", "Emplacement", "Texte recommandé"],
          rows: [
            ["Photos de portfolio / blog", "20–30 %", "Bas droite (en retrait)", "© VotreMarque.com"],
            ["Épreuves clients", "30–40 %", "Centre ou mosaïque", "ÉPREUVE — NE PAS IMPRIMER"],
            ["Immobilier / annonces", "25–35 %", "Bas centre", "Nom de l'agence"],
            ["Aperçu de fichiers numériques", "35–45 %", "Diagonal / mosaïque", "APERÇU UNIQUEMENT"]
          ]
        }
      }
    ],
    faq: [
      ["Le filigrane modifie-t-il ma photo originale ?", "Non. Votre navigateur exporte une nouvelle image filigranée sans jamais écraser votre fichier source."],
      ["Vaut-il mieux un texte blanc ou noir pour le filigrane ?", "Un texte blanc à 25–35 % d'opacité ressort bien sur les fonds sombres ou contrastés ; un texte sombre convient mieux aux ciels clairs ou aux fonds de studio blancs."],
      ["Puis-je aussi ajouter un filigrane sur un document PDF ?", "Oui. Utilisez l'outil Filigrane PDF de Quicktoolls pour les documents PDF multipages (y compris le texte arabe et Unicode)."],
      ["Mes photos sont-elles envoyées sur un serveur ?", "Non. Tout est dessiné localement dans votre navigateur."]
    ],
    conclusion: "Protégez vos photographies et visuels produits avant de les publier. Ajoutez un filigrane sur mesure en quelques secondes avec l'outil Filigrane d'image de Quicktoolls."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Image en Base64 Data URI : quand l'utiliser (ou l'éviter)",
    meta: "Convertissez vos images en Data URI Base64 pour HTML et CSS, comprenez le surcoût de 33 % et sachez quand l'intégration inline est pertinente.",
    intro: "Convertir une image en Data URI Base64 permet de l'intégrer directement dans une balise HTML <img> ou une règle CSS background-image, supprimant une requête réseau. Sur de minuscules icônes d'interface, cela accélère l'affichage ; sur de grandes photos, cela alourdit votre feuille de style et casse la mise en cache. Connaître le bon seuil fait gagner de précieuses millisecondes.",
    sections: [
      {
        h2: "Comment fonctionne un Data URI Base64 ?",
        p: [
          "Un Data URI encode les octets binaires bruts d'une image en caractères ASCII imprimables précédés d'un type MIME, par exemple data:image/png;base64,iVBORw0KGgo.... Comme le navigateur dispose déjà de l'image dans la réponse HTML ou CSS, il l'affiche aussitôt sans second aller-retour HTTP.",
          "La contrepartie : l'encodage Base64 augmente le poids d'environ 33 % (3 octets binaires deviennent 4 caractères ASCII), et les images inline ne peuvent pas être mises en cache séparément du fichier HTML ou CSS."
        ]
      },
      {
        h2: "Quand intégrer en Base64 vs servir un fichier image classique",
        table: {
          headers: ["Type de ressource", "Taille typique", "Utiliser Base64 ?", "Pourquoi"],
          rows: [
            ["Mini-icônes UI / puces", "< 2 Ko", "Oui (bon choix)", "Évite le surcoût d'une requête supplémentaire"],
            ["E-mails / rapports HTML autonomes", "< 20 Ko", "Oui", "Fichier autonome sans liens cassés"],
            ["Bannières hero et photos", "> 20 Ko", "Non", "Alourdit HTML/CSS et bloque le cache navigateur"],
            ["Logos vectoriels", "Toutes", "Préférer <svg> inline", "Plus léger et plus net qu'un PNG en Base64"]
          ]
        }
      },
      {
        h2: "Étapes : générer des extraits HTML et CSS prêts à coller",
        steps: [
          "Ouvrez le Convertisseur Image en Base64 de Quicktoolls et déposez votre icône ou petite image (jusqu'à 10 Mo).",
          "Comparez immédiatement la taille originale du fichier et la taille du texte Base64 affichées automatiquement.",
          "Copiez le Data URI complet, la chaîne Base64 brute ou les extraits prêts à l'emploi CSS background-image et HTML <img>.",
          "Besoin de vérifier une chaîne Base64 existante ? Collez-la dans le panneau inférieur Data URI → image pour prévisualiser et télécharger le fichier décodé."
        ]
      }
    ],
    faq: [
      ["Pourquoi le Base64 pèse-t-il environ 33 % de plus que l'image originale ?", "Base64 représente chaque groupe de 3 octets (24 bits) par 4 caractères ASCII (6 bits chacun), soit une expansion de 4:3 (~33,3 %) avant compression gzip/Brotli."],
      ["Le Base64 fonctionne-t-il dans les signatures d'e-mail HTML ?", "Certains webmails (comme Gmail) bloquent les URI data: pour des raisons de sécurité. Testez dans votre client cible ou hébergez vos logos d'e-mail en HTTPS."],
      ["Puis-je décoder un Data URI Base64 pour retrouver le PNG ou JPG ?", "Oui. Collez toute chaîne data:image/...;base64,... dans le panneau inférieur du Convertisseur Image en Base64 pour l'afficher et la télécharger avec la bonne extension."],
      ["Mon image est-elle envoyée sur un serveur pour la conversion ?", "Non. La conversion utilise l'API locale FileReader de votre navigateur."]
    ],
    conclusion: "Besoin rapide d'un Data URI HTML ou CSS, ou envie d'inspecter une image encodée ? Utilisez le Convertisseur Image en Base64 de Quicktoolls en local."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "Décoder et inspecter un jeton JWT en toute sécurité",
    meta: "Décodez les en-têtes, payloads et claims exp/nbf/iat d'un JWT localement dans votre navigateur et évitez les pièges de sécurité courants.",
    intro: "Lorsqu'une API renvoie soudainement une erreur 401 Unauthorized, inspecter le JSON Web Token (JWT) révèle presque toujours la cause en quelques secondes : claim exp expiré, audience aud incorrecte ou scope manquant. Comme les payloads JWT sont simplement encodés en Base64URL — et non chiffrés — il faut toujours les décoder localement dans votre navigateur, jamais en collant des jetons sensibles sur un serveur distant.",
    sections: [
      {
        h2: "Anatomie d'un JSON Web Token (Header.Payload.Signature)",
        p: [
          "Un JWT signé standard (JWS) se compose de trois segments encodés en Base64URL séparés par des points : le Header (indiquant alg et typ), le Payload (contenant les claims enregistrés iss, sub, aud, exp, nbf, iat ainsi que vos claims personnalisés) et la Signature (qui garantit cryptographiquement l'intégrité).",
          "Un jeton chiffré (JWE) comporte cinq segments séparés par des points et ne peut pas être lu sans la clé de déchiffrement."
        ]
      },
      {
        h2: "Étapes : inspecter un JWT en local sans le téléverser",
        steps: [
          "Ouvrez le Décodeur JWT de Quicktoolls et collez votre jeton (avec ou sans le préfixe « Bearer »).",
          "Consultez les blocs JSON formatés Header et Payload, puis utilisez Copier le header ou Copier le payload si besoin.",
          "Vérifiez le tableau des claims enregistrés : les horodatages exp, nbf et iat sont automatiquement convertis en dates ISO 8601 UTC lisibles, signalant les jetons expirés ou pas encore actifs.",
          "Repérez l'alerte rouge alg: 'none', qui signale un jeton non signé et non sécurisé."
        ]
      },
      {
        h2: "Les principaux claims JWT enregistrés expliqués",
        table: {
          headers: ["Claim", "Signification", "Astuce de débogage"],
          rows: [
            ["exp", "Date d'expiration (secondes Unix)", "Comparez à l'heure UTC actuelle ; un décalage d'horloge provoque des 401"],
            ["nbf", "Valide à partir de (secondes Unix)", "Le jeton est invalide tant que cet horodatage n'est pas atteint"],
            ["iat", "Émis à (secondes Unix)", "Utile pour vérifier l'âge du jeton et le rythme de rafraîchissement"],
            ["iss / aud", "Émetteur / Audience", "Doit correspondre exactement à votre fournisseur d'identité et à votre API"],
            ["sub", "Sujet (ID utilisateur)", "Identifie l'utilisateur ou le compte de service authentifié"]
          ]
        }
      },
      {
        h2: "Rappel de sécurité essentiel : décoder ne signifie pas vérifier",
        p: [
          "N'importe qui peut décoder l'en-tête et le payload d'un JWT — et forger un payload non signé. Un décodeur côté navigateur prouve seulement que la structure est lisible. Votre backend doit toujours vérifier la signature cryptographique à l'aide de votre secret ou clé publique JWKS, et rejeter explicitement alg: 'none'."
        ]
      }
    ],
    faq: [
      ["Est-il sûr de coller un JWT dans le Décodeur JWT de Quicktoolls ?", "Le décodage s'exécute à 100 % localement en JavaScript sans aucune requête réseau. Par bonne pratique, préférez toutefois utiliser des jetons de préproduction ou expirés plutôt que des jetons admin de production."],
      ["Pourquoi mon JWT comporte-t-il 5 parties séparées par des points au lieu de 3 ?", "Un jeton à 5 segments est un jeton chiffré JWE (JSON Web Encryption) et non un JWS signé : son contenu est chiffré et illisible sans la clé privée."],
      ["Pourquoi le claim exp utilise-t-il des secondes plutôt que des millisecondes ?", "La RFC 7519 définit les valeurs NumericDate (exp, nbf, iat) en secondes Unix depuis le 1970-01-01T00:00:00Z, et non en millisecondes JavaScript."],
      ["Cet outil peut-il vérifier ma signature HMAC ou RSA ?", "Non. La vérification de signature requiert votre secret privé ou votre point de terminaison JWKS et doit être effectuée dans votre backend ou votre suite de tests locale."]
    ],
    conclusion: "Déboguez vos en-têtes d'authentification plus vite sans exposer vos jetons à des serveurs tiers. Collez votre jeton dans le Décodeur JWT de Quicktoolls pour une inspection locale instantanée."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "Mémo Regex JavaScript avec exemples pratiques",
    meta: "Maîtrisez les expressions régulières JavaScript : e-mails, URL, groupes de capture et drapeaux (g, i, m, s, u), avec tests en direct.",
    intro: "Une expression régulière bien conçue peut remplacer 40 lignes de découpage fragile par un seul motif lisible — ou casser silencieusement des cas limites si un drapeau manque. Ce mémo pratique sur les regex JavaScript rassemble les motifs réellement utilisés au quotidien par les développeurs, avec nos conseils de test.",
    sections: [
      {
        h2: "Les drapeaux Regex essentiels en JavaScript",
        table: {
          headers: ["Drapeau", "Nom", "Ce qu'il change"],
          rows: [
            ["g", "Global", "Trouve toutes les correspondances au lieu de s'arrêter à la première"],
            ["i", "Insensible à la casse", "Traite A et a de manière identique"],
            ["m", "Multiligne", "^ et $ ciblent le début/la fin de chaque ligne, pas seulement toute la chaîne"],
            ["s", "dotAll", "Permet au point . de capturer aussi les retours à la ligne (\\n)"],
            ["u", "Unicode", "Active les propriétés Unicode (\\p{L}) et gère correctement les emojis"]
          ]
        }
      },
      {
        h2: "6 motifs Regex JavaScript prêts à copier",
        steps: [
          "Date ISO (AAAA-MM-JJ) : (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — utilise des groupes de capture nommés.",
          "Validation de slug URL : ^[a-z0-9]+(?:-[a-z0-9]+)*$ — impose minuscules, chiffres et tirets simples.",
          "Couleur hexadécimale (#RGB ou #RRGGBB) : ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Extraire tous les hashtags (compatible Unicode avec u) : #[\\p{L}\\p{N}_]+.",
          "Vérification basique d'e-mail : ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (confiez la validation complète à un e-mail de confirmation).",
          "Mots répétés côte à côte : \\b(\\w+)\\s+\\1\\b (avec les drapeaux gi) — repère les fautes comme « le le »."
        ]
      },
      {
        h2: "Étapes : tester vos motifs en toute sécurité avant la mise en prod",
        p: [
          "Ouvrez le Testeur Regex de Quicktoolls, saisissez votre motif, activez les drapeaux exacts (g, i, m, s, u) et collez un texte d'exemple réaliste sur plusieurs lignes. Les correspondances se surlignent en temps réel et les groupes de capture numérotés ($1, $2) comme nommés s'affichent dans un tableau clair pour vérifier les positions avant de déployer."
        ]
      },
      {
        h2: "Éviter le retour arrière catastrophique (ReDoS)",
        p: [
          "N'imbriquez jamais de quantificateurs ambigus comme (a+)+$ sur une entrée utilisateur non fiable : une seule chaîne malformée peut figer la boucle d'événements Node.js. Préférez des classes explicites comme [^\\s@]+ et ancrez vos motifs."
        ]
      }
    ],
    faq: [
      ["Pourquoi ma regex ne trouve-t-elle qu'un résultat quand je décoche le drapeau g ?", "Sans le drapeau global (g), RegExp.exec() s'arrête dès la première correspondance, comme String.prototype.match() en JavaScript."],
      ["Quand faut-il activer le drapeau u (Unicode) ?", "Activez toujours u pour les alphabets non latins (arabe, hindi, CJK), les lettres accentuées ou les emojis : sans u, JavaScript découpe les emojis sur 4 octets en deux unités UTF-16."],
      ["Le Testeur Regex de Quicktoolls utilise-t-il le même moteur que mon navigateur ?", "Oui. Il s'appuie sur le moteur RegExp JavaScript natif de votre navigateur : syntaxe et groupes nommés reflètent fidèlement le comportement réel."],
      ["Mes textes de test sont-ils envoyés sur un serveur ?", "Non. Tout s'exécute localement dans votre navigateur."]
    ],
    conclusion: "Vérifiez chaque groupe de capture et cas limite avant votre commit. Testez vos expressions en direct dans le Testeur Regex de Quicktoolls."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Timestamp Unix : secondes vs millisecondes expliquées",
    meta: "Évitez les bugs de date en 1970 ou en l'an 56000 : comprenez les secondes Unix (10 chiffres) vs millisecondes JavaScript (13 chiffres), UTC et ISO 8601.",
    intro: "Si votre application a déjà affiché la date d'inscription d'un utilisateur au 20 janvier 1970 — ou en l'an 56 942 — vous avez rencontré la classique confusion d'unité du timestamp Unix. Secondes (10 chiffres) et millisecondes (13 chiffres) se ressemblent dans les logs JSON, mais les mélanger fausse expirations, graphiques et JWT.",
    sections: [
      {
        h2: "Secondes vs millisecondes selon les langages et API",
        table: {
          headers: ["Plateforme / Standard", "Unité par défaut", "Exemple (2026-11-30T12:00:00Z)", "Chiffres"],
          rows: [
            ["JavaScript (Date.now())", "Millisecondes", "1796040000000", "13 chiffres"],
            ["Java / Kotlin (System.currentTimeMillis)", "Millisecondes", "1796040000000", "13 chiffres"],
            ["Python (time.time()) / PHP / Go", "Secondes", "1796040000", "10 chiffres"],
            ["JWT (exp, iat, nbf) et API Stripe", "Secondes", "1796040000", "10 chiffres"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Secondes", "1796040000", "10 chiffres"]
          ]
        }
      },
      {
        h2: "Pourquoi passer des secondes à new Date() affiche janvier 1970",
        p: [
          "En JavaScript, new Date(value) attend des millisecondes. Si vous passez un timestamp de 10 chiffres comme 1796040000 directement dans new Date(1796040000), JavaScript l'interprète comme 1,79 milliard de millisecondes (~20,7 jours après le 1er janvier 1970). Multiplier par 1000 corrige aussitôt l'erreur : new Date(ts * 1000)."
        ]
      },
      {
        h2: "Étapes : convertir n'importe quel timestamp Epoch ou date ISO",
        steps: [
          "Ouvrez le Convertisseur de Timestamp Unix de Quicktoolls et collez une valeur à 10 chiffres, 13 chiffres, négative (avant 1970) ou une date ISO 8601.",
          "Laissez l'unité sur Détection automatique ou forcez Secondes ou Millisecondes (pratique pour des dates proches de 1970).",
          "Consultez simultanément les secondes Unix, les millisecondes Unix, la date ISO 8601 (UTC), l'heure UTC, l'heure locale et le délai relatif.",
          "Cliquez sur Utiliser l'heure actuelle pour obtenir un timestamp frais, ou Tout copier pour l'intégrer dans un rapport de bug."
        ]
      }
    ],
    faq: [
      ["Qu'est-ce qu'un timestamp Unix négatif ?", "Un timestamp Unix négatif représente une date antérieure au 1er janvier 1970 UTC : par exemple, -86400 secondes correspond au 31 décembre 1969 à 00:00:00 UTC."],
      ["Les timestamps Unix sont-ils affectés par les fuseaux horaires ou l'heure d'été ?", "Non. Un timestamp Epoch est toujours exprimé en UTC. Les fuseaux horaires n'interviennent qu'au moment de formater la date pour un lecteur humain."],
      ["Qu'est-ce que le bug de l'an 2038 ?", "Les entiers signés 32 bits débordent à 2 147 483 647 (19 janvier 2038 UTC). Les systèmes 64 bits modernes et les nombres IEEE-754 de JavaScript gèrent sans problème des dates sur des millénaires."],
      ["Quicktoolls convertit-il les timestamps localement ?", "Oui. Toute l'analyse de dates et la gestion des fuseaux s'exécutent localement dans votre navigateur."]
    ],
    conclusion: "Inspectez n'importe quel timestamp en secondes, millisecondes, UTC et heure locale sans ouvrir la console — essayez le Convertisseur de Timestamp Unix de Quicktoolls."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "Formater ses requêtes SQL pour des revues de code claires",
    meta: "Transformez vos requêtes SQL sur une ligne en clauses indentées et lisibles, tout en préservant chaînes, commentaires et opérateurs en local.",
    intro: "Une requête SQL de 600 caractères sur une seule ligne copiée d'un log ORM ou d'un outil BI est presque illisible : un OR mal placé ou une mauvaise condition JOIN peut doubler silencieusement votre chiffre d'affaires. Un formatage SQL cohérent fait sauter les erreurs de logique aux yeux lors du débogage et des revues de code.",
    sections: [
      {
        h2: "5 habitudes de formatage SQL adoptées par les ingénieurs seniors",
        steps: [
          "Écrivez les mots-clés SQL en majuscules (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) et gardez les noms de tables et colonnes en minuscules ou snake_case.",
          "Commencez chaque clause majeure (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) sur sa propre ligne.",
          "Indentez les conditions booléennes (AND, OR, ON) d'un niveau sous WHERE et JOIN pour lire la logique de filtrage d'un coup d'œil.",
          "Utilisez des alias parlants (u pour users, o pour orders — évitez les a, b, c obscurs) et préfixez les colonnes dans les jointures multiples.",
          "Ne touchez jamais au contenu des chaînes littérales ni des commentaires : évitez tout rechercher-remplacer aveugle sur du SQL brut."
        ]
      },
      {
        h2: "Avant / Après : pourquoi le formatage repère les bugs",
        table: {
          headers: ["Requête brute issue des logs", "Structure formatée lisible"],
          rows: [
            ["Parenthèses manquantes autour de OR difficiles à voir", "Chaque AND/OR apparaît indenté sur sa propre ligne"],
            ["Conditions JOIN noyées au milieu d'une ligne", "LEFT JOIN et ON sont clairement alignés"],
            ["Les diffs de revue montrent toute la requête modifiée", "Les diffs ligne par ligne isolent uniquement le filtre changé"]
          ]
        }
      },
      {
        h2: "Étapes : formater vos requêtes SQL en toute confidentialité",
        p: [
          "Ouvrez le Formateur SQL de Quicktoolls, collez votre requête issue de vos logs ou de psql et cliquez sur Formater le SQL. Le formateur à analyse lexicale préserve les chaînes entre guillemets ('a = b'), les commentaires de ligne --, les commentaires de bloc /* */ et les opérateurs composés (!=, <>, <=, >=, ::), puis vous permet de copier le résultat ou de télécharger un fichier .sql en local afin que vos noms de schémas ne quittent jamais votre poste."
        ]
      }
    ],
    faq: [
      ["Le formateur SQL risque-t-il d'altérer du texte entre guillemets simples ?", "Non. Il analyse séparément les chaînes littérales, identifiants entre guillemets ou crochets et commentaires SQL afin de laisser leur contenu intact."],
      ["Casse-t-il les casts PostgreSQL :: ou les opérateurs != ?", "Non. Les opérateurs multi-caractères dont !=, <>, <=, >=, :=, => et :: sont parfaitement conservés."],
      ["Ma requête SQL est-elle envoyée vers un serveur ?", "Non. Le formatage s'exécute localement dans votre navigateur : vos noms de tables et données restent privés."],
      ["L'outil valide-t-il la requête par rapport au schéma de ma base ?", "Il formate la syntaxe SQL pour la lisibilité ; utilisez toujours EXPLAIN ou une base de préproduction pour valider le schéma et les performances."]
    ],
    conclusion: "Rendez votre prochaine requête plus simple à lire, déboguer et relire. Collez votre SQL brut dans le Formateur SQL de Quicktoolls pour un formatage local instantané."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "Minifier CSS et HTML pour accélérer vos pages web",
    meta: "Réduisez le poids de vos fichiers CSS et HTML sans risque — en préservant calc(), .card :hover et <script> — pour booster vos Core Web Vitals.",
    intro: "Chaque kilo-octet de CSS bloquant le rendu retarde le First Contentful Paint (FCP) et le Largest Contentful Paint (LCP), surtout sur réseau mobile. Minifier CSS et HTML supprime les commentaires, l'indentation et les points-virgules superflus — réduisant souvent le poids brut de 15 à 35 % avant même la compression gzip ou Brotli.",
    sections: [
      {
        h2: "Ce qu'une minification CSS et HTML sûre supprime ou préserve",
        table: {
          headers: ["Élément de code", "Action lors de la minification", "Pourquoi c'est important"],
          rows: [
            ["/* Commentaires CSS */ et <!-- HTML -->", "Supprimés (conserve <!--[if]>)", "Aucun effet à l'exécution ; pur gain d'octets"],
            ["Espaces autour de { } ; , dans les déclarations", "Supprimés", "Sortie compacte sans altérer la cascade"],
            ["Espace avant : dans les sélecteurs (.card :hover)", "Préservé !", "Le supprimer transformerait le descendant en .card:hover"],
            ["Espaces dans calc(100% - 20px)", "Préservés !", "La fonction CSS calc() exige des espaces autour de + et -"],
            ["<script>, <style>, <pre>, <textarea>", "Préservés tels quels", "Évite de casser la syntaxe JS ou les blocs de code"],
            ["Espace entre <b>Bonjour</b> <i>le monde</i>", "Réduit à 1 espace", "Évite de coller les mots en Bonjourle monde"]
          ]
        }
      },
      {
        h2: "Étapes : minifier feuilles de style et balisage en local",
        steps: [
          "Ouvrez le Minifieur CSS (pour vos feuilles de style) ou le Minifieur HTML (pour vos extraits HTML) de Quicktoolls.",
          "Collez votre code source et cliquez sur Minifier le CSS ou Minifier le HTML.",
          "Consultez le gain exact en octets (avant → après et pourcentage économisé) dans la barre d'état.",
          "Cliquez sur Copier le résultat ou Télécharger pour enregistrer votre fichier .css ou .html minifié."
        ]
      },
      {
        h2: "La minification reste-t-elle utile avec Brotli ou Gzip ?",
        p: [
          "Oui. Même si Brotli et Gzip compressent très bien les espaces répétés, minifier en amont apporte encore 5 à 15 % d'octets transférés en moins et réduit le temps d'analyse du navigateur sur les processeurs mobiles modestes."
        ]
      }
    ],
    faq: [
      ["Le Minifieur CSS de Quicktoolls casse-t-il les variables CSS vides comme --x: ; ?", "Non. L'analyseur à états préserve les espaces significatifs entre : et ; ainsi que les chaînes entre guillemets et les valeurs url(...)."],
      ["Le Minifieur HTML risque-t-il de casser le JavaScript dans les balises <script> ?", "Non. Les balises de texte brut (<script>, <style>, <pre>, <code> et <textarea>) sont conservées à l'identique."],
      ["Dois-je modifier directement mes fichiers minifiés par la suite ?", "Non. Conservez toujours vos sources lisibles dans Git et traitez la version minifiée comme un artefact de déploiement."],
      ["Mes feuilles de style ou modèles HTML sont-ils envoyés en ligne ?", "Non. Les deux minifieurs fonctionnent entièrement hors ligne dans votre navigateur."]
    ],
    conclusion: "Allégez vos feuilles de style et pages HTML en toute sécurité. Testez dès maintenant le Minifieur CSS et le Minifieur HTML de Quicktoolls dans votre navigateur."
  },
  "base64-encoding-explained-for-developers": {
    title: "Encodage Base64 expliqué : UTF-8, URL-Safe et usages",
    meta: "Comprenez le fonctionnement de Base64, la différence avec Base64URL pour JWT et URL, la gestion UTF-8 et pourquoi Base64 ne chiffre pas.",
    intro: "Base64 est omniprésent dans le développement web : en-têtes HTTP Basic Auth, segments JWT, secrets Kubernetes, pièces jointes MIME et Data URI inline. Pourtant, c'est aussi l'un des encodages les plus mal compris — notamment concernant l'Unicode et la sécurité.",
    sections: [
      {
        h2: "Ce que fait réellement Base64 (et pourquoi ce n'est PAS du chiffrement)",
        p: [
          "Base64 convertit des octets binaires quelconques en 64 caractères ASCII imprimables (A–Z, a–z, 0–9, +, / et le remplissage =) afin que des données binaires traversent sans altération des protocoles textuels comme JSON, les en-têtes HTTP ou SMTP.",
          "Base64 n'offre aucune confidentialité : n'importe qui peut le décoder instantanément sans clé. Ne l'utilisez jamais pour « cacher » des mots de passe ou des clés API."
        ]
      },
      {
        h2: "Base64 standard vs Base64URL",
        table: {
          headers: ["Variante", "62e et 63e caractères", "Remplissage (=)", "Où elle est utilisée"],
          rows: [
            ["Base64 standard (RFC 4648 §4)", "+ et /", "Généralement requis", "HTTP Basic Auth, e-mails MIME, Data URI, secrets K8s"],
            ["Base64URL (RFC 4648 §5)", "- et _", "Souvent omis", "En-têtes et payloads JWT, OAuth PKCE, paramètres URL"]
          ]
        }
      },
      {
        h2: "Pourquoi btoa() en JavaScript échoue sur les emojis et l'arabe",
        p: [
          "La fonction navigateur btoa() n'accepte que les caractères Latin-1 (0–255) et lève une erreur InvalidCharacterError sur les emojis, l'arabe, l'hindi ou le chinois. Un encodage fiable convertit d'abord la chaîne en octets UTF-8 via TextEncoder — ce que l'outil Encodeur/Décodeur Base64 de Quicktoolls fait automatiquement."
        ]
      },
      {
        h2: "Étapes : encoder ou décoder UTF-8 et Base64URL en local",
        steps: [
          "Ouvrez l'Encodeur/Décodeur Base64 de Quicktoolls et choisissez Base64 standard ou Base64URL (URL-safe).",
          "Saisissez ou collez du texte UTF-8 (y compris des scripts non latins ou du JSON) dans le panneau Encoder, ou collez du Base64 dans le panneau Décoder.",
          "Copiez le résultat en direct — ou repérez aussitôt les caractères invalides et séquences UTF-8 corrompues."
        ]
      }
    ],
    faq: [
      ["Base64 compresse-t-il ou réduit-il la taille de mon texte ?", "Non. Base64 augmente la taille d'environ 33 %, car chaque bloc de 3 octets binaires devient 4 caractères ASCII."],
      ["Pourquoi certaines chaînes Base64 se terminent-elles par = ou == ?", "Le caractère = complète le dernier bloc de 4 caractères lorsque la longueur en octets n'est pas un multiple de 3. Base64URL omet souvent ce remplissage."],
      ["Base64 est-il sûr pour stocker des mots de passe ?", "Jamais. Les mots de passe doivent être hachés avec un algorithme lent et salé (Argon2id, bcrypt ou scrypt), jamais simplement encodés en Base64."],
      ["Quicktoolls envoie-t-il mes chaînes Base64 sur un serveur ?", "Non. Encodage et décodage s'exécutent à 100 % localement dans votre navigateur."]
    ],
    conclusion: "Encodez du texte UTF-8 ou décodez des chaînes Base64 et Base64URL proprement sans aucun envoi serveur grâce à l'outil Base64 de Quicktoolls."
  },
  "seo-url-slug-best-practices-guide": {
    title: "Bonnes pratiques de slug URL SEO : permaliens propres",
    meta: "Créez des slugs URL lisibles et optimisés SEO : tirets vs underscores, longueur idéale, mots vides et translittération des accents.",
    intro: "Un slug URL propre indique à la fois aux internautes et à Google le sujet d'une page avant même le clic. Des slugs brouillons remplis de majuscules, d'identifiants obscurs, d'underscores ou de titres de 18 mots inspirent peu confiance dans les résultats et se cassent au partage. Quelques règles simples suffisent à assainir chaque URL.",
    sections: [
      {
        h2: "7 règles pour des slugs URL SEO performants",
        steps: [
          "Utilisez des tirets (-), pas des underscores (_) : Google recommande explicitement le tiret comme séparateur de mots pour une lecture propre.",
          "Restez en minuscules et chiffres : les serveurs Linux sont sensibles à la casse et les majuscules mélangées créent des contenus dupliqués.",
          "Gardez vos slugs courts (3 à 6 mots descriptifs, idéalement sous 60 caractères) afin qu'ils restent entièrement visibles dans les résultats.",
          "Intégrez le sujet principal naturellement, sans jamais accumuler artificiellement les mots-clés.",
          "Supprimez les mots de liaison inutiles (« le », « de », « un », « dans ») s'ils ne changent pas le sens, tout en restant naturel à lire.",
          "Translittérez les caractères accentués et spéciaux (é → e, ß → ss, ø → o) pour obtenir des URL ASCII propres sans séquences %C3%A9 lors du partage.",
          "Évitez les années dans les slugs pérennes (préférez /guide-slug-seo/ à /guide-slug-seo-2026/) pour mettre à jour votre page sans redirection 301."
        ]
      },
      {
        h2: "Bons vs mauvais slugs URL",
        table: {
          headers: ["Titre de l'article", "Slug faible", "Slug SEO propre"],
          rows: [
            ["10 façons d'accélérer votre site", "/10_Facons_Accelerer_Site_2026/", "/accelerer-votre-site/"],
            ["Guide Café & Straße", "/caf%C3%A9-%26-stra%C3%9Fe/", "/cafe-strasse-guide/"],
            ["Calculer ses mensualités de prêt", "/post?id=4821", "/calculer-mensualites-pret/"]
          ]
        }
      },
      {
        h2: "Étapes : générer automatiquement des slugs propres",
        p: [
          "Ouvrez le Générateur de Slug URL de Quicktoolls, collez votre titre, cochez au besoin Supprimer les mots vides et ASCII uniquement (translittération des accents), fixez une longueur maximale si nécessaire (la coupe se fait proprement entre deux mots) et cliquez sur Copier le slug."
        ]
      }
    ],
    faq: [
      ["Faut-il modifier des slugs existants qui se positionnent déjà sur Google ?", "Évitez de toucher aux URL déjà bien classées sauf nécessité. Si vous renommez un slug, mettez toujours en place une redirection permanente 301 de l'ancienne URL vers la nouvelle."],
      ["Les tirets sont-ils vraiment meilleurs que les underscores pour le SEO ?", "Oui. La documentation officielle de Google sur la structure d'URL conseille d'utiliser des tirets (-) plutôt que des underscores (_) pour séparer les mots."],
      ["Faut-il retirer les mots vides de toutes les URL ?", "Uniquement si le sens reste limpide. Retirer « le » dans « meilleur-moulin-cafe » aide ; retirer « sans » dans « signer-pdf-sans-imprimer » dénaturerait le sujet."],
      ["Le Générateur de Slug URL gère-t-il les titres non anglais ?", "Oui. Il prend en charge les slugs Unicode (y compris arabe et devanagari) ainsi que la translittération ASCII optionnelle pour les caractères européens comme é, ß, ø, æ et ł."]
    ],
    conclusion: "Transformez n'importe quel titre en permalien propre et optimisé pour le SEO en une seconde avec le Générateur de Slug URL de Quicktoolls."
  },
  "compare-two-text-files-find-differences": {
    title: "Comparer deux textes en ligne et repérer chaque écart",
    meta: "Comparez deux versions d'un contrat, d'un article ou d'un fichier de config ligne par ligne, en surlignant ajouts et suppressions en local.",
    intro: "Lorsqu'un client vous renvoie un contrat « légèrement ajusté » ou qu'un collègue modifie un fichier de configuration sans suivi des modifications, relire les deux versions côte à côte à l'œil nu laisse presque toujours passer un chiffre ou un mot changé. Un comparateur de texte dans le navigateur surligne instantanément chaque ajout et suppression.",
    sections: [
      {
        h2: "Quand un comparateur de texte ligne par ligne vous sauve la mise",
        p: [
          "Contrats et devis freelance : vérifiez qu'une contrepartie n'a pas discrètement modifié les délais de paiement, plafonds de responsabilité ou dates de livraison.",
          "Rédaction et traduction : voyez exactement ce qu'un relecteur a affiné entre la version 1 et la version 2.",
          "Fichiers de configuration et .env : comparez vos variables JSON ou .env de préproduction et de production en local sans exposer de secrets à un site externe."
        ]
      },
      {
        h2: "Étapes : lancer une comparaison de texte confidentielle",
        steps: [
          "Ouvrez le Comparateur de texte (Diff) de Quicktoolls, collez le document initial dans Texte original et la révision dans Texte modifié.",
          "Activez les options utiles selon le cas : Ignorer la casse, Ignorer les espaces superflus (idéal si l'indentation a bougé) ou Afficher uniquement les lignes modifiées pour les longs fichiers.",
          "Cliquez sur Comparer les textes pour afficher les ajouts (+) et suppressions (−) en couleur, avec numéros de ligne exacts et compteur récapitulatif."
        ]
      },
      {
        h2: "Choisir les bonnes options de comparaison",
        table: {
          headers: ["Scénario", "Ignorer la casse", "Ignorer les espaces", "Modifications seules"],
          rows: [
            ["Relecture juridique / contrat", "Désactivé", "Désactivé", "Activé (longs docs)"],
            ["Code ou configuration JSON", "Désactivé", "Optionnel", "Activé"],
            ["Article de blog / rédaction", "Optionnel", "Activé", "Désactivé (garder le contexte)"]
          ]
        }
      }
    ],
    faq: [
      ["Mes contrats privés ou fichiers de config sont-ils envoyés sur un serveur ?", "Non. L'algorithme de diff s'exécute intégralement dans votre onglet sans aucune requête réseau."],
      ["Puis-je comparer deux longs documents de plusieurs pages ?", "Oui. Activez Afficher uniquement les lignes modifiées pour aller droit aux paragraphes changés sans faire défiler les passages identiques."],
      ["Pourquoi toutes les lignes apparaissent-elles modifiées alors qu'un seul mot a changé ?", "Vérifiez si une version comporte des espaces de fin ou une indentation différente : l'option Ignorer les espaces superflus élimine ce bruit."],
      ["Puis-je nettoyer un texte brouillon avant de le comparer ?", "Oui. Passez d'abord les deux brouillons dans le Nettoyeur de texte de Quicktoolls si l'un provient d'un PDF."]
    ],
    conclusion: "Ne manquez plus aucune modification discrète. Collez vos deux versions dans le Comparateur de texte de Quicktoolls pour révéler chaque différence localement."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "Nettoyer un texte copié depuis un PDF ou Word",
    meta: "Corrigez les sauts de ligne cassés, doubles espaces, guillemets typographiques et balises HTML parasites d'un texte copié de PDF ou Word.",
    intro: "Copier un paragraphe depuis un PDF laisse presque toujours un résultat désordonné : retours à la ligne forcés en plein milieu de chaque phrase, doubles espaces, guillemets courbes incohérents et lignes vides parasites. Tout corriger manuellement à la touche Retour arrière prend une éternité, alors qu'un nettoyeur de texte remet toute une page au propre en un clic.",
    sections: [
      {
        h2: "Pourquoi le copier-coller depuis un PDF casse chaque ligne",
        p: [
          "Contrairement à Word ou HTML qui stockent des paragraphes fluides, un fichier PDF place chaque ligne de texte à des coordonnées X/Y fixes sur la page. Quand vous copiez depuis un lecteur PDF, il insère un retour à la ligne dur à la fin de chaque ligne visuelle — transformant un seul paragraphe en 12 fragments hachés."
        ]
      },
      {
        h2: "Défauts fréquents du copier-coller et comment les corriger",
        table: {
          headers: ["Problème", "Origine fréquente", "Option du Nettoyeur de texte Quicktoolls"],
          rows: [
            ["Retours à la ligne au milieu des phrases", "Lecteurs PDF et e-mails en texte brut", "Fusionner les lignes coupées"],
            ["Doubles ou triples espaces", "Colonnes PDF justifiées et OCR", "Réduire les espaces multiples + Rogner chaque ligne"],
            ["Guillemets courbes (“ ” ‘ ’) cassant le code/CSV", "Microsoft Word et Google Docs", "Redresser les guillemets courbes"],
            ["Balises <span> ou <p> résiduelles", "Pages web et éditeurs enrichis", "Supprimer les balises HTML"]
          ]
        }
      },
      {
        h2: "Étapes : nettoyer un texte désordonné en quelques secondes",
        steps: [
          "Ouvrez le Nettoyeur de texte de Quicktoolls et collez votre texte brut dans le champ supérieur.",
          "Activez les règles souhaitées (Rogner chaque ligne et Réduire les espaces multiples sont actifs par défaut ; ajoutez Fusionner les lignes coupées pour un PDF ou Redresser les guillemets courbes pour du code).",
          "Vérifiez le texte propre mis à jour en temps réel dans la zone de sortie, puis cliquez sur Copier."
        ]
      }
    ],
    faq: [
      ["L'option Fusionner les lignes coupées colle-t-elle les paragraphes entre eux ?", "Les lignes vides entre paragraphes servent de séparateurs ; seuls les retours forcés à l'intérieur d'un même paragraphe sont réunis en phrases fluides."],
      ["Pourquoi les guillemets courbes provoquent-ils des erreurs en JSON, SQL ou CSV ?", "Les langages de programmation et parseurs attendent des guillemets droits ASCII (\" et '), pas les guillemets typographiques (“ et ”) insérés par Word."],
      ["Puis-je aussi supprimer les lignes en double ou trier une liste ?", "Oui. Ouvrez les Outils de lignes de Quicktoolls pour trier par ordre alphabétique, dédoublonner ou ajouter des préfixes/suffixes."],
      ["Le texte que je colle est-il enregistré ou envoyé ?", "Non. Le nettoyage s'exécute localement en JavaScript dans votre navigateur."]
    ],
    conclusion: "Arrêtez de réparer manuellement les sauts de ligne de vos PDF. Collez votre texte dans le Nettoyeur de texte de Quicktoolls et copiez un texte impeccable en quelques secondes."
  },
  "how-compound-interest-works-with-examples": {
    title: "Intérêts composés : formule, exemples et tableau de croissance",
    meta: "Comprenez comment les intérêts composés font croître votre épargne : formule simple, capitalisation mensuelle vs annuelle et calculateur gratuit.",
    intro: "Les intérêts composés correspondent aux intérêts générés non seulement sur votre capital initial, mais aussi sur les intérêts déjà accumulés. Sur 5, 10 ou 30 ans — sur un livret, une assurance-vie, un PEA ou un ETF indiciel — cet effet boule de neige transforme des versements mensuels réguliers en un capital solide.",
    sections: [
      {
        h2: "La formule des intérêts composés expliquée simplement",
        p: [
          "Pour un versement unique sans apports réguliers, la formule est A = P × (1 + r / n)^(n × t), où P est le capital initial, r le taux d'intérêt annuel sous forme décimale (par ex. 0,07 pour 7 %), n le nombre de périodes de capitalisation par an (12 pour mensuelle, 1 pour annuelle) et t le nombre d'années.",
          "Lorsque vous ajoutez un versement mensuel régulier, chaque nouvel apport commence à composer à son tour — c'est pourquoi démarrer ne serait-ce que 5 ans plus tôt fait une différence majeure."
        ]
      },
      {
        h2: "Exemple réel : 5 000 $ initiaux + 250 $/mois à 7 %/an (capitalisation mensuelle)",
        table: {
          headers: ["Horizon", "Total versé", "Intérêts gagnés", "Capital final"],
          rows: [
            ["5 ans", "20 000 $", "4 987 $", "24 987 $"],
            ["10 ans", "35 000 $", "18 319 $", "53 319 $"],
            ["20 ans", "65 000 $", "85 427 $", "150 427 $"],
            ["30 ans", "95 000 $", "250 552 $", "345 552 $"]
          ]
        }
      },
      {
        h2: "Étapes : simuler votre propre plan d'épargne ou d'investissement",
        steps: [
          "Ouvrez le Calculateur d'intérêts composés de Quicktoolls et indiquez votre Capital de départ et votre Versement mensuel.",
          "Saisissez le Taux d'intérêt annuel (%) espéré et la Durée en années.",
          "Sélectionnez la Fréquence de capitalisation (Mensuelle, Trimestrielle, Quotidienne ou Annuelle) pour comparer les totaux exacts et distinguer vos versements de la croissance composée."
        ]
      }
    ],
    faq: [
      ["Quelle différence entre capitalisation mensuelle et annuelle ?", "À 7 % sur 20 ans pour 10 000 $, la capitalisation annuelle atteint 38 697 $ contre 40 387 $ en mensuel — soit un avantage de 1 690 $ grâce à une fréquence plus élevée."],
      ["Qu'est-ce que la règle des 72 ?", "Divisez 72 par votre taux annuel pour estimer le nombre d'années nécessaires au doublement de votre capital : à 7 %, votre épargne double environ tous les 10,3 ans."],
      ["Ce calculateur prend-il en compte l'inflation ou la fiscalité ?", "Il calcule la croissance nominale ; pour estimer le pouvoir d'achat réel, soustrayez l'inflation prévue (par ex. 2,5–3 %) de votre taux de rendement annuel."],
      ["Mes données financières sont-elles enregistrées ou transmises ?", "Non. Tous les calculs s'effectuent en local dans votre navigateur."]
    ],
    conclusion: "Testez différents montants de versement mensuel et taux de rendement dès maintenant avec le Calculateur d'intérêts composés gratuit de Quicktoolls."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Calculer ses mensualités de prêt et le coût des intérêts",
    meta: "Comprenez l'impact du taux annuel, de la durée et de l'amortissement sur vos mensualités de crédit auto, personnel ou immobilier.",
    intro: "Avant de signer un crédit auto, un prêt personnel ou un emprunt immobilier, ne regarder que la mensualité peut induire en erreur. Allonger un prêt de 3 à 6 ans allège la facture mensuelle, mais peut plus que doubler le total des intérêts payés. Calculer mensualité et coût total d'avance protège votre budget.",
    sections: [
      {
        h2: "Comment fonctionne l'amortissement d'un prêt à taux fixe",
        p: [
          "Pour un prêt amortissable à taux fixe, la mensualité reste identique chaque mois selon la formule M = P × [r(1 + r)^n] / [(1 + r)^n − 1], où P est le capital emprunté, r le taux mensuel (taux annuel ÷ 12) et n le nombre total de mensualités.",
          "Au début du remboursement, une part plus importante de chaque échéance couvre les intérêts ; à mesure que le capital restant dû diminue, une part croissante rembourse le principal."
        ]
      },
      {
        h2: "Exemple réel : prêt auto de 25 000 $ à 6,5 % selon la durée",
        table: {
          headers: ["Durée du prêt", "Mensualité", "Intérêts totaux", "Coût total"],
          rows: [
            ["36 mois (3 ans)", "766,23 $", "2 584 $", "27 584 $"],
            ["48 mois (4 ans)", "592,87 $", "3 458 $", "28 458 $"],
            ["60 mois (5 ans)", "489,15 $", "4 349 $", "29 349 $"],
            ["72 mois (6 ans)", "420,25 $", "5 258 $", "30 258 $"]
          ]
        }
      },
      {
        h2: "Étapes : comparer plusieurs offres de prêt en quelques secondes",
        steps: [
          "Ouvrez le Calculateur de prêt de Quicktoolls et saisissez le Montant du prêt, le Taux d'intérêt annuel (%) et la Durée en années.",
          "Comparez la Mensualité, le Total des intérêts et le Total remboursé sur deux ou trois durées différentes.",
          "Simulez un taux inférieur de 0,5 % ou 1 % pour mesurer l'économie réalisée sur la durée totale en négociant ou en comparant les banques."
        ]
      }
    ],
    faq: [
      ["Que se passe-t-il si le taux d'intérêt est de 0 % ?", "À 0 % (comme pour un financement promotionnel), votre mensualité correspond simplement au capital divisé par le nombre de mois, sans aucun intérêt."],
      ["Quelle différence entre taux nominal et TAEG (APR) ?", "Le taux nominal reflète le coût de base de l'emprunt ; le TAEG (ou APR) inclut les frais de dossier et annexes, ce qui le rend bien plus fiable pour comparer deux offres."],
      ["Une mensualité immobilière inclut-elle les taxes et assurances ?", "Les calculateurs standards estiment le capital et les intérêts ; pensez à ajouter l'assurance emprunteur, la taxe foncière et les charges de copropriété dans votre budget mensuel."],
      ["Mes données de prêt sont-elles stockées sur un serveur ?", "Non. Tout est calculé localement dans votre navigateur."]
    ],
    conclusion: "Comparez mensualités et coût total des intérêts avant de vous engager. Simulez vos chiffres exacts avec le Calculateur de prêt de Quicktoolls."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Calculer une hausse, baisse ou remise en pourcentage",
    meta: "Formules rapides et exemples concrets pour variations en pourcentage, remises cumulées, TVA et marge commerciale, avec calculateur gratuit.",
    intro: "Les pourcentages piègent régulièrement au quotidien — non parce que l'arithmétique est complexe, mais parce que la base de calcul change. Une hausse de 25 % suivie d'une baisse de 25 % NE ramène PAS au prix de départ, et une remise de 20 % plus 10 % supplémentaires vaut 28 % de réduction, pas 30 %.",
    sections: [
      {
        h2: "Les 4 formules de pourcentage du quotidien",
        table: {
          headers: ["Question", "Formule", "Exemple chiffré"],
          rows: [
            ["Combien vaut X % de Y ?", "(X ÷ 100) × Y", "15 % de 240 $ = 36 $"],
            ["X représente quel % de Y ?", "(X ÷ Y) × 100", "45 représente 22,5 % de 200"],
            ["Hausse / baisse en pourcentage", "((Nouveau − Ancien) ÷ Ancien) × 100", "80 $ → 100 $ = +25 %"],
            ["Prix après D % de remise", "Initial × (1 − D ÷ 100)", "120 $ avec −20 % = 96 $"]
          ]
        }
      },
      {
        h2: "Pourquoi +25 % puis −25 % vous laisse plus bas qu'au départ",
        p: [
          "Partez de 100 $. Une hausse de 25 % porte le prix à 125 $. Retirez maintenant 25 % de 125 $ : 25 % de 125 $ font 31,25 $, ce qui laisse 93,75 $ et non 100 $. Comme la baisse s'applique à une base plus élevée, gains et pertes en pourcentage ne sont jamais symétriques."
        ]
      },
      {
        h2: "Taux de marque vs marge sur coût (pour les entrepreneurs)",
        p: [
          "Si un produit coûte 60 $ et se vend 100 $, votre bénéfice est de 40 $. Votre taux de marge sur coût (markup) est de 40 $ ÷ 60 $ = 66,7 %, tandis que votre marge commerciale sur le prix de vente est de 40 $ ÷ 100 $ = 40 %. Confondre les deux est l'un des pièges les plus courants en tarification."
        ]
      }
    ],
    faq: [
      ["Comment fonctionnent les remises cumulées (ex. −20 % puis −10 %) ?", "Multipliez les coefficients restants : 0,80 × 0,90 = 0,72, soit une réduction totale de 28 % et non 30 %."],
      ["Comment retrouver le prix d'origine avant une remise ?", "Divisez le prix soldé par (1 − taux de remise). Si un article coûte 80 $ après 20 % de remise, son prix initial était 80 $ ÷ 0,80 = 100 $."],
      ["Puis-je aussi calculer la TVA et les pourboires ?", "Oui. Quicktoolls propose également des outils dédiés : Calculateur de remise, Calculateur de taxe de vente et Calculateur de pourboire."],
      ["Le calculateur gère-t-il les variations négatives ?", "Oui. Saisissez n'importe quelle valeur initiale et finale pour obtenir l'augmentation positive ou la diminution négative exacte."]
    ],
    conclusion: "Vérifiez toute variation, marge ou remise en quelques secondes sans douter de la formule avec le Calculateur de pourcentage de Quicktoolls."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Moyenne, médiane, mode et écart-type expliqués clairement",
    meta: "Sachez quand choisir moyenne ou médiane, écart-type d'échantillon ou de population et valeurs aberrantes IQR, avec exemples chiffrés.",
    intro: "Affirmer que « le salaire moyen est de 95 000 $ » peut totalement tromper un auditoire si un dirigeant gagne 1,2 million pendant que dix salariés perçoivent 55 000 $. Savoir quand préférer la médiane à la moyenne — et distinguer écart-type d'échantillon et de population — transforme des chiffres bruts en analyses fiables.",
    sections: [
      {
        h2: "Moyenne, médiane ou mode : quel indicateur central choisir ?",
        table: {
          headers: ["Indicateur", "Méthode de calcul", "Meilleur cas d'usage"],
          rows: [
            ["Moyenne", "Somme des valeurs ÷ effectif", "Données globalement symétriques sans valeurs extrêmes"],
            ["Médiane", "Valeur centrale une fois triées", "Données asymétriques avec extrêmes (salaires, immobilier, latence)"],
            ["Mode", "Valeur(s) la/les plus fréquente(s)", "Données catégorielles ou discrètes (pointures, notes d'enquête)"]
          ]
        }
      },
      {
        h2: "Écart-type d'échantillon vs de population (N − 1 vs N)",
        p: [
          "L'écart-type mesure la dispersion des valeurs autour de la moyenne. Utilisez l'écart-type de population (division par N) uniquement si vous avez mesuré chaque individu du groupe complet (ex. les 25 élèves d'une classe).",
          "Utilisez l'écart-type d'échantillon (division par N − 1, correction de Bessel) dès que vos données forment un échantillon issu d'une population plus large (ex. 100 clients sondés). Notez que l'écart-type d'échantillon est indéfini (—) avec une seule observation."
        ]
      },
      {
        h2: "Repérer les valeurs aberrantes avec la règle 1,5 × IQR",
        p: [
          "L'écart interquartile (IQR = Q3 − Q1) encadre les 50 % centraux de vos données. Toute valeur inférieure à Q1 − 1,5 × IQR ou supérieure à Q3 + 1,5 × IQR est signalée comme valeur aberrante à contrôler pour détecter une faute de saisie ou une anomalie."
        ]
      }
    ],
    faq: [
      ["Pourquoi Quicktoolls affiche-t-il « — » pour la variance d'échantillon avec 1 seul nombre ?", "La variance d'échantillon divise par (N − 1) ; pour N = 1 cela reviendrait à diviser par zéro, donc le résultat mathématiquement exact est indéfini (—), et non 0."],
      ["Un jeu de données peut-il n'avoir aucun mode ou plusieurs modes ?", "Oui. Si chaque valeur apparaît exactement le même nombre de fois, il n'y a pas de mode ; si deux valeurs arrivent ex æquo en tête, la série est bimodale."],
      ["Comment séparer mes nombres dans le Calculateur statistique ?", "Virgules, espaces, points-virgules et retours à la ligne fonctionnent tous : vous pouvez coller directement une colonne Excel ou Google Sheets."],
      ["Mes données sont-elles envoyées sur un serveur ?", "Non. Tous les calculs statistiques s'exécutent localement dans votre navigateur."]
    ],
    conclusion: "Collez n'importe quelle colonne de nombres dans le Calculateur statistique de Quicktoolls pour obtenir moyenne, médiane, mode, quartiles, seuils IQR et écarts-types en un instant."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "Convertir un fichier CSV en JSON propre pour vos API",
    meta: "Convertissez vos fichiers CSV (virgule, point-virgule ou tabulation) en tableaux JSON valides localement, sans casser les virgules entre guillemets.",
    intro: "Les tableurs sont parfaits pour préparer des catalogues produits, listes clients ou fichiers de traduction, mais les applications web et API REST parlent JSON. Un script naïf qui découpe à la virgule casse dès qu'une description contient une virgule, un guillemet ou un point-virgule européen. Voici comment convertir du CSV en JSON proprement.",
    sections: [
      {
        h2: "Pourquoi un découpage CSV naïf échoue sur de vrais tableurs",
        p: [
          "La norme RFC 4180 autorise les virgules et même les retours à la ligne dans les champs entre guillemets (comme \"Paris, France\"), les guillemets doublés (\"\") et divers séparateurs — Excel en France, en Allemagne ou en Espagne exporte souvent des points-virgules (;) au lieu de virgules (,).",
          "Le Convertisseur CSV ↔ JSON de Quicktoolls détecte automatiquement le séparateur en tenant compte des guillemets sur plusieurs lignes et lit vos chaînes sans jamais décaler les colonnes."
        ]
      },
      {
        h2: "Structure CSV vs JSON côte à côte",
        table: {
          headers: ["Critère", "CSV (tabulaire)", "JSON (tableau d'objets)"],
          rows: [
            ["Idéal pour", "Excel, Google Sheets, exports en masse", "API, apps JavaScript/Python, NoSQL"],
            ["En-têtes de colonnes", "Première ligne de texte", "Clés répétées sur chaque objet JSON"],
            ["Données imbriquées", "Non gérées nativement", "Prend en charge objets et tableaux imbriqués"],
            ["Sécurité des formules", "Les cellules commençant par = peuvent s'exécuter", "Chaînes brutes, aucune exécution de formule"]
          ]
        }
      },
      {
        h2: "Étapes : convertir CSV en JSON (ou JSON en CSV)",
        steps: [
          "Ouvrez le Convertisseur CSV ↔ JSON de Quicktoolls et collez votre CSV ou déposez un fichier .csv (traité localement).",
          "Cliquez sur CSV → JSON pour générer un tableau JSON d'objets proprement indenté, indexé par votre ligne d'en-tête.",
          "Besoin du sens inverse ? Collez un tableau JSON d'objets et cliquez sur JSON → CSV : l'export protège les virgules et les formules tableur tout en laissant intacts les nombres négatifs comme -42.",
          "Cliquez sur Copier ou Télécharger pour enregistrer votre fichier .json ou .csv."
        ]
      }
    ],
    faq: [
      ["La conversion CSV vers JSON gère-t-elle les exports Excel séparés par point-virgule ?", "Oui. L'analyseur détecte automatiquement la virgule, le point-virgule et la tabulation tout en respectant les champs entre guillemets."],
      ["Puis-je inspecter un gros tableau CSV avant de le convertir ?", "Oui. Ouvrez la Visionneuse CSV de Quicktoolls pour rechercher, filtrer et parcourir vos colonnes dans un tableau triable."],
      ["Que se passe-t-il si mon JSON contient des objets imbriqués ?", "Lors de la conversion JSON vers CSV, les valeurs imbriquées sont sérialisées proprement afin qu'aucune donnée ne soit perdue silencieusement."],
      ["Mes données de tableur sont-elles envoyées sur un serveur ?", "Non. La conversion tourne à 100 % localement dans votre navigateur : listes clients et tarifs restent privés."]
    ],
    conclusion: "Transformez vos tableurs en JSON prêt pour vos API — ou exportez du JSON vers Excel — en toute confidentialité avec le Convertisseur CSV ↔ JSON de Quicktoolls."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "Ratios de contraste WCAG expliqués (guide AA vs AAA)",
    meta: "Respectez les seuils de contraste WCAG 2.1 et 2.2 AA (4,5:1) et AAA (7:1) pour des sites lisibles, conformes et adaptés au mode sombre.",
    intro: "Un texte gris clair sur fond blanc peut paraître minimaliste sur un écran de studio calibré, mais sur un smartphone en plein soleil — ou pour les centaines de millions de personnes malvoyantes ou daltoniennes — il devient illisible. Respecter les ratios de contraste WCAG améliore autant l'accessibilité que vos taux de conversion.",
    sections: [
      {
        h2: "Les seuils de contraste WCAG 2.1 / 2.2 en un coup d'œil",
        table: {
          headers: ["Type de contenu", "WCAG AA (cible légale standard)", "WCAG AAA (renforcé)"],
          rows: [
            ["Texte courant (< 18 pt / < 24 px)", "4,5 : 1", "7,0 : 1"],
            ["Grand texte (≥ 18 pt / 24 px, ou ≥ 14 pt / 18,66 px gras)", "3,0 : 1", "4,5 : 1"],
            ["Composants UI, bordures et icônes (SC 1.4.11)", "3,0 : 1", "3,0 : 1"]
          ]
        }
      },
      {
        h2: "Pourquoi le niveau WCAG AA (4,5:1) s'impose partout",
        p: [
          "Le niveau WCAG 2.1 AA sert de référence à l'Acte législatif européen sur l'accessibilité (EAA), au RGAA en France, à l'ADA et à la Section 508 aux États-Unis, ainsi qu'aux normes du Royaume-Uni, du Canada (AODA) et d'Australie.",
          "Le Vérificateur de contraste de Quicktoolls applique le seuil exact de linéarisation sRGB de WCAG 2.1/2.2 (0,04045) afin que vos badges de validation correspondent aux audits officiels."
        ]
      },
      {
        h2: "Étapes : vérifier et corriger les paires de couleurs de votre marque",
        steps: [
          "Ouvrez le Vérificateur de contraste de couleurs de Quicktoolls et saisissez vos codes HEX de texte et d'arrière-plan (ou utilisez les sélecteurs et le bouton Inverser).",
          "Observez le ratio en direct (de 1:1 à 21:1) ainsi que les quatre badges AA/AAA pour texte normal et grand texte.",
          "Si une couleur de marque échoue au niveau AA sur fond blanc (par exemple un bouton orange vif ou cyan clair avec texte blanc), foncez légèrement le bouton ou passez le texte en #111827 jusqu'à dépasser 4,5:1."
        ]
      }
    ],
    faq: [
      ["Quel est le ratio de contraste maximal possible ?", "Le noir pur (#000000) sur blanc pur (#FFFFFF) offre le contraste maximal de 21:1."],
      ["Les logos ou boutons désactivés doivent-ils atteindre 4,5:1 ?", "Selon WCAG 2.1 SC 1.4.3, les éléments purement décoratifs, les contrôles inactifs et les logotypes sont exemptés, même si soigner leur lisibilité améliore l'expérience utilisateur."],
      ["Le mode sombre doit-il aussi respecter le ratio 4,5:1 ?", "Oui. Vérifiez particulièrement les textes secondaires et placeholders en mode sombre : un gris foncé sur fond ardoise descend souvent sous 3:1."],
      ["Puis-je créer toute une palette accessible à partir d'une couleur de marque ?", "Oui. Associez le Générateur de palette de couleurs de Quicktoolls au Vérificateur de contraste pour tester nuances et teintes."]
    ],
    conclusion: "Contrôlez chaque combinaison de texte, bouton et mode sombre en quelques secondes avec le Vérificateur de contraste de couleurs de Quicktoolls."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Dégradés CSS et box-shadow modernes : guide pratique",
    meta: "Créez des dégradés CSS linéaires, radiaux ou coniques fluides et des ombres portées réalistes sans couleurs ternes ni images lourdes.",
    intro: "Des dégradés CSS soignés et des box-shadow subtiles apportent profondeur et hiérarchie à vos interfaces sans aucune requête image supplémentaire. Ce qui distingue les vieilles ombres portées des années 2010 d'une UI moderne tient à l'angle, l'opacité, le spread négatif et l'harmonie des teintes.",
    sections: [
      {
        h2: "3 secrets pour des dégradés CSS fluides et lumineux",
        p: [
          "1. Restez dans un écart de 30 à 60 degrés sur la roue chromatique (par ex. indigo #4f46e5 vers cyan #06b6d4) : relier deux couleurs complémentaires (rouge vers vert) crée une zone grisâtre terne au milieu.",
          "2. Privilégiez les dégradés linéaires à 135deg pour un éclairage naturel venant du coin supérieur gauche sur vos cartes et boutons.",
          "3. Exploitez les dégradés coniques pour des anneaux radiaux, jauges de progression et bordures d'accent."
        ]
      },
      {
        h2: "Recettes box-shadow pour des cartes UI modernes",
        table: {
          headers: ["Style", "Décalage / Flou / Spread", "Opacité", "Idéal pour"],
          rows: [
            ["Carte légèrement surélevée", "0px 10px 15px -3px", "10–20 %", "Cartes de contenu, grilles tarifaires"],
            ["Modale / popover flottant", "0px 20px 35px -8px", "20–28 %", "Boîtes de dialogue, menus déroulants"],
            ["Décalage néo-brutaliste net", "8px 8px 0px 0px", "100 %", "Badges éditoriaux audacieux et CTA"],
            ["Focus interne (inset)", "inset 0px 2px 6px 0px", "12–18 %", "Boutons enfoncés et champs de saisie"]
          ]
        }
      },
      {
        h2: "Étapes : concevoir et copier du CSS pur visuellement",
        steps: [
          "Ouvrez le Générateur de dégradé CSS de Quicktoolls, choisissez Linéaire, Radial ou Conique, ajoutez jusqu'à 5 points de couleur, ajustez leur position et copiez la règle CSS background prête à coller.",
          "Ouvrez le Générateur de Box Shadow CSS de Quicktoolls pour régler décalages X/Y, flou, spread, couleur et opacité — ou partez d'un préréglage — et copiez la règle box-shadow exacte.",
          "Vérifiez toujours le contraste du texte sur les zones la plus claire et la plus foncée de votre dégradé avec le Vérificateur de contraste."
        ]
      }
    ],
    faq: [
      ["Pourquoi un spread négatif (comme -3px) rend-il l'ombre d'une carte plus nette ?", "Un léger spread négatif rentre l'ombre sur les bords gauche et droit, imitant une lumière naturelle venant du dessus au lieu d'un halo flou tout autour."],
      ["Les dégradés CSS pénalisent-ils les performances ?", "Non. Les dégradés CSS sont rendus nativement par le moteur graphique du navigateur sans aucun téléchargement d'image."],
      ["Comment gérer les box-shadow en mode sombre ?", "Sur fond sombre, combinez une ombre plus soutenue avec une fine bordure claire de 1px (ex. rgba(255,255,255,0.08)) pour bien détacher les cartes."],
      ["Puis-je minifier mon CSS final après l'avoir copié ?", "Oui. Collez votre feuille de style dans le Minifieur CSS de Quicktoolls pour retirer commentaires et espaces superflus avant mise en ligne."]
    ],
    conclusion: "Concevez des dégradés nets et des ombres réalistes sans tâtonner sur les pixels avec les générateurs CSS de Quicktoolls."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "Calculer les jours ouvrés entre deux dates (jours fériés)",
    meta: "Comptez les jours ouvrés entre deux dates en excluant les week-ends samedi–dimanche ou vendredi–samedi et vos jours fériés personnalisés.",
    intro: "Lorsqu'un contrat prévoit « livraison sous 15 jours ouvrés » ou qu'une équipe RH calcule des congés autour des jours fériés, compter à la main sur un calendrier entraîne vite des erreurs — surtout entre fins de mois, années bissextiles et week-ends régionaux différents.",
    sections: [
      {
        h2: "Date de fin incluse ou exclue : éviter l'erreur classique d'un jour",
        p: [
          "L'erreur de planification la plus fréquente consiste à oublier si la date de fin compte. Du lundi au vendredi représente 4 jours écoulés (date de fin exclue — utilisé pour les délais de livraison « livré en 4 jours ouvrés »), mais 5 jours travaillés (date de fin incluse — utilisé pour les congés payés et la capacité d'un sprint).",
          "Le Calculateur de jours ouvrés de Quicktoolls propose une case explicite « Inclure aussi la date de fin » afin que les équipes RH comme logistiques obtiennent le chiffre exact."
        ]
      },
      {
        h2: "Les régimes de week-end dans le monde",
        table: {
          headers: ["Région", "Week-end standard", "Semaine ouvrée"],
          rows: [
            ["UE, États-Unis, Royaume-Uni, Canada, Australie, EAU", "Samedi et dimanche", "Lundi – vendredi (5 jours)"],
            ["Arabie saoudite, Égypte, Qatar, Koweït, Jordanie", "Vendredi et samedi", "Dimanche – jeudi (5 jours)"],
            ["Certaines régions d'Inde et commerce", "Dimanche seul", "Lundi – samedi (6 jours)"]
          ]
        }
      },
      {
        h2: "Étapes : compter les jours ouvrés hors jours fériés",
        steps: [
          "Ouvrez le Calculateur de jours ouvrés de Quicktoolls et choisissez votre Date de début et votre Date de fin.",
          "Sélectionnez la règle de week-end adaptée (Samedi et dimanche, Vendredi et samedi ou Dimanche seul) et cochez « Inclure aussi la date de fin » si vous comptez des jours de travail.",
          "Collez les jours fériés ou fermetures d'entreprise (une date AAAA-MM-JJ par ligne) dans la liste à exclure : les dates invalides sont signalées automatiquement.",
          "Consultez le décompte exact des jours ouvrés, jours calendaires, jours de week-end et jours fériés exclus, puis cliquez sur Copier le résultat."
        ]
      }
    ],
    faq: [
      ["Que se passe-t-il si un jour férié tombe un week-end ?", "Le calculateur décompte d'abord les week-ends afin qu'un jour férié tombant un samedi ou un dimanche ne soit jamais soustrait deux fois."],
      ["Le passage à l'heure d'été fausse-t-il le calcul des jours ouvrés ?", "Non. Toute l'arithmétique s'effectue en jours calendaires UTC, ce qui évite tout décalage d'un jour lors des changements d'heure."],
      ["Que se passe-t-il si la date de fin est antérieure à la date de début ?", "Quicktoolls calcule automatiquement l'intervalle absolu entre les deux dates et vous signale qu'elles ont été inversées."],
      ["Puis-je aussi afficher un compte à rebours en jours, heures et minutes ?", "Oui. Utilisez l'outil Jours restants avant une date de Quicktoolls pour suivre une échéance ou un lancement en direct."]
    ],
    conclusion: "Calculez précisément vos délais projets, SLA et soldes de congés en quelques secondes avec le Calculateur de jours ouvrés de Quicktoolls."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Créer un mot de passe solide (longueur vs complexité)",
    meta: "Découvrez pourquoi la longueur bat les symboles complexes, comment fonctionnent entropie et temps de craquage, et générez des mots de passe en local.",
    intro: "Pendant des décennies, les sites ont imposé des mots de passe courts et tordus comme P@ssw0rd! — pénibles à retenir pour un humain et cassés en quelques secondes par les GPU modernes. Les recommandations actuelles du NIST renversent cette logique : la longueur et le vrai hasard surpassent toujours les substitutions de caractères.",
    sections: [
      {
        h2: "Pourquoi la longueur bat la complexité (mathématiques de l'entropie)",
        p: [
          "La robustesse d'un mot de passe se mesure en bits d'entropie : Entropie = Longueur × log₂(Jeu de caractères). Ajouter 4 caractères aléatoires multiplie exponentiellement le nombre d'essais nécessaires — bien plus que de remplacer « a » par « @ ».",
          "Un serveur GPU hors ligne peut tester plus de 10 milliards de empreintes faibles par seconde, alors qu'une connexion en ligne limitée n'autorise qu'environ 100 essais par heure. Une forte entropie protège vos comptes même si la base d'un site fuite."
        ]
      },
      {
        h2: "Longueur du mot de passe et temps de craquage hors ligne (10 Md/s)",
        table: {
          headers: ["Type de mot de passe", "Longueur", "Entropie approx.", "Force brute hors ligne"],
          rows: [
            ["Mot courant + chiffres (ex. Ete2026!)", "11 car.", "< 30 bits (dictionnaire)", "Secondes à minutes"],
            ["8 caractères aléatoires (mixtes + symboles)", "8 car.", "~52 bits", "Quelques jours"],
            ["14 caractères aléatoires (mixtes + symboles)", "14 car.", "~91 bits", "Milliards d'années"],
            ["16–20 caractères aléatoires (gestionnaire)", "16–20 car.", "105–131 bits", "Pratiquement infini"]
          ]
        }
      },
      {
        h2: "Étapes : générer et tester vos mots de passe en toute confidentialité",
        steps: [
          "Ouvrez le Générateur de mots de passe de Quicktoolls, qui s'appuie sur l'API cryptographique crypto.getRandomValues() de votre navigateur — jamais sur Math.random().",
          "Choisissez au moins 16 caractères avec majuscules, minuscules, chiffres et symboles (ou excluez les caractères ambigus l, 1, O, 0 si vous devez le saisir à la main).",
          "Envie d'auditer l'entropie d'un mot de passe existant sans l'envoyer sur le réseau ? Collez-le dans le Testeur de robustesse de Quicktoolls pour voir ses bits d'entropie et les temps de craquage hors ligne vs en ligne localement."
        ]
      }
    ],
    faq: [
      ["Les mots de passe générés par Quicktoolls sont-ils envoyés sur un serveur ?", "Jamais. La génération utilise l'API locale Web Crypto (crypto.getRandomValues) de votre navigateur sans aucun trafic réseau."],
      ["Dois-je changer mon mot de passe fort tous les 90 jours ?", "La norme NIST SP 800-63B déconseille les changements périodiques arbitraires, qui poussent à choisir des motifs prévisibles. Changez un mot de passe dès qu'une fuite est suspectée — et utilisez un mot de passe unique par site."],
      ["Une phrase de passe aléatoire de 4 mots est-elle suffisante ?", "Quatre mots vraiment aléatoires tirés d'une liste Diceware de 7 776 mots offrent ~51,7 bits d'entropie ; 5 à 6 mots aléatoires atteignent 64–77+ bits tout en restant faciles à taper sur mobile."],
      ["Quelle est la meilleure habitude au-delà de la longueur ?", "Ne réutilisez jamais le même mot de passe sur deux sites et activez l'authentification à deux facteurs (2FA) sur vos e-mails, banques et comptes professionnels."]
    ],
    conclusion: "Arrêtez de réutiliser des mots de passe faibles. Créez des mots de passe cryptographiquement aléatoires de 16 caractères ou plus en local avec le Générateur de mots de passe de Quicktoolls."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Conversion métrique vers impérial : tableau des unités",
    meta: "Tableau pratique pour convertir cm en pouces, kg en livres, Celsius en Fahrenheit, km en miles et litres en gallons, avec convertisseur en direct.",
    intro: "Que vous suiviez une recette américaine, lisiez les distances routières à l'étranger, expédiiez un colis international ou régliez un thermostat outre-Atlantique, passer sans erreur du système métrique (SI) aux unités impériales ou américaines évite bien des mauvaises surprises.",
    sections: [
      {
        h2: "Tableau de conversion quotidien métrique ↔ impérial",
        table: {
          headers: ["Catégorie", "Unité métrique", "Équivalent impérial / US", "Astuce mentale rapide"],
          rows: [
            ["Longueur", "1 pouce = 2,54 cm", "1 mètre ≈ 3,281 pieds", "10 cm ≈ 4 pouces"],
            ["Distance", "1 km ≈ 0,6214 mile", "1 mile = 1,609 km", "100 km/h ≈ 62 mph"],
            ["Poids", "1 kg ≈ 2,2046 lb", "1 lb = 453,6 g", "Doublez les kg, ajoutez 10 %"],
            ["Volume (US)", "1 litre ≈ 0,2642 gal US", "1 tasse US ≈ 236,6 mL", "4 litres ≈ 1,06 gal US"],
            ["Température", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (temp. ambiante)"]
          ]
        }
      },
      {
        h2: "Attention aux gallons et pintes américains vs britanniques",
        p: [
          "Un gallon liquide américain équivaut à 3,785 litres (16 tasses US), tandis qu'un gallon impérial britannique atteint 4,546 litres — soit 20 % de plus ! Vérifiez toujours si une recette ou une consommation de carburant utilise le système américain ou britannique."
        ]
      },
      {
        h2: "Étapes : convertir n'importe quelle unité avec précision",
        steps: [
          "Ouvrez le Convertisseur d'unités de Quicktoolls et choisissez une catégorie : Longueur, Poids, Température, Surface, Volume, Vitesse, Stockage de données ou Consommation.",
          "Saisissez votre valeur (les chiffres arabes et standards fonctionnent tous deux) puis choisissez les unités De et Vers.",
          "Utilisez le bouton Inverser pour basculer instantanément le sens de conversion et profitez des contrôles de cohérence (l'outil signale même les températures sous le zéro absolu, −273,15 °C)."
        ]
      }
    ],
    faq: [
      ["Quelle est la formule exacte pour convertir Celsius en Fahrenheit ?", "Multipliez les degrés Celsius par 9/5 (1,8) puis ajoutez 32. Par exemple, 25 °C × 1,8 + 32 = 77 °F. Pour revenir en Celsius, soustrayez 32 puis divisez par 1,8."],
      ["Combien de centimètres représentent 5 pieds 9 pouces ?", "5 pieds 9 pouces = 69 pouces ; 69 × 2,54 = 175,26 cm."],
      ["Quelle est la différence entre Mo (décimal) et Mio (binaire) ?", "Les fabricants de disques utilisent la base décimale (1 Mo = 1 000 Ko), tandis que les systèmes affichent souvent la base binaire (1 Mio = 1 024 Kio) — d'où un disque de 1 To affiché à ~931 Gio sous Windows."],
      ["Le Convertisseur d'unités de Quicktoolls fonctionne-t-il hors ligne ?", "Oui. Une fois la page chargée, toutes les conversions s'exécutent instantanément dans votre navigateur."]
    ],
    conclusion: "Obtenez des conversions exactes en longueur, poids, température, volume, vitesse et données sans mémoriser les coefficients grâce au Convertisseur d'unités de Quicktoolls."
  }
};
