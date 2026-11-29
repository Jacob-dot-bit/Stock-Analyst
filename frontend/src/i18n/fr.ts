import type { Catalogue } from './types'

export const fr: Catalogue = {
  // --- Shell ---------------------------------------------------------------
  'app.title': 'Stock Analyst',
  'nav.portfolio': 'Portefeuille',
  'nav.weekly': 'Cette semaine',
  'nav.transactions': 'Transactions',
  'nav.watchlist': 'Watchlist',
  'nav.gems': 'Pépites',
  'nav.taxPrep': 'Préparation fiscale',
  'nav.risk': 'Risques',
  'nav.budget': 'Budget',
  'nav.journal': 'Journal',
  'nav.menu': 'Menu',

  // --- Login ---------------------------------------------------------------
  'auth.title': 'Connexion',
  'auth.subtitle': 'Connecte-toi pour voir ton portefeuille.',
  'auth.username': 'Identifiant',
  'auth.password': 'Mot de passe',
  'auth.code': 'Code à 6 chiffres',
  'auth.codeHint': 'Le code affiché par ton appli d\'authentification.',
  'auth.signIn': 'Se connecter',
  'auth.signingIn': 'Connexion…',
  'auth.back': 'Recommencer',
  'auth.signOut': 'Se déconnecter',
  'auth.invalidCredentials': 'Identifiant, mot de passe ou code incorrect.',
  'auth.locked': {
    one: 'Trop de tentatives ratées. Réessaie dans {count} minute.',
    other: 'Trop de tentatives ratées. Réessaie dans {count} minutes.',
  },
  'auth.notConfigured': 'Aucun compte pour l\'instant. Sur la machine du backend : python -m app.auth set-password',
  'auth.unreachable': 'Connexion impossible ({detail}).',
  'alerts.tooltip': {
    one: '{count} élément de la watchlist a atteint son prix cible',
    other: '{count} éléments de la watchlist ont atteint leur prix cible',
  },
  'language.label': 'Langue',
  'theme.switchToLight': 'Passer au thème clair',
  'theme.switchToDark': 'Passer au thème sombre',
  'app.disclaimer':
    "Cet outil produit des indicateurs à partir de données publiques ; ce ne sont pas des conseils en investissement. Les décisions restent les vôtres.",
  'build.label': 'build {commit}',
  'build.committedAt': 'commit du {date}',
  'build.mismatch': "L'interface ({frontend}) et le serveur ({backend}) ne tournent pas sur le même commit : redémarrez le service oublié après la mise à jour.",
  'build.unknown': 'inconnu',

  // --- Common --------------------------------------------------------------
  'common.ok': 'OK',
  'common.cancel': 'Annuler',
  'common.save': 'Enregistrer',
  'common.saving': 'Enregistrement…',
  'common.running': 'En cours…',
  'common.add': 'Ajouter',
  'common.delete': 'Supprimer',
  'common.edit': 'Modifier',
  'common.loading': 'Chargement…',
  'common.actions': 'Actions',
  'common.notComputable': 'non calculable',
  'common.notApplicable': 'non applicable',
  'common.none': '—',

  // --- Portfolio page ------------------------------------------------------
  'portfolio.title': 'Portefeuille',
  'portfolio.subtitle': 'Positions détenues et résultat latent.',
  'portfolio.lastImport': 'Dernier import : {date}.',
  'portfolio.lastRefresh': 'Prix mis à jour le {date} à {time}',
  'portfolio.openPositions': 'Positions ouvertes',
  'portfolio.manageData': 'Gérer les données',

  'totals.positions': 'Positions',
  'totals.marketValue': 'Valeur de marché ({currency})',
  'totals.unrealized': 'Résultat latent ({currency})',
  'totals.unrealizedTooltip':
    "Écart entre la valeur au dernier cours disponible et votre prix moyen d'achat. Le résultat n'est réalisé qu'après une vente.",
  'totals.realized': 'Résultat réalisé ({currency})',
  'totals.performance': 'Performance',
  'totals.performanceTooltip':
    "Résultat latent exprimé en pourcentage de la valeur investie — pas un rendement annualisé.",
  'totals.incomplete': {
    one: "{count} position ne peut pas être valorisée pour l'instant — prix pas encore récupéré, devise inconnue ou taux de change indisponible. Elle est exclue des totaux plutôt que comptée à zéro, ce qui donnerait un total faux à l'apparence juste. Un clic sur \"Actualiser\" peut résoudre ça.",
    other:
      "{count} positions ne peuvent pas être valorisées pour l'instant — prix pas encore récupéré, devise inconnue ou taux de change indisponible. Elles sont exclues des totaux plutôt que comptées à zéro, ce qui donnerait un total faux à l'apparence juste. Un clic sur \"Actualiser\" peut résoudre ça.",
  },
  'totals.staleDeclaredValuations':
    "Le total inclut une ou plusieurs valorisations déclarées anciennes (Mintos, Amundi ESR…) — ces positions sont bien comptées dans le total, mais leur valeur peut ne plus refléter le portefeuille actuel. Voir Santé des données pour le détail.",

  'accounts.title': 'Par compte',
  'accounts.account': 'Compte',
  'accounts.positions': 'Positions',
  'accounts.invested': 'Investi',
  'accounts.investedTooltip': "Coût d'acquisition déclaré par le courtier — ne bouge pas avec le marché.",
  'accounts.value': 'Valeur',
  'accounts.unrealized': 'Latent',
  'accounts.performance': 'Perf.',
  'accounts.realized': 'Réalisé',
  'accounts.realizedTooltip': "Positions clôturées, et pour Mintos les intérêts et bonus perçus moins frais et retenues : de l'argent déjà touché.",
  'accounts.lateExposure': "dont {amount} de capital sur des prêts en retard (montant à risque, non déduit de la valeur).",

  // --- Performance approximation caveats (DEVLOG "Decision 3u.47") ---------
  'performance.mintosInterestIncome':
    'Intérêts et bonus perçus moins frais/taxes depuis le {since}, comptés en résultat réalisé : la valeur est le capital restant dû, sans plus-value latente.',
  'performance.amundiApproximateGain':
    "Gain approché : part proportionnelle du gain du compte « {account} », basé sur les versements/abondement/intéressement connus depuis {since} — les années non importées ne comptent pas dans ce total, ce qui peut surestimer ce gain.",
  'performance.amundiRealGainSinceSnapshot':
    "Gain réel de ce fonds depuis le {since} : calculé à partir du dernier relevé ayant communiqué son gain, la quantité détenue n'ayant pas changé depuis.",
  'performance.amundiGainFromOperations':
    "Gain réel de ce fonds : valeur actuelle moins ce que vous y avez versé vous-même depuis le {since} (versements, participation, intéressement), d'après le journal des opérations Amundi. L'abondement de l'entreprise ({match} €) compte dans le gain.",

  // --- Fraîcheur des valorisations déclarées (DEVLOG "Decision 3u.50") -----
  'valuation.declaredFresh':
    'Valeur déclarée par {provider} au {date} — le dernier relevé importé, dans le délai attendu pour ce type de source.',
  'valuation.declaredStale':
    "Valeur déclarée par {provider} au {date} — le dernier relevé importé, mais plus ancien que le délai attendu pour ce type de source. Elle reste comptée dans le total ; elle peut simplement ne plus refléter le portefeuille actuel. Réimportez un relevé plus récent pour l'actualiser.",

  // --- Import panel --------------------------------------------------------
  'import.auto.title': 'Importer un fichier',
  'import.auto.instructions':
    "Déposez n'importe quel export, le courtier et le type de fichier sont reconnus tout seuls. XTB : xStation → Account history → Export, période « All », format Excel. Mintos : le relevé trimestriel PDF, My investments → Export (.xlsx) pour la valeur du jour, ou le relevé de compte (.xlsx, .csv) pour les intérêts et frais. Amundi ESR : le relevé annuel PDF, l'export Synthèse (.xlsb) pour la valeur du jour, ou le journal « Mes opérations » (.xlsb) pour le gain réel de chaque fonds.",
  'import.auto.multiAccount':
    "Un fichier déjà importé ne crée pas de doublons. Pour une même valeur (prêts Mintos, fonds Amundi), l'export le plus récent l'emporte toujours. Un export XTB ne couvre qu'un compte : importez chacun séparément.",
  'import.auto.dropzone': 'Glissez le fichier ici, ou choisissez-le manuellement (.xlsx, .csv, .pdf, .xlsb)',
  'import.chooseFile': 'Choisir un fichier',
  'import.importing': 'Import en cours…',
  'import.failed': "Échec de l'import : {error}",
  'import.summary':
    '{filename} — {positions} position(s) ouverte(s), {transactions} opération(s) détectée(s), dont {inserted} nouvelle(s).',
  'import.sectionsTitle': 'Feuilles détectées dans le fichier',
  'import.sectionLine': '{sheet} → {count} × {kind} ({rows} lignes source)',
  'import.previewTitle': "Aperçu — rien n'a encore été enregistré.",
  'import.confirm': "Confirmer l'import",
  'import.cancel': 'Annuler',
  'import.historyTitle': 'Historique des imports',
  'import.historyLine':
    '{date} — {filename} ({positions} position(s), {transactions} nouvelle(s) opération(s))',
  'import.undo': 'Annuler cet import',

  'section.open_positions': 'position ouverte',
  'section.closed_positions': 'position fermée',
  'section.cash_operations': 'opération de trésorerie',
  'section.unknown': 'bloc non reconnu',

  // --- Backend message codes ----------------------------------------------
  'import.unsupportedFileType':
    "Type de fichier « {extension} » non pris en charge. Exportez depuis xStation au format Excel (.xlsx) ou CSV.",
  'import.fileUnreadable': 'Fichier illisible : {error}',
  'import.mintosAccountStatementNotInvestments':
    "« {filename} » est le relevé de compte Mintos (toutes les opérations), pas l'export My investments : il ne contient pas la valeur du portefeuille. Déposez-le dans « Importer un fichier », il y sera reconnu.",
  'import.mintosFinishedNotInvestments':
    "« {filename} » liste les prêts Mintos terminés (Finished investments), pas les prêts en cours : il n'a pas été importé. Exportez « Investissements en cours » (Portefeuille → Prêts).",
  'import.detected.xtb': 'Fichier reconnu : relevé XTB (xStation).',
  'import.detected.mintos_statement': 'Fichier reconnu : relevé trimestriel Mintos (PDF).',
  'import.detected.mintos_investments': 'Fichier reconnu : export Mintos My investments (valeur du portefeuille de prêts).',
  'import.detected.mintos_account_statement': 'Fichier reconnu : relevé de compte Mintos (intérêts, frais et impôts).',
  'import.detected.amundi_statement': 'Fichier reconnu : relevé annuel Amundi ESR (PDF).',
  'import.detected.amundi_synthese': 'Fichier reconnu : export Synthèse Amundi ou journal des opérations Amundi (.xlsb), export de comptes Monabanq (.xlsx).',
  'import.detected.amundi_operations': 'Fichier reconnu : journal des opérations Amundi (.xlsb).',
  'import.detected.bank_statement': 'Fichier reconnu : export de comptes bancaires (Monabanq, Crédit Mutuel, CIC).',
  'import.detected.tax_notice': 'Fichier reconnu : avis d\'impôt sur les revenus (PDF).',
  'import.detected.mintos_tax_report': 'Fichier reconnu : rapport fiscal annuel Mintos (PDF).',
  'import.taxNoticeKept': 'Avis d\'impôt des revenus {year} gardé ({lines} lignes de montants). Le nom et l\'adresse ne sont pas gardés.',
  'import.taxNoticeReplaced': 'Avis d\'impôt des revenus {year} remplacé par celui-ci ({lines} lignes de montants).',
  'import.taxNoticeUnreadable': 'Cela ressemble à un avis d\'impôt, mais ni l\'année ni les montants n\'ont pu être lus.',
  'import.mintosTaxReportKept': 'Rapport fiscal Mintos {year} conservé : {income} de revenus de placement, {costs} de retenue et de frais. Rien sur l\'investisseur n\'est gardé.',
  'import.mintosTaxReportReplaced': 'Rapport fiscal Mintos {year} remplacé par celui-ci : {income} de revenus de placement, {costs} de retenue et de frais.',
  'import.mintosTaxReportUnreadable': 'Ce fichier ressemble à un rapport fiscal Mintos, mais aucune année n\'a pu y être lue.',
  'import.bankBrokerTransfers':
    'Virements entre la banque et les courtiers (envoyé, revenu = net, en €) : {totals}. La participation versée par Amundi sur le compte n\'est pas comptée.',
  'import.bankBalanceKept':
    'Solde déjà à jour depuis un export plus récent, laissé tel quel : {accounts}.',
  'import.bankOperationsKept':
    '{count} lignes de compte gardées pour la page Budget ({inserted} nouvelles).',
  'import.brokerFreeCash': 'Fonds libres (non investis) enregistrés : {accounts}.',
  'import.xtbFreeCashMissing':
    "Aucun montant de fonds libres dans le tableau récapitulatif de cet export XTB (indicateurs présents : {metrics}). Les fonds libres déjà enregistrés sont gardés.",
  'import.amundiOperationsNotApplied':
    "Gain non recalculé pour : {funds}. Soit le fonds n'a pas encore de position (importez la Synthèse), soit le journal ne couvre pas tout son historique (ses parts ne correspondent pas aux parts détenues) : exportez une période plus longue.",
  'import.amundiPositionsUpdatedFromOperations':
    'Mis à jour avec les opérations plus récentes du journal (parts et valeur à la dernière valeur liquidative connue) : {funds}. La date entre parenthèses est celle de la position avant la mise à jour.',
  'import.fileNotRecognised':
    'Fichier non reconnu. Formats acceptés : relevé XTB, relevé trimestriel Mintos (PDF), Mintos My investments (.xlsx), relevé de compte Mintos (.xlsx, .csv), relevé annuel Amundi (PDF), Synthèse Amundi ou journal des opérations Amundi (.xlsb).',
  'import.noTableRecognised':
    "Aucune table reconnue dans ce fichier. Vérifiez qu'il s'agit bien d'un rapport exporté depuis Account history.",
  'import.nothingImportable': "Aucune position ni opération exploitable n'a été trouvée.",
  'import.unmappedColumns':
    'Colonnes non reconnues dans « {sheet} » : {columns}. Leurs valeurs sont conservées mais non exploitées.',
  'import.positionSkipped':
    "Position « {symbol} » ignorée : volume ou prix d'ouverture illisible.",
  'import.closedPositionSkipped':
    "Position fermée « {symbol} » ignorée : volume ou prix d'ouverture illisible.",
  'import.unresolvedSymbols': {
    one: '{count} symbole sans correspondance fournisseur : {symbols}. Corrigez-le ci-dessous pour activer son analyse.',
    other:
      '{count} symboles sans correspondance fournisseur : {symbols}. Corrigez-les ci-dessous pour activer leur analyse.',
  },

  // --- Symbol mapping ------------------------------------------------------
  'unresolved.title': {
    one: 'Symbole sans correspondance ({count})',
    other: 'Symboles sans correspondance ({count})',
  },
  'unresolved.description':
    "Ces instruments n'ont pas de correspondance automatique chez les fournisseurs de données : tant qu'ils ne sont pas corrigés, ils ne seront pas analysés. Les CFD sur indices, matières premières et devises n'ont pas de fondamentaux — il est normal qu'ils restent sans correspondance.",
  'unresolved.brokerSymbol': 'Symbole XTB',
  'unresolved.providerSymbol': 'Symbole fournisseur (format Yahoo)',

  'mapping.confirmed': 'confirmée',
  'mapping.unverified': 'non vérifiée',
  'mapping.toFix': 'à corriger',
  'mapping.fix': 'corriger',
  'mapping.unverifiedTooltip':
    "Conversion automatique du suffixe de place. La racine du symbole n'a pas été vérifiée auprès d'un fournisseur.",
  'mapping.isinPlaceholder': 'ISIN (ex. FR0000120271)',
  'mapping.isinHelp':
    "L'ISIN débloque la source de cours européenne. Vous le trouverez sur la fiche du titre chez votre courtier. Il n'est jamais deviné : un ISIN erroné renverrait les cours d'une autre société.",
  'mapping.placeholder': 'ex. ERIC-B.ST',

  'symbol.manualOverride': 'Correspondance définie manuellement.',
  'symbol.suffixConverted': 'Suffixe .{suffix} converti en « {providerSuffix} ».',
  'symbol.derivative':
    "Produit dérivé ({category}) : pas de fondamentaux, l'analyse ne s'y applique pas.",
  'symbol.unknownFormat':
    "Symbole hors du format « RACINE.PAYS » attendu, ou place de cotation inconnue. Indiquez le symbole fournisseur à la main si le titre est suivi.",
  'symbol.notAnEquity':
    "Non reconnu comme une action (indice, matière première, FX ou crypto). L'analyse fondamentale ne s'y applique pas.",

  // --- Manual position -----------------------------------------------------
  'manual.title': 'Position saisie manuellement',
  'manual.subtitle': "Pour un titre absent de l'export, ou détenu chez un autre courtier.",
  'manual.newTitle': 'Nouvelle position',
  'manual.symbol': 'Symbole XTB',
  'manual.quantity': 'Quantité',
  'manual.avgPrice': 'Prix de revient',
  'manual.currency': 'Devise',
  'manual.note':
    "Une position manuelle n'a pas de valorisation fournie par le courtier : elle ne comptera pas dans les totaux tant que les cours de marché ne sont pas branchés.",

  // --- Positions table -----------------------------------------------------
  'table.instrument': 'Titre',
  'table.type': 'Type',
  'table.mapping': 'Correspondance',
  'table.quantity': 'Qté',
  'table.avgPrice': 'Prix de revient',
  'table.avgPriceTooltip': "Montant moyen payé par action pour les lots enregistrés (PRU).",
  'table.avgPriceNotApplicableTooltip':
    'Valeur déclarée par Mintos au {date} — le coût investi net (versements et réinvestissements automatiques mêlés) ne peut pas être isolé dans les relevés importés, donc aucun PRU ni gain/perte ne sont calculés pour cet agrégat.',
  'table.price': 'Cours',
  'table.value': 'Valeur ({currency})',
  'table.valueNotComputableTooltip':
    "Cette position n'est pas incluse dans les totaux tant qu'aucun cours utilisable n'est disponible.",
  'table.deleteConfirm':
    'Supprimer définitivement la position {symbol} ? Cette action ne peut pas être annulée.',
  'table.weight': 'Poids',
  'table.weightTooltip':
    "Part de cette position dans la valeur actuellement calculable du portefeuille — les positions non valorisables sont exclues du calcul. Au-delà de 15%, la position est mise en évidence comme risque de concentration.",

  // --- Badge de statut du prix ---
  'priceStatus.fresh': 'Les données de prix sont à jour.',
  'priceStatus.stale':
    "Les données de prix n'ont pas été vérifiées récemment — la valeur affichée peut ne pas refléter le marché actuel. Rafraîchissez pour actualiser.",
  'priceStatus.error': "Aucun fournisseur n'a jamais renvoyé de données pour ce symbole.",
  'priceStatus.not_priceable':
    "Cet instrument n'a par nature aucun cours de marché — voir le détail de la position pour la raison précise.",
  'priceStatus.unmapped': "Pas encore de correspondance fournisseur — corrigez-la ci-dessous pour activer le suivi des prix.",
  'priceStatus.viaProvider': 'Vérifié via {provider} le {date}.',

  // --- Répartition du portefeuille ---
  'breakdown.title': 'Répartition du portefeuille',
  'breakdown.dimension.category': "Classe d'actif",
  'breakdown.dimension.currency': 'Devise',
  'breakdown.dimension.country': 'Pays',
  'breakdown.dimension.sector': 'Secteur',
  'breakdown.enrichSectors': 'Récupérer les secteurs (FMP + Wikidata)',
  'breakdown.enrichResult': '{enriched} enrichis, {skipped} sans secteur, {failed} échoués.',
  'breakdown.empty': 'Pas assez de positions valorisées pour calculer une répartition.',
  'breakdown.unknown': 'Inconnu',
  'breakdown.other': 'Autres',

  // --- Détection de doublons par ISIN (watchlist/pépites) -------------------
  'duplicates.backfillIsins': 'Rechercher les identifiants manquants',
  'duplicates.backfillResult': '{checked} vérifiés, {updated} mis à jour.',
  'duplicates.backfillFigis': "Rechercher l'identité OpenFIGI manquante",
  'duplicates.backfillFigisResultMore': '{checked} vérifiés, {remaining} restants — clique à nouveau pour continuer.',
  'duplicates.backfillFigisResultDone': '{checked} vérifiés, aucun restant.',

  // --- Signaux position/watchlist -------------------------------------------
  // Combinaison fixe du score composite et de l'écart d'allocation/prix cible
  // — descriptif, jamais une consigne de trade (voir DEVLOG "Decision 3u.19").
  // Volontairement des faits, pas des verbes — « Renforcer »/« Réduire »
  // restent des instructions même sans dire « Acheter »/« Vendre » (voir
  // l'addendum de la DEVLOG "Decision 3u.19"). Les deux cas de convergence
  // nomment les deux conditions vraies, sans jamais dire quoi en faire.
  'signals.positionReinforceFact': 'Score élevé · sous-pondéré',
  'signals.positionReduceFact': 'Score faible · surpondéré',
  'signals.watchlistReinforceFact': 'Score élevé · prix sous la cible',
  'signals.hold': 'Rien à signaler',
  'signals.not_applicable': 'Données insuffisantes',
  'signals.band.high': 'élevé',
  'signals.band.mid': 'moyen',
  'signals.band.low': 'faible',
  'signals.band.none': 'sans score',
  'signals.positionTooltip': "Score {score}/100 ({band}) · Allocation {category} : {state}. Compare le score propre à ce titre avec l'écart global de toute sa classe d'actifs — pas une évaluation complète de cette position précise.",
  'signals.watchlistTooltip': "Score {score}/100 ({band}) · {distance} par rapport à ton prix d'entrée cible — une combinaison de deux indicateurs existants, pas une recommandation.",

  'breakdown.category.STOCK': 'Actions',
  'breakdown.category.ETF': 'ETF',
  'breakdown.category.CFD': 'CFD',
  'breakdown.category.P2P': 'Prêts P2P',
  'breakdown.category.FUND': 'Fonds épargne salariale',

  // --- À regarder aujourd'hui ---
  'attention.title': "À regarder aujourd'hui",
  'attention.allClear': 'Rien à signaler pour le moment.',
  'attention.unresolvedInstruments': {
    one: '{count} position a des données incomplètes',
    other: '{count} positions ont des données incomplètes',
  },
  'attention.priceError': {
    one: "{count} position n'a pas de prix disponible",
    other: "{count} positions n'ont pas de prix disponible",
  },
  'attention.priceStale': {
    one: "{count} position n'a pas été actualisée récemment",
    other: "{count} positions n'ont pas été actualisées récemment",
  },
  'attention.allocationUnder': 'Votre cible {category} est sous-pondérée de {gap} points',
  'attention.allocationOver': 'Votre cible {category} est surpondérée de {gap} points',

  // --- Santé des données ---
  'dataHealth.title': 'Santé des données',
  'dataHealth.subtitle':
    "Pour chaque position détenue : d'où vient sa valeur, à quelle date elle est valable, et si ses corporate actions sont confirmées.",
  'dataHealth.empty': 'Aucune position détenue pour le moment.',
  'dataHealth.figiDuplicates.title': 'Doublons possibles (identité OpenFIGI)',
  'dataHealth.figiDuplicates.hint':
    "Ces lignes partagent le même identifiant OpenFIGI (par action) — probablement la même entreprise suivie sous deux symboles différents. Un fait, jamais fusionné automatiquement : à vous de vérifier et de décider.",
  'dataHealth.figiDuplicates.source.held': 'détenue',
  'dataHealth.figiDuplicates.source.watchlist': 'watchlist',
  'dataHealth.figiDuplicates.source.screener': 'pépites',
  'dataHealth.staleSince': 'dernière cotation : {date}',
  'dataHealth.declaredSince': 'valorisation déclarée le : {date}',

  'dataHealth.summary.info': { one: '{count} donnée fiable', other: '{count} données fiables' },
  'dataHealth.summary.attention': { one: '{count} à surveiller', other: '{count} à surveiller' },
  'dataHealth.summary.actionRequired': { one: '{count} action requise', other: '{count} actions requises' },
  'dataHealth.summary.notApplicable': { one: '{count} non applicable', other: '{count} non applicables' },

  'dataHealth.column.instrument': 'Instrument',
  'dataHealth.column.valuation': 'Valorisation',
  'dataHealth.column.corporateActions': 'Corporate actions',
  'dataHealth.column.severity': 'Qualité',
  'dataHealth.column.recommendedAction': 'Action utile',

  'dataHealth.valuation.kind.market_price': 'Cours de marché',
  'dataHealth.valuation.kind.declared_value': 'Valeur déclarée',
  'dataHealth.valuation.kind.unavailable': 'Valeur non disponible',
  'dataHealth.valuation.freshness.stale': 'ancienne',
  'dataHealth.valuation.freshness.unknown': 'jamais confirmée',

  'dataHealth.corporateActions.status.verified': 'Confirmées',
  'dataHealth.corporateActions.status.no_events': 'Aucune trouvée',
  'dataHealth.corporateActions.status.candidate_single_source': 'Trouvée par une source — à confirmer',
  'dataHealth.corporateActions.status.provider_conflict': 'Les sources ne concordent pas',
  'dataHealth.corporateActions.status.suspect_ticker_reuse': 'Historique du symbole à vérifier',
  'dataHealth.corporateActions.status.incomplete_coverage': 'Couverture Alpha Vantage incomplète',
  'dataHealth.corporateActions.status.never_checked': 'Jamais vérifiées',
  'dataHealth.corporateActions.eventCounts': '{confirmed} confirmé(s), {outstanding} à confirmer',

  'dataHealth.severity.info': 'Information',
  'dataHealth.severity.attention': 'Attention',
  'dataHealth.severity.action_required': 'Action requise',
  'dataHealth.severity.not_applicable': 'Non applicable',

  'dataHealth.action.fix_symbol': 'Corriger le symbole',
  'dataHealth.action.refresh_quotes': 'Actualiser les cours',
  'dataHealth.action.import_recent_statement': 'Importer un relevé récent',
  'dataHealth.action.resume_alpha_vantage': 'Relancer la vérification Alpha Vantage',
  'dataHealth.action.verify_eodhd': 'Vérifier avec EODHD',

  // --- Checklist de démarrage ---
  'onboarding.title': 'Bien démarrer',
  'onboarding.dismiss': 'Masquer',
  'onboarding.step.import': 'Importer un relevé de transactions',
  'onboarding.why.import': 'reconstruit votre historique réel d’achats et de ventes',
  'onboarding.step.refresh': 'Actualiser les cours',
  'onboarding.why.refresh': 'met à jour la valeur actuelle de vos positions',
  'onboarding.step.unresolved': 'Vérifier les positions non reconnues',
  'onboarding.why.unresolved': 'une position sans correspondance fournisseur reste hors de toute analyse',
  'onboarding.step.fundamentals': 'Récupérer les fondamentaux',
  'onboarding.why.fundamentals': 'permet de calculer les scores Value, Growth et Quality',
  'onboarding.step.allocation': 'Définir une allocation cible',
  'onboarding.why.allocation': 'compare votre portefeuille à vos propres limites',
  'onboarding.step.watchlist': 'Ajouter quelques titres à surveiller',
  'onboarding.why.watchlist': 'suit les titres que vous envisagez, sans les posséder',

  // --- Allocation cible ---
  'allocation.title': 'Allocation cible',
  'allocation.description':
    "Répartition actuelle par classe d'actifs comparée à une plage que tu définis toi-même — purement descriptif, jamais une suggestion d'achat ou de vente d'un titre précis.",
  'allocation.empty': "Pas encore de positions valorisées à comparer à une cible.",
  'allocation.category': "Classe d'actifs",
  'allocation.current': 'Actuel',
  'allocation.target': 'Plage cible',
  'allocation.gap': 'État',
  'allocation.gapTooltip':
    "Comparaison avec vos propres objectifs de répartition — ce n'est pas une suggestion d'achat ou de vente.",
  'allocation.amount': 'Pour atteindre le minimum',
  'allocation.state.within': 'Dans la cible',
  'allocation.state.under': 'Sous-pondéré',
  'allocation.state.over': 'Surpondéré',
  'allocation.state.no_target': 'Aucune cible définie',
  'allocation.amountToInvest':
    "Environ {amount} de nouveaux versements permettraient d'atteindre le minimum de cette plage — une estimation statique qui suppose des cours et un reste de portefeuille inchangés, sans rien vendre.",
  'allocation.invalidRange': 'Entre une plage valide : 0–100, minimum pas supérieur au maximum.',
  'allocation.setTarget': 'Définir une cible',

  // --- Politique personnelle ---
  'policy.title': 'Politique personnelle',
  'policy.subtitle':
    "Vos propres règles de décision — objectif, horizon, liquidité, tolérance au risque et limites de concentration. L'outil compare le portefeuille à ces règles et signale les écarts ; il ne recommande jamais un achat ou une vente.",
  'policy.edit': 'Modifier ma politique',
  'policy.empty': "Aucune politique personnelle définie pour le moment. Cliquez sur « Modifier ma politique » pour la définir.",

  'policy.objective': 'Objectif',
  'policy.objective.growth': 'Croissance',
  'policy.objective.income': 'Revenu',
  'policy.objective.preservation': 'Préservation du capital',
  'policy.objectiveNote': 'Précision libre',

  'policy.horizon': 'Horizon',
  'policy.horizon.short': 'Court terme',
  'policy.horizon.medium': 'Moyen terme',
  'policy.horizon.long': 'Long terme',
  'policy.horizonTargetDate': 'Date cible',

  'policy.liquidity': 'Liquidité',
  'policy.liquidityAmount': 'Montant prévu',
  'policy.liquidityDate': 'Échéance prévue',
  'policy.liquidityNote': 'Précision libre',

  'policy.riskTolerance': 'Tolérance et capacité de perte',
  'policy.riskToleranceNote': 'Tolérance (texte libre)',
  'policy.lossCapacityPct': 'Perte maximale acceptable (%)',
  'policy.lossCapacityValue': 'perte maximale acceptable : {pct}%',

  'policy.limits.title': 'Limites personnelles',
  'policy.limits.subtitle':
    "Vos propres seuils de concentration — par ligne, secteur, pays, devise ou type d'actif. Un dépassement est un constat, jamais une instruction d'achat ou de vente.",
  'policy.limits.dimension': 'Dimension',
  'policy.limits.target': 'Cible',
  'policy.limits.range': 'Plage',
  'policy.limits.min': 'Min %',
  'policy.limits.max': 'Max %',
  'policy.limits.targetPlaceholder.sector': 'Technology',
  'policy.limits.targetPlaceholder.country': 'France',
  'policy.limits.targetPlaceholder.currency': 'USD',
  'policy.limits.targetPlaceholder.category': 'STOCK',

  'policy.dimension.line': 'Par ligne',
  'policy.dimension.sector': 'Secteur',
  'policy.dimension.country': 'Pays',
  'policy.dimension.currency': 'Devise',
  'policy.dimension.category': "Type d'actif",
  'policy.dimension.declared_valuation': 'Valorisations déclarées',

  'policy.gaps.allWithin': 'Toutes vos limites personnelles sont respectées actuellement.',
  'policy.gaps.disclaimer': "Ces constats ne constituent pas une suggestion d'achat ou de vente.",
  'policy.gaps.yourLimit': 'votre limite : {range}',

  // --- Historique de valeur ---
  'history.title': 'Évolution de la valeur',
  'history.value': 'Valeur',
  'history.invested': 'Investi',
  'history.benchmark': 'Indice de référence',
  'history.caveat':
    "Reconstruction réelle à partir de vos achats/ventes effectifs, pas une simulation de vos positions actuelles rejouées dans le passé. Les CFD ne peuvent pas être inclus (leur quantité est un nombre de contrats, pas d'actions).",
  'history.benchmarkCaveat':
    "La ligne en pointillés n'est pas un simple ratio de cours : elle simule ce que la même somme, investie dans l'indice de référence aux mêmes dates (y compris les ventes), vaudrait aujourd'hui.",
  'history.capped':
    "L'historique commence le {date} — limite de profondeur des cours en cache, pas la date de votre premier achat.",
  'history.empty': "Pas encore assez de données (lots ou cours en cache) pour reconstruire un historique.",
  'history.tooFew': "Un seul jour d'historique pour l'instant. Le graphique s'affichera dès qu'il y en aura au moins deux.",
  'history.chartLabel': 'Graphique de la valeur du portefeuille du {from} au {to}. Utilisez les flèches gauche et droite pour lire chaque jour.',

  'table.unrealized': 'Latent ({currency})',
  'table.performance': 'Perf.',
  'table.score': 'Score',
  'table.scoreTooltip':
    'Score composite combinant Value (30%), Growth (25%), Quality (25%) et Technique (20%) par défaut — repondéré pour chaque position quand un pilier n’a pas de données. Cliquez sur le badge pour le détail réel de cette position.',
  'table.signal': 'Signal',
  'table.since': 'Depuis',
  'table.account': 'Compte',
  'table.insights': 'Analyses',
  'table.empty': 'Aucune position. Importez un relevé XTB ou ajoutez une ligne manuellement.',
  'table.lots': {
    one: '{count} lot',
    other: '{count} lots',
  },
  'table.short': 'vente à découvert',
  'table.manual': 'manuelle',

  'filters.account': 'Compte',
  'filters.all': 'Tous',
  'filters.type': 'Type',
  'filters.dateFrom': 'Du',
  'filters.dateTo': 'Au',
  'filters.search': 'Recherche',
  'filters.priceMin': 'Prix min.',
  'filters.priceMax': 'Prix max.',
  'filters.capMin': 'Capitalisation min.',
  'filters.capMax': 'Capitalisation max.',
  'filters.debtMax': 'Dette/capitaux propres max.',
  'filters.historyMin': 'Historique min. (années)',
  'filters.dividendMin': 'Rendement dividende min. (%)',
  'filters.scoreMin': 'Score composite min.',
  'table.columns': 'Colonnes',

  // --- Transactions ----------------------------------------------------------
  'transactions.title': 'Transactions',
  'transactions.subtitle':
    "Dividendes, frais, achats/ventes et mouvements de trésorerie tels qu'importés — le résumé ci-dessous reflète les filtres actifs, pas le cumul depuis toujours.",
  'transactions.viewDividends': 'Voir les dividendes par compte et par année →',
  'transactions.date': 'Date',
  'transactions.type': 'Type',
  'transactions.instrument': 'Titre',
  'transactions.account': 'Compte',
  'transactions.amount': 'Montant',
  'transactions.comment': 'Commentaire',
  'transactions.empty': 'Aucune transaction pour ces filtres.',
  'transactions.summary.netDividends': 'Dividendes nets',
  'transactions.summary.grossAndTax': 'Bruts {gross} · retenue à la source {tax}',
  'transactions.summary.fees': 'Frais totaux',
  'transactions.summary.realizedPl': 'P&L réalisé',
  'transactions.summary.effectSplit': 'Effet titre {instrument} · Devise & frais {currency}',
  'transactions.summary.effectCoverage':
    '({resolved} sur {total} trades clôturés — les autres, surtout des CFD, n’ont pas de taux de conversion à répartir)',
  'transactions.instrumentEffect': 'Effet titre',
  'transactions.instrumentEffectTooltip':
    "Le mouvement du cours du titre lui-même, au taux de change du jour d'ouverture — un des deux volets du P&L réalisé. Affiché uniquement pour les trades clôturés.",
  'transactions.currencyEffect': 'Devise & frais',
  'transactions.currencyEffectTooltip':
    "Le reste du P&L une fois mis de côté le mouvement du cours du titre lui-même (au taux de change du jour d'ouverture) — surtout le mouvement du taux de change depuis, plus commission/swap. Affiché uniquement pour les trades clôturés dont l'export du courtier contenait les deux taux de conversion.",
  'transactions.group.all': 'Tout',
  'transactions.group.dividends': 'Dividendes',
  'transactions.group.trades': 'Achats/ventes',
  'transactions.group.fees': 'Frais',
  'transactions.group.cash': 'Trésorerie',
  'transactions.type.BUY': 'Achat',
  'transactions.type.SELL': 'Vente',
  'transactions.type.CLOSED_TRADE': 'Position clôturée',
  'transactions.type.DIVIDEND': 'Dividende',
  'transactions.type.TAX': 'Retenue à la source',
  'transactions.type.FEE': 'Frais',
  'transactions.type.DEPOSIT': 'Dépôt',
  'transactions.type.WITHDRAWAL': 'Retrait',
  'transactions.type.INTEREST': 'Intérêts',
  'transactions.type.OTHER': 'Autre',
  'transactions.type.BROKER_TRANSFER': 'Virement banque ↔ courtier',
  // Mouvements agrégés Mintos Core (P2P) — volontairement distincts des
  // libellés DEPOSIT/WITHDRAWAL/INTEREST ci-dessus, car ce sont des
  // mouvements internes de réinvestissement automatique, pas de l'argent
  // que l'investisseur a réellement déposé ou retiré. Voir DEVLOG
  // "Decision 3u.39"/"Decision 3u.77".
  'transactions.type.P2P_INVESTMENT': 'Prêt P2P (réinvestissement)',
  'transactions.type.P2P_PRINCIPAL_REPAYMENT': 'Remboursement de capital (P2P)',
  'transactions.type.P2P_INTEREST': 'Intérêts P2P',
  'transactions.type.P2P_FEE': 'Frais P2P',
  'transactions.type.P2P_SNAPSHOT': 'Valorisation P2P (relevé)',
  'transactions.actions': 'Actions',
  'transactions.manual.title': 'Transaction saisie à la main',
  'transactions.manual.subtitle':
    "Un dividende, des frais ou un mouvement de trésorerie absent d'un import — jamais un achat/vente (voir la note ci-dessous).",
  'transactions.manual.newTitle': 'Nouvelle transaction',
  'transactions.manual.note':
    "Les achats, ventes et positions clôturées ne sont pas proposés ici — ajoutez ou corrigez une position depuis la page Portefeuille.",
  'transactions.invalidAmount': 'Entrez un montant valide.',

  // --- Prices ---------------------------------------------------------------
  'prices.title': 'Actualisation des prix',
  'prices.subtitle':
    "Les fournisseurs gratuits limitent fortement les requêtes : chaque clic traite la liste dans un budget de temps et indique ce qu'il reste. Un seul bouton met à jour l'historique (graphiques de tendance) puis les cotations en direct — les totaux du portefeuille ci-dessus s'actualisent avec. Seul le coût d'acquisition (Investi) reste celui déclaré par votre courtier.",
  'prices.phaseHistory': 'Étape 1/2 — Historique des cours',
  'prices.phaseLive': 'Étape 2/2 — Cours en direct',
  'prices.refresh': 'Actualiser',
  'prices.refreshing': 'Actualisation…',
  'prices.progress': '{done} / {total} instruments traités',
  'prices.retryFailed': {
    one: "Réessayer l'instrument en échec ({count})",
    other: 'Réessayer les instruments en échec ({count})',
  },
  'prices.summary': '{updated} mis à jour, {skipped} déjà à jour, {failed} non récupérés.',
  'prices.remaining': {
    one: '{count} instrument restant — cliquez à nouveau pour continuer.',
    other: '{count} instruments restants — cliquez à nouveau pour continuer.',
  },
  'prices.updated': '{symbol} : {bars} nouvelle(s) barre(s) via {provider}.',
  'prices.alreadyFresh': '{symbol} : déjà à jour.',
  'prices.notMapped': '{symbol} : pas de correspondance fournisseur, rien à récupérer.',
  'prices.symbolNotFound': '{symbol} : inconnu de {provider}. Vérifiez le symbole fournisseur.',
  'prices.rateLimited': '{symbol} : {provider} limite les requêtes. Réessayez dans quelques minutes.',
  'prices.planLimited':
    "{symbol} : couvert par {provider} uniquement sur une offre payante. Le symbole est correct — rien à corriger ici.",
  'prices.alreadyRunning':
    "Un rafraîchissement est déjà en cours. Deux en parallèle consomment le double de quota sans rien apporter — attendez la fin du premier.",
  'prices.stillUnavailable':
    "{symbol} : toujours aucun cours. Déjà demandé aujourd'hui — aucun fournisseur configuré ne couvre ce marché dans son offre gratuite.",
  'prices.needsIsin':
    "{symbol} : aucune source n'a même pu essayer — aucune ne dispose d'un identifiant pour ce titre. Saisissez son ISIN sur la ligne (il figure sur la fiche du titre chez votre courtier) et il sera tenté au prochain rafraîchissement.",
  'prices.notPriceable':
    "{symbol} : aucun cours de marché n'existe pour cet instrument. Un droit non transférable issu d'une opération sur titres ne peut être ni acheté ni vendu — aucune source au monde ne le cote.",
  'prices.noProvider': "{symbol} : aucun fournisseur de données n'est disponible.",
  'prices.failed': '{symbol} : échec de la récupération via {provider}.',
  'prices.budgetReached': 'Budget de temps atteint, {remaining} instrument(s) restant(s).',
  'prices.noFallbackConfigured':
    "Yahoo limite les requêtes et aucun fournisseur de repli n'est configuré. Ajoutez une clé gratuite TWELVEDATA_API_KEY dans .env (inscription par e-mail, sans carte) pour que le rafraîchissement continue de fonctionner.",

  'fundamentals.updated': '{symbol} : {concepts} donnée(s) récupérée(s) depuis {provider}.',
  'fundamentals.alreadyFresh': '{symbol} : déjà à jour.',
  'fundamentals.notApplicable': "{symbol} : pas une entreprise — aucune donnée fondamentale n'existe.",
  'fundamentals.noProvider': "{symbol} : SEC EDGAR n'est pas configuré (SEC_USER_AGENT manquant).",
  'fundamentals.symbolNotFound': "{symbol} : introuvable dans l'index des émetteurs SEC.",
  'fundamentals.rateLimited': '{symbol} : SEC EDGAR limite les requêtes. Réessayez sous peu.',
  'fundamentals.failed': '{symbol} : échec de la récupération ({error}).',

  'table.trend': 'Tendance (90j)',
  'mapping.verified': 'vérifiée',
  'mapping.verifiedTooltip': 'Un fournisseur a renvoyé des données pour ce symbole le {date} ({provider}).',

  // --- Settings page -------------------------------------------------------
  'settings.title': 'Paramètres',
  'settings.subtitle': 'Gérez vos clés API et sources de données.',
  'settings.groupPortfolioData.title': 'Données du portefeuille',
  'settings.groupPortfolioData.subtitle':
    'Importez, complétez et actualisez les données utilisées dans votre suivi.',
  'settings.groupIntegrity.title': 'Intégrité et corrections',
  'settings.groupIntegrity.subtitle':
    "Corrigez les symboles ou enregistrez les opérations sur capital qui influencent l'historique.",
  'settings.groupMaintenance.title': 'Mise à jour des données',
  'settings.groupMaintenance.subtitle':
    "Les rattrapages qui complètent les identifiants, secteurs et historiques manquants. Chacun peut être relancé sans risque : il ne complète que ce qui manque.",
  'maintenance.run': 'Lancer',
  'maintenance.link': 'Mettre à jour dans Paramètres → Mise à jour des données',
  'maintenance.discoveryHint': "Plusieurs années d'historique de cours rendent le backtest ci-dessous parlant.",
  'maintenance.identity.title': 'Identité des titres',
  'maintenance.analysis.title': "Données d'analyse",
  'maintenance.isins.description': "Recherche l'ISIN des titres détenus, suivis et des pépites qui n'en ont pas encore. Sert à repérer les doublons entre courtiers.",
  'maintenance.figis.description': "Demande à OpenFIGI l'identité des titres qui n'en ont pas encore. Fonctionne par lots : relance tant qu'il en reste.",
  'maintenance.sectors.description': 'Complète le secteur des actions détenues (FMP, puis Wikidata) pour la répartition par secteur.',
  'maintenance.factors.description': "Télécharge les séries de facteurs de Kenneth French utilisées par le tableau d'exposition aux facteurs.",
  'maintenance.dividends.description': "Complète l'historique de dividendes de l'univers Découverte. Fonctionne par lots : relance tant qu'il en reste.",
  'settings.groupBackup.title': 'Sauvegarde',
  'settings.groupDataSources.title': 'Sources de données',
  'settings.groupDataSources.subtitle':
    'Configurez les fournisseurs utilisés pour les prix, les fondamentaux et les taux de change.',
  'settings.description':
    'Ces clés API sont stockées localement dans votre fichier .env et ne sont jamais envoyées ailleurs. Ajoutez des clés pour activer des fournisseurs de prix supplémentaires et maximiser la redondance si une source rate-limite.',
  'settings.providerStatus': 'État des fournisseurs de données',
  'settings.apiKey': 'Clé API',
  'settings.secEdgarName': 'SEC EDGAR',
  'settings.contactInfo': 'Contact',
  'settings.contactInfoSet': 'Déjà configuré',
  'settings.noContactInfo': 'Votre nom et votre email',
  'settings.contactInfoFormat':
    'Format : votre nom, un espace, puis un email — ex. « Jean Dupont jean@exemple.com ». Envoyé à la SEC à chaque requête (leur exigence, pas celle de cette appli) ; une adresse jetable convient très bien.',
  'settings.test': 'Tester',
  'settings.testing': 'Test en cours…',
  'settings.getFreeKey': 'Obtenir une clé gratuite',
  'settings.learnMore': 'En savoir plus',
  'settings.keylessNote': 'Également actifs sans configuration : {names}.',
  'settings.noKey': 'Non configurée',
  'settings.enabled': 'Activée',
  'settings.disabled': 'Désactivée',
  'settings.saved': 'Paramètres enregistrés avec succès. Le backend a rechargé votre configuration.',
  'settings.error': 'Erreur lors de l\'enregistrement des paramètres : {error}',
  'settings.supportsFree': 'Plan gratuit : {limit}',
  'settings.coolingDown': 'Limite atteinte',
  'settings.coolingDownTooltip':
    "Cette source a atteint sa limite de requêtes récemment et est mise en pause temporairement — elle se rétablit d'elle-même après un court délai.",
  'settings.coverage': '{served}/{total} de vos positions',
  'settings.quotaUsed': '{used}/{limit} utilisées {period}',
  'settings.periodDay': "aujourd'hui",
  'settings.periodMonth': 'ce mois-ci',
  'settings.periodMinute': 'cette minute',

  // Descriptions for each provider
  'provider.description.yahoo': 'Yahoo Finance — mondial, pas de clé requise',
  'provider.description.polygon': 'Polygon.io — US + crypto, 5 req/min',
  'provider.description.alpha_vantage': 'Alpha Vantage — mondial, 5 req/min',
  'provider.description.boursorama': 'Boursorama — Euronext Paris, pas de clé requise',
  'provider.description.frankfurt': 'Boerse Frankfurt — ISIN européen, pas de clé requise',
  'provider.description.twelvedata': 'Twelve Data — US fallback, 800 req/jour',
  'provider.description.fmp': 'Financial Modeling Prep — Euronext, 250 req/jour',
  'provider.description.tiingo': 'Tiingo — mondial, 500 req/jour',
  'provider.description.barchart': 'Barchart — mondial, 400 req/jour',
  'provider.description.intrinio': 'Intrinio — US + Canada, 500 req/jour',
  'provider.description.eodhd': 'EODHD — 150+ bourses mondiales, 20 req/jour',
  'provider.description.eoddata': 'Eoddata — actions/crypto/forex, pas de clé requise',
  'provider.description.finviz': 'Finviz — actions US via web scraping (fragile)',
  'provider.description.marketstack': 'Marketstack — mondial, 100 req/mois (dernier recours)',
  'provider.description.sec_user_agent': 'SEC EDGAR — fondamentaux des sociétés US pour les scores Valeur/Croissance/Qualité ; gratuit, sans inscription, juste un identifiant de contact',

  // --- Watchlist ------------------------------------------------------------
  'watchlist.title': 'Watchlist',
  'watchlist.description': "Titres suivis mais non détenus, et analyse du moment d'entrée.",
  'watchlist.openItems': 'Titres suivis',
  'watchlist.targetPrice': "Prix d'entrée cible",
  'watchlist.distanceToTarget': "Écart à l'entrée",
  'watchlist.distanceToTargetTooltip':
    "Écart entre le cours actuel et votre propre prix d'entrée cible — pas une performance : un écart négatif veut dire que le cours est sous votre cible.",
  'watchlist.note': 'Note',
  'watchlist.addedOn': 'Ajouté le',
  'watchlist.invalidTarget': 'Entre un prix cible valide, ou laisse le champ vide.',
  'watchlist.empty': "Rien sur votre watchlist pour l'instant — ajoutez un symbole ci-dessus pour commencer.",
  'watchlist.form.title': 'Ajouter à la watchlist',
  'watchlist.form.subtitle': "Suivre un symbole que vous ne détenez pas encore, avec un prix d'entrée cible optionnel.",
  'watchlist.form.newTitle': 'Nouveau titre suivi',
  'watchlist.form.symbol': 'Symbole',
  'watchlist.form.companyName': 'Nom de la société (optionnel)',
  'watchlist.form.companyNamePlaceholder': 'ex. LVMH',
  'watchlist.form.targetPrice': "Prix d'entrée cible (optionnel)",
  'watchlist.form.targetPriceTooltip': "Votre propre référence, jamais suggérée par l'application.",
  'watchlist.form.note': 'Note (optionnelle)',

  // --- Filtre de pépites (phase 5) ------------------------------------------
  'gems.title': 'Pépites',
  'gems.description':
    "Une liste de candidats choisis à la main, classés par score, pour repérer des titres prometteurs que tu ne détiens ou ne surveilles pas déjà.",
  'gems.priceFilterTitle': 'Filtre de prix',
  'gems.priceFilterHint':
    'Appliqué à toutes les listes de la page — Candidats, univers S&P 500 et scans Finviz.',
  'gems.candidates': 'Candidats',
  'gems.empty': 'Aucun candidat pour le moment — ajoute un symbole ci-dessus pour commencer à le filtrer.',
  'gems.form.title': 'Ajouter un candidat',
  'gems.form.subtitle': 'Filtrer un symbole que tu ne détiens ni ne surveilles déjà.',
  'gems.form.newTitle': 'Nouveau candidat',
  'gems.form.symbol': 'Symbole',
  'gems.form.companyName': 'Nom de la société (optionnel)',
  'gems.form.companyNamePlaceholder': 'ex. LVMH',

  // --- Découverte (recherche automatisée de candidats, phase 7) ------------
  'discovery.title': 'Découverte',
  'discovery.description':
    "Recherche automatisée de candidats. Chaque candidat reçoit un verdict Acheter/Conserver/Vendre, calculé automatiquement à partir de son score composite existant — ce n'est pas une recommandation d'investissement réelle.",
  'discovery.empty': 'Rien à afficher pour le moment.',
  'discovery.recommendationColumn': 'Verdict',
  'discovery.recommendationTooltip':
    "Calculé automatiquement à partir du score composite existant — ce n'est pas une recommandation d'investissement réelle.",
  'discovery.recommendation.buy': 'Acheter',
  'discovery.recommendation.hold': 'Conserver',
  'discovery.recommendation.sell': 'Vendre',
  'discovery.recommendation.none': 'Pas de données',
  'discovery.verdictFilterLabel': 'Filtre par verdict',
  'discovery.verdictFilterHint':
    'Appliqué au classement S&P 500 et aux scans Finviz ci-dessous — les candidats choisis à la main plus haut n’ont pas de verdict à filtrer.',
  'discovery.dataQualityFilterLabel': 'Qualité des données',
  'discovery.dataQualityFilterOption': 'N’afficher que les candidats aux données fiables',
  'discovery.dataQualityFilterHint':
    'Nécessite un score calculé, un cours récent et correctement mappé, et aucune vérification de corporate action en attente.',
  'discovery.marketSectorFilterLabel': 'Pays et secteur',
  'discovery.marketSectorFilterHint':
    'Appliqué au classement S&P 500 et aux scans Finviz ci-dessous — les candidats choisis à la main plus haut n’ont pas encore de filtre pays/secteur. Les options reflètent ce qui est actuellement chargé.',
  'discovery.marketCapFilterLabel': 'Capitalisation',
  'discovery.marketCapFilterHint':
    'Appliqué au classement S&P 500 et aux scans Finviz ci-dessous — les candidats choisis à la main plus haut n’ont pas de capitalisation calculée. Approximation (actions diluées moyennes pondérées × cours), suffisante pour filtrer, pas pour un usage comptable.',
  'discovery.debtRatioFilterLabel': 'Endettement',
  'discovery.debtRatioFilterHint':
    'Ratio dette/capitaux propres, déjà calculé pour le pilier Value — n’exclut que la dette à long terme. Appliqué au classement S&P 500 et aux scans Finviz ci-dessous, pas aux candidats choisis à la main plus haut.',
  'discovery.historyFilterLabel': 'Historique de prix minimal',
  'discovery.historyFilterHint':
    'Nombre approximatif d’années de cours en cache pour cet instrument — une exigence de suffisance des données, pas un critère de qualité de l’entreprise. Appliqué au classement S&P 500 et aux scans Finviz ci-dessous.',
  'discovery.dividendFilterLabel': 'Rendement du dividende',
  'discovery.dividendFilterHint':
    'Estimation à partir des dividendes déclarés par action, divisés par le cours — une estimation au niveau de l’entreprise, différente du rendement réel calculé pour vos positions détenues. Appliqué au classement S&P 500 et aux scans Finviz ci-dessous. Nécessite d’avoir cliqué sur « Compléter les données de dividendes » au moins une fois pour les candidats déjà évalués.',
  'discovery.scoreFilterLabel': 'Score composite minimum',
  'discovery.scoreFilterHint':
    'Masque les candidats dont le score composite (0-100) est sous ce seuil — un candidat sans score calculé du tout (données insuffisantes) est également masqué, pas affiché comme s’il passait le seuil. Appliqué au classement S&P 500 et aux scans Finviz ci-dessous.',
  'discovery.rankByValue': 'Classer par Value',
  'discovery.rankByGrowth': 'Classer par Growth',
  'discovery.valueScore': 'Value',
  'discovery.valueScoreTooltip': 'Un des piliers du score composite — pas une note autonome.',
  'discovery.growthScore': 'Growth',
  'discovery.growthScoreTooltip': 'Un des piliers du score composite — pas une note autonome.',
  'discovery.marketCap': 'Capitalisation',
  'discovery.debtRatio': 'Dette/CP',
  'discovery.dividendYield': 'Rendement dividende',
  'discovery.backfillDividends': 'Compléter les données de dividendes',
  'discovery.importResult': '{imported} importés, {alreadyPresent} déjà présents.',
  'discovery.refreshResultMore': '{evaluated} évalués, {remaining} restants — clique à nouveau pour continuer.',
  'discovery.refreshResultDone': '{evaluated} évalués, aucun restant.',
  'discovery.sp500.title': 'Univers S&P 500',
  'discovery.sp500.description':
    "Une liste statique des sociétés du S&P 500, notées avec les mêmes piliers Value/Growth utilisés partout ailleurs dans l'app.",
  'discovery.sp500.import': "Importer l'univers S&P 500",
  'discovery.sp500.refresh': 'Analyser le prochain lot',
  'discovery.finviz.title': 'Scans prédéfinis Finviz',
  'discovery.finviz.description':
    'Un signal différent, plus étroit — achats d\'initiés et conditions techniques de survente — jamais mélangé aux scores Value/Growth ci-dessus.',
  'discovery.finviz.insiderBuys': "Achats d'initiés",
  'discovery.finviz.oversold': 'Survendu',
  'discovery.finviz.slowNotice':
    'Chaque scan résout le cours et les fondamentaux de chaque résultat un par un — peut prendre quelques minutes pour ~10 candidats.',
  'discovery.finviz.failedCount': "{count} candidat(s) n'ont pas pu être résolus et ont été ignorés.",
  'discovery.finviz.scanningNotice':
    'Scan en cours — les fournisseurs gratuits peuvent nécessiter plusieurs minutes. Ne ferme pas cette page.',

  'prediction.title': 'Historique de prix',
  'prediction.description':
    "Un vrai modèle prédictif a besoin d'un vrai backtest, qui a besoin d'un historique de prix plus profond que ce que l'app garde normalement. Cette étape récupère plusieurs années de bougies journalières pour les instruments déjà cotés — prix uniquement, car les fondamentaux ne sont pas encore stockés avec une date de dépôt, et utiliser le score d'aujourd'hui pour « prédire » un rendement passé serait un biais de anticipation. Voir « Backtest » sur la page Pépites pour ce que le modèle fait de ces données.",
  'prediction.backfill': "Récupérer l'historique de prix",
  'prediction.running': 'Récupération…',
  'prediction.alreadyRunning': 'Une récupération est déjà en cours.',
  'prediction.backfillResult': '{updated} mis à jour, {failed} échecs, {barsAdded} nouvelles bougies stockées.',
  'backtest.title': 'Backtest',
  'backtest.description':
    "Un modèle technique simple, basé uniquement sur le prix (momentum, moyennes mobiles, volatilité réalisée), réentraîné à chaque exécution et évalué strictement sur des données postérieures à sa période d'entraînement — jamais une prédiction par titre, seulement la performance historique du modèle lui-même.",
  'backtest.run': 'Lancer le backtest',
  'backtest.running': 'En cours…',
  'backtest.disclaimer':
    "Ceci est une seule évaluation historique, pas la preuve d'un avantage réel en trading. Le modèle ne voit que le prix — aucun fondamental, aucune actualité, aucun jugement — et les résultats passés ne garantissent rien sur l'avenir.",
  'backtest.instrumentsUsed': 'Instruments utilisés',
  'backtest.trainPeriod': "Période d'entraînement (échantillons)",
  'backtest.testPeriod': 'Période de test (échantillons)',
  'backtest.singleClassWarning':
    "La période d'entraînement n'a évolué que dans une seule direction (ex. une tendance haussière ininterrompue) — aucun modèle utile n'a pu être ajusté, donc aucune précision n'est indiquée.",
  'backtest.testAccuracy': 'Précision sur la période de test',
  'backtest.avgReturnUp': 'Rendement réalisé moyen — hausse prédite',
  'backtest.avgReturnDown': 'Rendement réalisé moyen — baisse prédite',
  'backtest.lowSampleWarning': 'La période de test a trop peu d’échantillons pour faire confiance à cette précision.',

  'scoreTrack.title': 'Historique du score',
  'scoreTrack.description':
    'Un score composite élevé mène-t-il vraiment à de meilleurs rendements ? Pour chaque mois passé, le score est recalculé avec uniquement ce qui était connu à ce moment-là (les fondamentaux ne comptent qu’une fois publiés, les prix seulement jusqu’à ce jour), les instruments sont répartis en quatre groupes selon leur score, puis on compare les rendements qui ont suivi.',
  'scoreTrack.run': 'Vérifier l’historique',
  'scoreTrack.running': 'Calcul en cours…',
  'scoreTrack.empty':
    'Pas encore assez d’historique pour tester le score : il faut environ deux ans de cours quotidiens avant la période testée, pour au moins 8 instruments à la fois. Compléter l’historique des prix et actualiser les fondamentaux peut aider.',
  'scoreTrack.disclaimer':
    'Ce test porte sur les instruments déjà présents dans l’application (détenus, en watchlist, en pépites), choisis en partie avec le recul : le résultat est donc plus flatteur qu’il ne le serait sur un univers neutre. Avec un horizon de plusieurs mois, les mois se chevauchent et ne sont pas des tests indépendants. Les résultats passés ne garantissent rien pour l’avenir.',
  'scoreTrack.universe': 'Titres testés',
  'scoreTrack.universeMine': 'Mes titres (détenus, watchlist, pépites)',
  'scoreTrack.universeWide': 'Mes titres + tous les titres avec fondamentaux',
  'scoreTrack.disclaimerWide':
    'Ce test inclut tous les titres dont les fondamentaux sont stockés (par ex. la liste actuelle du S&P 500) : il est moins choisi à la main que vos propres titres, mais les sociétés sorties de la liste ou en faillite manquent, ce qui flatte encore le résultat. Avec un horizon de plusieurs mois, les mois se chevauchent et ne sont pas des tests indépendants. Les résultats passés ne garantissent rien pour l’avenir.',
  'scoreTrack.window': 'Mois testés',
  'scoreTrack.horizon': 'Rendement mesuré sur',
  'scoreTrack.months': { one: '{count} mois', other: '{count} mois' },
  'scoreTrack.instruments': 'Instruments notés',
  'scoreTrack.spread': 'Quart supérieur moins quart inférieur (rendement moyen)',
  'scoreTrack.hitRate': 'Mois où le quart supérieur a battu le quart inférieur',
  'scoreTrack.thinWarning': 'Trop peu d’instruments ou de mois pour tirer une conclusion de ce résultat.',
  'scoreTrack.quartile': 'Groupe de score',
  'scoreTrack.count': 'Observations',
  'scoreTrack.meanReturn': 'Rendement moyen',
  'scoreTrack.medianReturn': 'Rendement médian',
  'scoreTrack.q4': 'Quart supérieur',
  'scoreTrack.q3': 'Milieu haut',
  'scoreTrack.q2': 'Milieu bas',
  'scoreTrack.q1': 'Quart inférieur',
  'scoreTrack.month': 'Mois',
  'scoreTrack.perPeriod': 'Quart supérieur moins quart inférieur, mois par mois',

  'factors.title': 'Exposition factorielle (modèle à 4 facteurs de Carhart)',
  'factors.description':
    "Explicatif, pas prédictif : ce qui a historiquement piloté le rendement journalier de chaque position — Marché, Taille, Valeur et Momentum — à partir des données factorielles publiques de Kenneth French. Positions détenues uniquement, appariées par région (un titre américain contre les facteurs US, un titre européen contre ceux d'Europe).",
  'factors.import': 'Importer les données de facteurs',
  'factors.importResult': '{imported} importées, {alreadyPresent} déjà présentes.',
  'factors.empty': "Aucune position détenue n'a encore pu être appariée à une région.",
  'factors.region': 'Région',
  'factors.alpha': 'Alpha',
  'factors.alphaTooltip': "Rendement journalier excédentaire non expliqué par les quatre facteurs — l'ordonnée à l'origine de la régression.",
  'factors.betaMkt': 'Marché',
  'factors.betaMktTooltip': "Sensibilité au rendement excédentaire du marché global (Mkt-RF).",
  'factors.betaSmb': 'Taille',
  'factors.betaSmbTooltip': 'Sensibilité au rendement des petites vs grandes capitalisations (SMB).',
  'factors.betaHml': 'Valeur',
  'factors.betaHmlTooltip': "Sensibilité au rendement des titres à fort vs faible ratio book-to-market (HML).",
  'factors.betaMom': 'Momentum',
  'factors.betaMomTooltip': "Sensibilité au rendement des titres récemment gagnants vs perdants (Mom/WML).",
  'factors.rSquared': 'R²',
  'factors.rSquaredTooltip': 'Part de la variance du rendement journalier expliquée par les quatre facteurs ensemble.',
  'factors.observations': 'Jours',
  'factors.notApplicable.no_region_match':
    "Aucune série factorielle journalière publiée ne couvre le pays de cet instrument.",
  'factors.notApplicable.insufficient_history':
    "Pas encore assez d'historique de prix et de facteurs qui se recoupent.",

  // --- Moteur de scoring (phase 3) -----------------------------------------
  'scores.refreshTitle': 'Fondamentaux',
  'scores.refreshSubtitle':
    'Récupère les données financières via SEC EDGAR (États-Unis) et ESEF (Europe) pour alimenter les scores Value/Growth/Quality.',
  'scores.refresh': 'Récupérer les fondamentaux',
  'scores.refreshing': 'Récupération…',
  'scores.refreshSummary':
    '{updated} mis à jour, {skipped} déjà à jour, {notApplicable} non applicables, {failed} non récupérés.',
  'fundamentals.alreadyRunning':
    "Une récupération des fondamentaux est déjà en cours. Deux en parallèle consomment le double de requêtes sans rien apporter — attendez la fin de la première.",
  'scores.compositeTooltip': 'Score composite : {score}/100',
  'scores.notAdvice': "Résume les indicateurs disponibles. Ce n'est pas une recommandation d'investissement.",
  'scores.clickForDetail': 'Cliquez pour voir les critères, les données utilisées et les éléments écartés.',
  'scores.summarySentence': 'Score {score}/100 : {band}.',
  'scores.summary.high': 'indicateurs globalement favorables selon les données disponibles',
  'scores.summary.mid': 'indicateurs mitigés selon les données disponibles',
  'scores.summary.low': 'indicateurs globalement défavorables selon les données disponibles',
  'scores.strengths': 'Points forts',
  'scores.watchPoints': 'Points à contrôler',
  'scores.noneIdentified': 'Aucun pour l’instant',
  'scores.pillarScore': '{score}/100 ({weight}% du composite)',
  'scores.pillarScoreTooltip': '{pillar} : {score}/100 ({weight}%)',
  'scores.pillarDropped': 'Aucune donnée',
  'scores.binaryPass': 'Réussi',
  'scores.binaryFail': 'Échoué',
  'scores.pillar.value': 'Value',
  'scores.pillar.growth': 'Growth',
  'scores.pillar.quality': 'Quality',
  'scores.pillar.technical': 'Technique',
  'scores.metric.pe_ratio': 'Ratio P/E',
  'scores.metric.pb_ratio': 'Ratio P/B',
  'scores.metric.fcf_yield': 'Rendement du FCF',
  'scores.metric.debt_to_equity': 'Dette/Capitaux propres',
  'scores.metric.dividend_yield': 'Rendement du dividende',
  'scores.metric.revenue_cagr': 'TCAC du chiffre d’affaires',
  'scores.metric.net_income_cagr': 'TCAC du résultat net',
  'scores.metric.revenue_growth_consistency': 'Régularité de la croissance',
  'scores.metric.roa_positive': 'Rentabilité des actifs > 0',
  'scores.metric.cfo_positive': "Flux de trésorerie d'exploitation > 0",
  'scores.metric.accruals_quality': 'Bénéfices adossés au cash',
  'scores.metric.leverage_not_increasing': "Endettement en baisse ou stable",
  'scores.metric.no_significant_dilution': 'Pas de dilution significative',
  'scores.metric.price_vs_sma200': 'Prix vs moyenne 200 jours',
  'scores.metric.momentum_12_1': 'Momentum 12 mois',
  'scores.metric.sma50_vs_sma200': 'Moyenne 50j vs 200j',
  'scores.droppedReason.missing_concept': 'Donnée manquante',
  'scores.droppedReason.non_positive_value': 'La valeur doit être positive',
  'scores.droppedReason.missing_fx_rate': 'Taux de change indisponible',
  'scores.droppedReason.insufficient_history': "Historique insuffisant pour l'instant",

  // --- Analyses : actualités/sentiment (phase 6) ----------------------------
  'insights.badgeLabel': 'Actus',
  'insights.badgeTooltip': "Afficher l'actualité récente et le sentiment",
  'insights.newsTitle': 'Actualités & sentiment',
  'insights.noNews': 'Aucune actualité récente trouvée pour cet instrument.',
  'insights.sentimentTooltip':
    "Ton de cet article selon son fournisseur (Alpha Vantage) — pas un avis de l'application sur ce titre.",
  'insights.sentiment.bullish': 'Ton nettement favorable',
  'insights.sentiment.somewhatBullish': 'Ton plutôt favorable',
  'insights.sentiment.neutral': 'Ton neutre',
  'insights.sentiment.somewhatBearish': 'Ton plutôt défavorable',
  'insights.sentiment.bearish': 'Ton nettement défavorable',
  'insights.sentiment.unknown': 'Ton non disponible',

  'news.updated': '{symbol} : {articles} article(s) trouvé(s).',
  'news.alreadyFresh': '{symbol} : déjà à jour (cache de {days} jour(s)).',
  'news.empty': '{symbol} : aucune actualité récente trouvée.',
  'news.notMapped': '{symbol} : aucune correspondance fournisseur, rien à récupérer.',
  'news.noProvider': "{symbol} : Alpha Vantage n'est pas configuré (clé API manquante).",
  'news.rateLimited': '{symbol} : Alpha Vantage limite les requêtes. Réessaie dans un instant.',
  'news.failed': '{symbol} : échec de la récupération ({error}).',

  // --- Dividendes --------------------------------------------------------
  'dividends.title': 'Dividendes',
  'dividends.subtitle': 'Ce qui a été réellement perçu et retenu, par compte et par année civile.',
  'dividends.disclaimer':
    "Cette vue récapitule les dividendes et retenues importés. Elle ne calcule pas votre impôt final (PFU, barème, prélèvements sociaux) et ne remplace pas les documents fournis par votre courtier ou l'administration fiscale.",
  'dividends.empty': 'Aucun dividende importé pour le moment.',
  'dividends.heroTitle': 'Dividendes {year} — brut',
  'dividends.withholding': 'Retenue à la source',
  'dividends.net': 'Net',
  'dividends.gross': 'Brut',
  'dividends.paymentCount': 'Versements',
  'dividends.accountsAnalyzed': 'Comptes analysés',
  'dividends.byYearAccount': 'Vue annuelle par compte',
  'dividends.year': 'Année',
  'dividends.account': 'Compte',
  'dividends.unknownAccount': 'Compte inconnu',
  'dividends.currency': 'Devise',
  'dividends.unknownCurrency': 'Devise inconnue',
  'dividends.exportSummaryCsv': 'Exporter (CSV, par compte et par année)',
  'dividends.detailTitle': 'Détail des versements',
  'dividends.detailEmpty': 'Aucun versement pour ces filtres.',
  'dividends.allYears': 'Toutes les années',
  'dividends.allAccounts': 'Tous les comptes',
  'dividends.date': 'Date',
  'dividends.instrument': 'Titre',
  'dividends.reconciliation': 'Rapprochement',
  'dividends.status.matched': 'Automatique',
  'dividends.status.no_withholding': 'Aucune retenue',
  'dividends.status.unmatched_tax': 'Retenue non attribuée',
  'dividends.exportDetailCsv': 'Exporter (CSV, détail des transactions)',

  // --- Préparation fiscale ---------------------------------------------------
  'taxPrep.check.title': 'Écarts avec l\'avis d\'impôt',
  'taxPrep.check.lossNotOnNotice': 'Moins-value nette de {loss} sur l\'année, absente de l\'avis : elle n\'a pas été déclarée et ne pourra pas être reportée sur les années suivantes tant qu\'elle ne l\'est pas.',
  'taxPrep.check.gainsNotOnNotice': 'Plus-value nette de {app} sur l\'année, aucune plus-value sur l\'avis.',
  'taxPrep.check.gainsDiffer': 'Plus-values : {app} d\'après l\'appli, {notice} sur l\'avis. Vérifiez les ventes non rapprochées et les comptes non importés.',
  'taxPrep.check.lossesNotUsed': 'Des moins-values antérieures ({available}) pouvaient réduire la plus-value de l\'année : l\'avis retient {notice}, contre {app} après report.',
  'taxPrep.check.incomeNotOnNotice': 'Dividendes et intérêts de {app} sur l\'année, aucun revenu de capitaux mobiliers sur l\'avis.',
  'taxPrep.check.incomeDiffers': 'Revenus de capitaux mobiliers : {app} d\'après l\'appli (dividendes bruts et intérêts hors PEA), {notice} sur l\'avis.',
  'taxPrep.check.agrees': 'Les plus-values et revenus de placement de l\'appli concordent avec l\'avis.',
  'taxPrep.notice.title': 'Avis d\'impôt des revenus {year}',
  'taxPrep.notice.none': 'Pas encore d\'avis d\'impôt pour {year}. Importez le PDF d\'impots.gouv.fr avec les autres fichiers pour le comparer à ces chiffres.',
  'taxPrep.notice.grossIncome': 'Revenu brut global',
  'taxPrep.notice.taxableIncome': 'Revenu imposable',
  'taxPrep.notice.referenceIncome': 'Revenu fiscal de référence',
  'taxPrep.notice.scaleTax': 'Impôt au barème',
  'taxPrep.notice.netTax': 'Impôt net',
  'taxPrep.notice.taxDue': 'Dû après prélèvement à la source',
  'taxPrep.notice.investmentIncome': 'Revenus de capitaux mobiliers déclarés',
  'taxPrep.notice.capitalGains': 'Plus-values de cession retenues',
  'taxPrep.notice.socialLevies': 'Prélèvements sociaux nets',
  'taxPrep.notice.balance': 'Reste à payer',
  'taxPrep.notice.rate': 'Taux de prélèvement',
  'taxPrep.notice.ceiling': 'Plafond épargne retraite',
  'taxPrep.notice.lines': 'Toutes les lignes de l\'avis',
  'taxPrep.title': 'Préparation fiscale annuelle',
  'taxPrep.subtitle':
    "Les flux importés à rapprocher de vos documents fiscaux, par compte et par année — jamais un calcul d'impôt.",
  'taxPrep.disclaimer':
    "Cette synthèse est fondée sur les données importées. Elle aide à rapprocher vos opérations des documents fiscaux disponibles (IFU, rapport fiscal Mintos...), mais ne calcule pas votre impôt final et ne remplace pas votre déclaration ni un conseil fiscal personnalisé.",
  'taxPrep.empty': 'Aucune transaction datée importée pour le moment.',
  'taxPrep.emptyYear': 'Aucune activité fiscalement pertinente trouvée pour cette année.',
  'taxPrep.yearLabel': 'Année fiscale',
  'taxPrep.exportCsv': 'Exporter (CSV)',

  'taxPrep.envelope.cto': 'Compte titres',
  'taxPrep.envelope.pea': 'PEA',
  'taxPrep.envelope.p2p': 'P2P',
  'taxPrep.envelope.employee_savings': 'Épargne salariale',

  'taxPrep.status.to_reconcile': 'À rapprocher',
  'taxPrep.status.not_applicable': 'Non applicable',

  'taxPrep.dividendsGross': 'Dividendes bruts',
  'taxPrep.dividendsWithholding': 'Retenue à la source',
  'taxPrep.interest': 'Intérêts',
  'taxPrep.realizedGains': 'Plus-values réalisées',
  'taxPrep.realizedLosses': 'Moins-values réalisées',
  'taxPrep.fees': 'Frais',
  'taxPrep.deposits': 'Versements',
  'taxPrep.withdrawals': 'Retraits',
  'taxPrep.otherFlows': 'Autres flux (informatifs)',
  'taxPrep.pmpGains': 'Plus-values (prix moyen pondéré)',
  'taxPrep.pmpLosses': 'Moins-values (prix moyen pondéré)',
  'taxPrep.unmatchedSalesLine': '{count} vente(s) pour {amount} sans plus-value calculable. Raison :',
  'taxPrep.unmatchedReason.no_purchase': 'achat antérieur au plus ancien relevé importé ({count})',
  'taxPrep.unmatchedReason.incomplete_history': 'plus de parts vendues que d\'achats importés, ou un achat sans nombre de parts ({count})',
  'taxPrep.unmatchedReason.no_units': 'nombre de parts vendues inconnu ({count})',
  'taxPrep.unmatchedReason.no_instrument': 'titre non identifié ({count})',
  'taxPrep.gains.title': 'Plus-values sur titres {year} (compte-titres ordinaire)',
  'taxPrep.gains.hint':
    'Calculées au prix moyen pondéré d\'acquisition, frais inclus, sur tous les comptes-titres qui détiennent le même titre. PEA, épargne salariale et P2P ne sont pas comptés.',
  'taxPrep.gains.derivatives': 'Dont CFD (positions clôturées)',
  'taxPrep.gains.platform': 'Dont titres cédés sur Mintos (rapport fiscal)',
  'taxPrep.gains.gains': 'Plus-values',
  'taxPrep.gains.losses': 'Moins-values',
  'taxPrep.gains.net': 'Solde de l\'année',
  'taxPrep.gains.carriedIn': 'Moins-values reportées (année d\'origine)',
  'taxPrep.gains.used': 'Moins-values imputées',
  'taxPrep.gains.taxable': 'Plus-value nette après report',
  'taxPrep.gains.carriedOut': 'Moins-values restant à reporter',
  'taxPrep.gains.unmatched': '{count} vente(s) de l\'année ne sont pas dans ce total (raison dans le détail ci-dessous). Importez un relevé plus ancien du courtier ou reportez-vous à son IFU.',
  'taxPrep.gains.sales': 'Détail des {count} vente(s)',
  'taxPrep.gains.col.date': 'Date',
  'taxPrep.gains.col.account': 'Compte',
  'taxPrep.gains.col.symbol': 'Titre',
  'taxPrep.gains.col.units': 'Parts',
  'taxPrep.gains.col.proceeds': 'Cession',
  'taxPrep.gains.col.cost': 'Prix de revient',
  'taxPrep.gains.col.gain': 'Plus-value',

  'taxPrep.noWithdrawalDetected':
    "Aucun retrait n'a été importé pour cette année. Les gains restent à l'intérieur de l'enveloppe et ne sont pas imposables tant qu'ils y demeurent.",
  'taxPrep.withdrawalDetected':
    'Un retrait de {amount} a été détecté. La fiscalité applicable dépend de règles (ancienneté du plan, conditions de sortie) que cet outil ne calcule pas automatiquement — à vérifier vous-même ou avec un conseil fiscal.',
  'taxPrep.unmatchedSales': '{count} vente(s) sans plus-value calculable (achat absent des relevés importés, voir l\'IFU).',
  'taxPrep.notApplicable': "Aucune opération fiscalement pertinente détectée dans cette enveloppe pour cette année.",
  'taxPrep.mintosTaxReportUsed': 'Intérêts et frais repris du rapport fiscal annuel Mintos : {interest} d\'intérêts, {other} d\'autres revenus (bonus, décote sur obligations…), {withholding} retenus en Lettonie.',

  // --- Risques du portefeuille (DEVLOG "Decision 3u.67") --------------------
  'risk.title': 'Risques du portefeuille',
  'risk.subtitle':
    'Ce que votre portefeuille est réellement exposé — indépendamment de toute limite que vous auriez configurée.',
  'risk.disclaimer':
    "Ces éléments décrivent l'exposition actuelle de votre portefeuille — ce ne sont ni des limites, ni des recommandations d'achat ou de vente.",
  'concentration.title': 'Concentration par ligne',
  'concentration.empty': 'Pas assez de positions valorisées pour calculer une concentration.',
  'concentration.value': 'Valeur',
  'liquidity.title': 'Valorisations déclarées',
  'liquidity.subtitle': "Part du portefeuille valorisée à partir d'un relevé du courtier plutôt que d'un cours de marché.",
  'liquidity.total': 'Total valorisations déclarées',
  'liquidity.empty': 'Aucune position à valorisation déclarée.',
  'liquidity.source': 'Source',
  'liquidity.positionsCount': 'Positions',
  'drawdown.title': 'Baisse maximale historique',
  'drawdown.maxDrawdown': 'Baisse maximale',
  'drawdown.peak': 'Sommet',
  'drawdown.trough': 'Point bas',
  'drawdown.recovery': 'Récupération',
  'drawdown.recoveredOn': 'A retrouvé son sommet précédent le {date}',
  'drawdown.notRecovered': 'Pas encore récupérée',
  'drawdown.noneObserved': "Aucune baisse observée sur l'historique disponible.",
  'drawdown.insufficientHistory': 'Historique insuffisant pour calculer une baisse maximale.',

  // --- Journal de décisions (DEVLOG "Decision 3u.68") -----------------------
  'journal.title': 'Journal de décisions',
  'journal.subtitle': "Votre propre raisonnement écrit derrière une décision, ou une note générale — jamais calculé ni noté.",
  'journal.empty': 'Aucune entrée dans le journal pour le moment.',
  'journal.general': 'Générale',
  'journal.entryDate': 'Écrite le',
  'journal.reviewDate': 'À revoir le',
  'journal.dueForReview': 'À revoir',
  'journal.form.title': 'Écrire une décision',
  'journal.form.subtitle': "Notez le raisonnement maintenant, tant qu'il est encore frais.",
  'journal.form.symbol': 'Symbole (optionnel)',
  'journal.form.thesis': 'Thèse',
  'journal.form.reviewDate': 'Date de revue (optionnelle)',
  'journal.outcome.title': 'Résultat',
  'journal.outcome.add': 'Ajouter un résultat',
  'journal.outcome.save': 'Enregistrer le résultat',

  // --- Sauvegarde ----------------------------------------------------------
  'backup.title': 'Sauvegarde',
  'backup.description':
    "Copie horodatée de la base locale — portefeuille, transactions, corrections, allocations cibles. Rien d'autre n'est jamais lu ni écrit : les clés API (.env) ne sont jamais incluses. Les 10 sauvegardes les plus récentes sont conservées, les plus anciennes sont supprimées automatiquement.",
  'backup.create': 'Créer une sauvegarde',
  'backup.created': 'Sauvegarde créée : {filename}',
  'backup.empty': 'Aucune sauvegarde pour le moment.',
  'backup.date': 'Date',
  'backup.size': 'Taille',
  'backup.restore': 'Restaurer',
  'backup.confirmRestore': 'Confirmer la restauration',
  'backup.restored': 'Base restaurée depuis {filename}.',
  'backup.restoreWarning':
    "Tape le nom exact du fichier pour confirmer — la restauration remplace intégralement la base actuelle et ne peut pas être annulée.",

  // --- Splits d'actions --------------------------------------------------------
  'corporateActions.title': 'Divisions d\'actions',
  'corporateActions.description':
    "Divisions (splits) et regroupements (reverse splits) enregistrés. Les prix et lots bruts ne sont jamais modifiés — chaque graphique et calcul historique applique la correction à la lecture. Détectés automatiquement en croisant Alpha Vantage, Polygon et (une fois réadmis) FMP ; EODHD reste une vérification ciblée, à la demande. Purement descriptif, limité aux titres déjà suivis par l'application.",
  'corporateActions.detect': 'Lancer une vérification complète (toutes sources)',
  'corporateActions.coverageTitle': 'Couverture automatique',
  'corporateActions.detectionChecked': '{checked} instrument(s) vérifié(s) sur {candidates}.',
  'corporateActions.coveragePercent': '{percent} % de couverture',

  // --- Couverture persistante (Phase 4, DEVLOG "Step 3u.57") ----------------
  // Distinction stricte instruments / événements : un même instrument peut
  // porter plusieurs opérations (ex. BIVI.US et ses trois regroupements).
  'corporateActions.coverage.instrumentsEligible':
    '{count} instrument(s) éligible(s) à la vérification automatique.',
  'corporateActions.coverage.instrumentsChecked':
    '{checked} instrument(s) déjà vérifié(s), {unchecked} restant(s).',
  'corporateActions.coverage.instrumentsExcluded': {
    one: "{count} actif non coté ou sans symbole de marché est exclu de la couverture — ce n'est pas une erreur.",
    other:
      "{count} actifs non cotés ou sans symbole de marché sont exclus de la couverture — ce n'est pas une erreur.",
  },
  'corporateActions.coverage.verifiedEvents': {
    one: '1 opération sur titre confirmée par plusieurs sources.',
    other: '{count} opérations sur titre confirmées par plusieurs sources.',
  },
  'corporateActions.coverage.candidateEvents': {
    one: '1 opération trouvée par une seule source reste à confirmer.',
    other: '{count} opérations trouvées par une seule source restent à confirmer.',
  },
  'corporateActions.coverage.conflictEvents': {
    one: '1 opération présente des sources en désaccord — à vérifier.',
    other: '{count} opérations présentent des sources en désaccord — à vérifier.',
  },
  'corporateActions.coverage.suspectEvents': {
    one: "1 événement n'a pas été appliqué — historique du symbole à vérifier.",
    other: "{count} événements n'ont pas été appliqués — historique du symbole à vérifier.",
  },

  // --- Badges de confiance (distincts de la provenance) ---------------------
  'corporateActions.confidence.verified_three_sources': 'Confirmé par 3 sources',
  'corporateActions.confidence.verified_cross_source': 'Confirmé par plusieurs sources',
  'corporateActions.confidence.candidate_single_source': 'Trouvé par une source — à confirmer',
  'corporateActions.confidence.provider_conflict': 'Sources divergentes — à vérifier',
  'corporateActions.confidence.suspect_ticker_reuse': 'Non appliqué — historique du symbole à vérifier',
  'corporateActions.confidence.manual_promotion': 'Confirmé manuellement',
  'corporateActions.confidence.manual': 'Ajouté manuellement',

  // --- Détail de provenance (au clic) ---------------------------------------
  'corporateActions.provenance.title': 'Vérification',
  'corporateActions.provenance.foundOn': '{provider} — événement trouvé le {date} ({ratio})',
  'corporateActions.provenance.notUsedFmp': 'FMP — non utilisé dans le calcul de confiance actuellement',
  'corporateActions.provenance.notCheckedEodhd': 'EODHD — non vérifié (source ciblée, à la demande)',

  // --- Reprise Alpha Vantage (bouton manuel) --------------------------------
  'corporateActions.resume.title': 'Alpha Vantage',
  'corporateActions.resume.description':
    "Vérifie jusqu'à 20 instruments qui n'ont pas encore reçu de réponse exploitable de cette source. Cette opération utilise le quota quotidien du fournisseur.",
  'corporateActions.resume.button': 'Relancer la vérification Alpha Vantage',
  'corporateActions.resume.running': 'Vérification en cours…',
  'corporateActions.resume.remaining': {
    one: '1 instrument reste à vérifier avec Alpha Vantage.',
    other: '{count} instruments restent à vérifier avec Alpha Vantage.',
  },
  'corporateActions.resume.upToDate': 'Tous les instruments éligibles ont déjà été vérifiés avec Alpha Vantage.',
  'corporateActions.resume.lastRun': 'Dernier lot : {date}',
  'corporateActions.resume.lastRunSummary':
    '{checked} instrument(s) vérifié(s) — {verified} confirmation(s) croisée(s), {candidates} candidat(s) trouvé(s), {noEvents} sans opération retournée.',
  'corporateActions.resume.rateLimited':
    "Le fournisseur a limité les requêtes pendant ce lot — la vérification reprendra plus tard. Ce n'est pas une absence de couverture.",
  'corporateActions.resume.paused': 'La reprise automatique quotidienne est en pause.',
  'corporateActions.resume.neverRun': "Aucune reprise n'a encore été lancée.",

  // --- Candidats à confirmer (événements non appliqués) ---------------------
  'corporateActions.outstanding.title': 'Candidats à confirmer',
  'corporateActions.outstanding.description':
    "Opérations trouvées par une seule source, ou avec des sources en désaccord — jamais appliquées automatiquement. Confirmez-les via une vérification EODHD ciblée si besoin.",
  'corporateActions.outstanding.empty': 'Aucun candidat en attente de confirmation.',
  'corporateActions.outstanding.providers': 'Source(s) : {providers}',
  'corporateActions.outstanding.notReportedBy': 'Non signalé par',
  'corporateActions.outstanding.atypicalRatio': 'Ratio inhabituel',
  'corporateActions.outstanding.atypicalRatioHint': 'Pas un ratio entier comme 2:1 ou 1:10. Les augmentations de capital et dividendes en actions sont souvent enregistrés comme des splits avec ce genre de facteur.',
  'corporateActions.corroborate.button': 'Demander un second avis (Yahoo + SEC)',
  'corporateActions.corroborate.running': 'Vérification…',
  'corporateActions.corroborate.description': "Interroge Yahoo (qui couvre Euronext) et, pour les sociétés américaines, le nombre d'actions de leurs dépôts à la SEC, sur chaque candidat ci-dessus et chaque split appliqué qu'aucune seconde source n'a confirmé. Un candidat confirmé par une seconde source est appliqué ; rien n'est supprimé. Quelques instruments par clic, pour rester dans les limites de Yahoo.",
  'corporateActions.corroborate.summary': '{checked} instrument(s) vérifié(s), {applied} split(s) appliqué(s), {outstanding} candidat(s) encore à confirmer.',
  'corporateActions.corroborate.remaining': '{count} instrument(s) en attente : cliquer à nouveau.',
  'corporateActions.corroborate.yahooRateLimited': 'Yahoo a commencé à limiter les requêtes : il a été ignoré pour le reste de ce passage. Réessayer plus tard.',
  'corporateActions.corroborate.edgarDisabled': "Le nombre d'actions SEC est désactivé : SEC_USER_AGENT n'est pas renseigné.",
  'corporateActions.corroborate.yahoo.reported': 'Le signale',
  'corporateActions.corroborate.yahoo.other_ratio': 'Même date, autre ratio',
  'corporateActions.corroborate.yahoo.not_reported': 'Ne le signale pas',
  'corporateActions.corroborate.yahoo.rate_limited': 'Requêtes limitées',
  'corporateActions.corroborate.yahoo.not_found': 'Symbole inconnu',
  'corporateActions.corroborate.yahoo.failed': 'Indisponible',
  'corporateActions.corroborate.yahoo.not_checked': 'Non interrogé',
  'corporateActions.corroborate.sec.confirms': "Nombre d'actions changé selon le ratio",
  'corporateActions.corroborate.sec.flat': "Nombre d'actions inchangé",
  'corporateActions.corroborate.sec.inconclusive': "Nombre d'actions changé autrement",
  'corporateActions.corroborate.sec.no_data': 'Aucun dépôt proche de la date',
  'corporateActions.corroborate.sec.not_applicable': '—',
  'corporateActions.corroborate.sec.too_small': 'Ratio trop faible pour juger',
  'corporateActions.corroborate.sec.rate_limited': 'Requêtes limitées',
  'corporateActions.corroborate.sec.failed': 'Indisponible',
  'corporateActions.corroborate.secDetail': '{before} actions au {beforeDate}, {after} au {afterDate}',
  'corporateActions.corroborate.appliedNow': 'Appliqué',
  'corporateActions.corroborate.alreadyApplied': 'Déjà appliqué',
  'corporateActions.source.sec_shares': "Nombre d'actions SEC",
  'corporateActions.detectionIncomplete':
    "Le fournisseur a limité les requêtes ; {count} instrument(s) n'ont pas été vérifiés. Aucune conclusion ne peut être tirée pour ceux-ci — réessaie plus tard.",
  'corporateActions.detectionFailedSummary': "{count} instrument(s) n'ont pas pu être vérifiés automatiquement avec FMP.",
  'corporateActions.detectionFailedCaveat':
    "Une vérification indisponible ne signifie pas qu'aucun split n'existe. Vérifiez un instrument avec une autre source ou ajoutez une opération manuellement si nécessaire.",
  'corporateActions.detectionSkippedSummary': '{count} instrument(s) ignoré(s), faute de symbole exploitable',
  'corporateActions.historyTitle': 'Historique enregistré',
  'corporateActions.historyCount': {
    one: '1 événement de division connu.',
    other: '{count} événements de division connus.',
  },
  'corporateActions.historyNewEvents': {
    one: '1 nouvel événement ajouté lors de la dernière détection.',
    other: '{count} nouveaux événements ajoutés lors de la dernière détection.',
  },
  'corporateActions.historyNoNewEvents': 'Aucun nouvel événement ajouté lors de la dernière détection.',
  'corporateActions.addManually': 'Ajouter manuellement',
  'corporateActions.selectInstrument': 'Choisir un titre…',
  'corporateActions.newShares': 'Nouvelles actions',
  'corporateActions.oldShares': 'Anciennes actions',
  'corporateActions.empty': 'Aucun split enregistré pour le moment.',
  'corporateActions.instrument': 'Titre',
  'corporateActions.type': 'Type',
  'corporateActions.date': "Date d'effet",
  'corporateActions.ratio': 'Ratio',
  'corporateActions.source': 'Source',
  'corporateActions.priceHistoryStatus': 'Historique de prix',
  'corporateActions.type.split': 'Division',
  'corporateActions.type.reverse_split': 'Regroupement',
  'corporateActions.source.fmp': 'FMP (automatique)',
  'corporateActions.source.eodhd': 'EODHD (à la demande)',
  'corporateActions.source.yahoo': 'Yahoo',
  'corporateActions.source.alpha_vantage': 'Alpha Vantage (automatique)',
  'corporateActions.source.polygon': 'Polygon (automatique)',
  'corporateActions.source.manual': 'Saisie manuelle',
  'corporateActions.confidence': 'Confiance',
  'corporateActions.details': 'Détail',
  'corporateActions.status.raw': 'Corrigé à la lecture',
  'corporateActions.status.already_adjusted': 'Déjà ajusté par le fournisseur',
  'corporateActions.status.not_applicable': 'Pas d\'historique en cache à vérifier',
  'corporateActions.status.unknown': 'Indéterminé',
  'corporateActions.detectOne.title': 'Vérifier un instrument avec une autre source',
  'corporateActions.detectOne.description':
    'Utilisez cette vérification ponctuelle lorsqu\'un instrument nécessite un contrôle complémentaire. Elle interroge EODHD pour le titre sélectionné et consomme son quota de requêtes.',
  'corporateActions.detectOne.button': 'Vérifier avec EODHD',
  'corporateActions.detectOne.created': {
    one: '1 division d\'action enregistrée via EODHD.',
    other: '{count} divisions d\'action enregistrées via EODHD.',
  },
  'corporateActions.detectOne.alreadyKnown': 'Division d\'action déjà connue — rien de nouveau via EODHD.',
  'corporateActions.detectOne.noEvents': 'EODHD n\'a retourné aucune division d\'action pour ce titre.',
  'corporateActions.detectOne.failed': 'Vérification EODHD impossible pour ce titre.',

  // --- Panneau détail par position --------------------------------------------
  'positionDetail.summary': 'Résumé',
  'positionDetail.allocation': 'Allocation',
  'positionDetail.categoryShare': 'Part de cette classe d\'actifs',
  'positionDetail.noAllocationData': 'Aucune donnée d\'allocation pour cette position.',
  'positionDetail.analysis': 'Analyse',
  'positionDetail.noScoreData': 'Pas encore de score pour ce titre.',
  'positionDetail.income': 'Revenus',
  'positionDetail.loadError': 'Impossible de charger cette section.',
  'positionDetail.history': 'Historique',
  'positionDetail.openLots': 'Lots ouverts',
  'positionDetail.noLots': 'Aucun lot enregistré.',
  'positionDetail.lotOpenedAt': 'Ouvert le',
  'positionDetail.closedLots': 'Lots clôturés',
  'positionDetail.lotClosedAt': 'Clôturé le',
  'positionDetail.closePrice': 'Prix de clôture',
  'positionDetail.relatedTransactions': 'Transactions liées',
  'positionDetail.noTransactions': 'Aucune transaction enregistrée.',
  'positionDetail.dataQuality': 'Qualité des données',
  'positionDetail.priceStatus': 'État du prix',
  'positionDetail.verifiedProvider': 'Vérifié via',
  'positionDetail.mappingStatus': 'Correspondance du symbole',
  'positionDetail.mappingStatusValue.RESOLVED': 'Résolue automatiquement, jamais testée',
  'positionDetail.mappingStatusValue.VERIFIED': 'Vérifiée — un fournisseur a renvoyé des données',
  'positionDetail.mappingStatusValue.MANUAL': 'Corrigée à la main',
  'positionDetail.mappingStatusValue.UNRESOLVED': 'Non résolue',
  'positionDetail.notPriceableReason': 'Non valorisable car',
  'positionDetail.notPriceableReasonValue.corporate_action':
    "Résidu d'une opération sur titres (droit, fraction issue d'un regroupement…) — cet instrument ne sera jamais coté.",
  'positionDetail.notPriceableReasonValue.unknown': "Cet instrument n'est pas valorisable, sans raison précise identifiée.",
  'positionDetail.notPriceableReasonValue.p2p_aggregate':
    "Agrégat de prêts P2P Mintos — des dizaines de fragments de prêts sans cours individuel, valorisés uniquement par un solde global déclaré par Mintos.",
  'positionDetail.notPriceableReasonValue.employee_savings_fund':
    "Fonds d'épargne salariale Amundi — pas de cotation de marché, sa valeur provient uniquement du relevé annuel Amundi.",
  'positionDetail.notPriceableReasonValue.broker_cash':
    "Fonds libres chez un courtier — de l'argent non investi, sans cours : sa valeur est le montant indiqué par le dernier export.",
  // --- Cette semaine (DEVLOG "Decision 3u.80") ------------------------------
  'weekly.title': 'Cette semaine',
  'weekly.subtitle': 'Vos limites, cibles d\'allocation, scores, liste de suivi et journal au même endroit, au {date}.',
  'weekly.subtitleLoading': 'Vos limites, cibles d\'allocation, scores, liste de suivi et journal au même endroit.',
  'weekly.disclaimer':
    "Chaque ligne ci-dessous est un constat que l'application affiche déjà sur une autre page, regroupé ici pour un point hebdomadaire. Aucune ne constitue une suggestion d'achat ou de vente.",
  'weekly.openPortfolio': 'Ouvrir le portefeuille',
  'weekly.openWatchlist': 'Ouvrir la liste de suivi',
  'weekly.openJournal': 'Ouvrir le journal',
  'weekly.openSettings': 'Ouvrir les paramètres',
  'weekly.policy.title': 'Vos limites personnelles',
  'weekly.policy.empty': 'Aucune limite personnelle n\'est dépassée (ou aucune n\'est encore configurée).',
  'weekly.allocation.title': 'Cibles d\'allocation',
  'weekly.allocation.empty': 'Chaque classe d\'actifs avec une cible est dans sa fourchette (ou aucune cible n\'est encore configurée).',
  'weekly.allocation.detail': 'cible {range}, écart de {gap} pts',
  'weekly.positions.title': 'Score et allocation vont dans le même sens',
  'weekly.positions.empty': 'Aucune position détenue n\'a un score et un écart d\'allocation qui vont dans le même sens.',
  'weekly.positions.note':
    "L'écart d'allocation concerne toute la classe d'actifs, pas cette seule ligne : il indique que les deux indicateurs convergent, pas que cette position est celle à modifier.",
  'weekly.positions.detail': '{weight} % du portefeuille · score {score}/100 · {category} : {state}, {gap} pts',
  'weekly.watchlist.title': 'Liste de suivi',
  'weekly.watchlist.empty': 'Aucun titre suivi n\'est à son prix cible, ou proche de celui-ci avec un score élevé.',
  'weekly.watchlist.kind.target_reached': 'Cible atteinte',
  'weekly.watchlist.kind.near_target_high_score': 'Score élevé · proche de la cible',
  'weekly.watchlist.detail': '{distance} par rapport à la cible {target}',
  'weekly.scoreSuffix': ' · score {score}/100',
  'weekly.journal.title': 'Revues du journal',
  'weekly.journal.empty': 'Aucune entrée du journal à revoir avant le {date}.',
  'weekly.journal.overdue': 'À revoir depuis le {date}',
  'weekly.journal.due': 'À revoir le {date}',
  'weekly.data.title': 'Fiabilité des données',
  'weekly.data.empty': 'Les cours sont à jour et tous les symboles sont résolus.',
  'weekly.data.note': 'Les chiffres ci-dessus ne sont fiables que si les données ci-dessous le sont.',

  // --- Budget (DEVLOG "Step 3u.92") ------------------------------------------
  'budget.title': 'Budget',
  'budget.subtitle': 'Mes comptes bancaires mois par mois : ce qui rentre, ce qui sort par catégorie, ce qui part chez les courtiers.',
  'budget.asOf': 'Dernière opération le {date} · {accounts}',
  'budget.empty': 'Aucune opération bancaire. Importez l\'export « Vos comptes » de la banque depuis la page Portefeuille.',
  'budget.avgIncome': 'Revenus, moyenne sur {count} mois',
  'budget.avgSpending': 'Dépenses, moyenne sur {count} mois',
  'budget.avgNet': 'Reste, moyenne sur {count} mois',
  'budget.avgInvested': 'Investi, moyenne sur {count} mois',
  'budget.byMonth': 'Mois par mois',
  'budget.month': 'Mois',
  'budget.income': 'Revenus',
  'budget.spending': 'Dépenses',
  'budget.net': 'Reste',
  'budget.invested': 'Investi',
  'budget.partial': 'incomplet',
  'budget.monthHint': 'Cliquez sur un mois pour voir ses dépenses par catégorie. Les virements entre mes comptes ne comptent ni en revenus ni en dépenses ; ceux vers les courtiers sont dans « Investi ».',
  'budget.categoriesOf': 'Dépenses de {month}',
  'budget.avgShort': 'moy. {value}',
  'budget.barHint': 'Survolez une catégorie pour le détail, cliquez pour lister ses opérations plus bas.',
  'budget.barDetail': '{share} des dépenses du mois',
  'budget.barVsAvg': '{delta} par rapport à la moyenne ({avg})',
  'budget.opsOf': '{category} en {month}',
  'budget.clearFilter': 'Revenir aux derniers jours',
  'budget.recurring': 'Paiements récurrents',
  'budget.recurringTotal': 'Environ {value} par mois, vus sur au moins trois des quatre derniers mois.',
  'budget.merchant': 'Libellé',
  'budget.category': 'Catégorie',
  'budget.perMonth': 'Par mois',
  'budget.last': 'Dernier',
  'budget.topMerchants': 'Plus grosses dépenses, 90 derniers jours',
  'budget.total': 'Total',
  'budget.count': 'Nombre',
  'budget.toSort': 'À classer',
  'budget.toSortHint': 'Dépenses qu\'aucune règle ne reconnaît. Un mot-clé de plus dans backend/app/budget/categories.py les range, y compris dans le passé.',
  'budget.operations': 'Opérations',
  'budget.allCategories': 'Toutes les catégories',
  'budget.period': 'Période',
  'budget.lastDays': '{count} derniers jours',
  'budget.noOperations': 'Aucune opération pour ces filtres.',
  'budget.date': 'Date',
  'budget.account': 'Compte',
  'budget.amount': 'Montant',
  'budget.category.salary': 'Salaire',
  'budget.category.benefits': 'Aides',
  'budget.category.health_refund': 'Remboursements santé',
  'budget.category.interest': 'Intérêts',
  'budget.category.other_income': 'Autres revenus',
  'budget.category.groceries': 'Courses',
  'budget.category.restaurants': 'Restaurants',
  'budget.category.transport': 'Transports',
  'budget.category.fuel': 'Carburant',
  'budget.category.housing': 'Logement',
  'budget.category.utilities': 'Énergie et eau',
  'budget.category.telecom': 'Téléphone et internet',
  'budget.category.insurance': 'Assurances',
  'budget.category.subscriptions': 'Abonnements',
  'budget.category.shopping': 'Achats',
  'budget.category.health': 'Santé',
  'budget.category.leisure': 'Loisirs',
  'budget.category.travel': 'Voyages',
  'budget.category.taxes': 'Impôts',
  'budget.category.bank_fees': 'Frais bancaires',
  'budget.category.cash': 'Retraits',
  'budget.category.loan': 'Crédits',
  'budget.category.vehicle': 'Véhicule',
  'budget.category.education': 'Études',
  'budget.category.transfers_out': 'Virements envoyés',
  'budget.category.other': 'Autres dépenses',
  'budget.category.investment': 'Investissement',
  'budget.category.internal': 'Entre mes comptes',
}
