export type Lang = "en" | "fr";

// Each locale object must satisfy the same shape — typed via the export below.
const en = {
  nav: {
    home: "Home",
    about: "About",
    programs: "Programs & Fees",
    registration: "Registration",
    parentInfo: "Parent Information",
    sponsors: "Sponsors",
    diamonds: "Diamonds & Pearls",
    contact: "Contact",
    register: "Register",
    subtitle: "Bilingual Preschool",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  common: {
    registerNow: "Register Now",
    viewPrograms: "View Programs & Fees",
    startRegistration: "Start Registration",
    askAvailability: "Ask About Availability",
    sendMessage: "Send Message",
    contactUs: "Contact us to learn more",
    supportPreschool: "Support the Preschool",
    becomeASponsor: "Become a Sponsor",
    exploreEvent: "Explore Diamonds & Pearls",
    documentPlaceholder: "Document link placeholder",
    sponsorLogo: "Sponsor logo",
    siteName: "L'École des Petits",
    ages: "Ages 3-5",
  },
  home: {
    heroBadge: "Ages 3-5 • Prince Albert, Saskatchewan",
    heroTitle: "English-French\nBilingual Preschool\nin Prince Albert.",
    heroBody:
      "L'École des Petits helps children ages 3-5 grow through play, language, creativity, and community in a warm preschool setting.",
    whyEyebrow: "Why choose us",
    whyTitle: "Why Choose L'École des Petits?",
    whyIntro:
      "Families choose the preschool for a balanced early-learning experience: bilingual exposure, gentle routines, and meaningful play.",
    programsEyebrow: "Programs",
    programsTitle: "Programs at a glance",
    programsIntro:
      "Flexible preschool options are designed to support children as they build confidence, friendships, and readiness for the next step.",
    resourcesEyebrow: "Parent resources",
    resourcesTitle: "Helpful links for families",
    resourcesIntro:
      "Quick access to the information families ask for most often. Final files can be connected once board-approved documents are ready.",
    fundraiserEyebrow: "Signature fundraiser",
    fundraiserTitle: "Diamonds & Pearls: A Night Out for the Girls",
    fundraiserBody:
      "A highly anticipated annual ladies night fundraiser celebrating the women of our community while supporting early childhood education at L'École des Petits.",
    fundraiserH3: "The preschool's signature annual fundraiser",
    fundraiserP:
      "Each year, Diamonds & Pearls brings people together for an evening of connection and support. Funds raised help strengthen the preschool experience for young learners and support the continued growth of bilingual early childhood education in Prince Albert.",
    communityEyebrow: "Community",
    communityTitle: "Supported by families, sponsors, and local partners",
    communityIntro:
      "The preschool community is strengthened by volunteers, fundraising, and local support.",
    fundraiserTag: "Community • Celebration • Support",
  },
  about: {
    eyebrow: "About the preschool",
    title: "A welcoming bilingual start for young learners.",
    intro:
      "L'École des Petits offers an English-French preschool environment where children are encouraged to explore, communicate, create, and belong.",
    sectionTitle: "Warm, community-minded early learning",
    p1: "The preschool introduces children to French language and culture through everyday routines, stories, songs, and play. Children learn at their own pace while developing independence, curiosity, and positive relationships.",
    p2: "Our small class sizes, consistent daily rhythms, and supportive educators help every child feel seen and valued. Whether it is a child's first time in a group setting or a step toward kindergarten, L'École des Petits meets them where they are.",
    guidesTitle: "What guides the classroom",
    bilingualTitle: "Bilingual confidence",
    bilingualDesc:
      "French is introduced naturally and positively through songs, routines, stories, and conversation.",
    trustTitle: "Trust and care",
    trustDesc:
      "Predictable rhythms, clear expectations, and caring adults help children feel secure.",
    familyTitle: "Family partnership",
    familyDesc:
      "Communication with families supports each child and strengthens the preschool community.",
  },
  programsPage: {
    eyebrow: "Programs & fees",
    title: "Preschool options for growing learners.",
    intro:
      "Half-day and full-day options give families flexibility while children experience a play-based bilingual preschool program.",
    feesTitle: "Fee information",
    feesIntro:
      "Current tuition, registration fees, subsidy notes, and payment policies should be reviewed and approved before publication.",
    tuitionTitle: "Monthly tuition",
    tuitionDesc: "Placeholder for board-approved monthly rates by program option.",
    regFeeTitle: "Registration fee",
    regFeeDesc: "Placeholder for any non-refundable registration or materials fee.",
    subsidyTitle: "Subsidy and receipts",
    subsidyDesc:
      "Placeholder for subsidy guidance, tax receipt timing, and payment methods.",
  },
  registration: {
    eyebrow: "Registration",
    title: "A clear path to joining the preschool.",
    intro:
      "Use this page for registration details, waitlist guidance, required documents, and next steps for new families.",
    steps: [
      "Review program options and current availability.",
      "Complete the registration package or waitlist inquiry.",
      "Submit required documents and registration fee, if applicable.",
      "Connect with the preschool to confirm start dates and next steps.",
    ],
    stepLabel: "Step",
    docsTitle: "Registration documents",
    docsIntro:
      "Final forms can be linked here once the preschool board approves the current registration package.",
    docs: [
      "Registration package",
      "Parent handbook",
      "Medical and emergency information",
    ],
  },
  parentInfo: {
    eyebrow: "Parent information",
    title: "Everyday details for preschool families.",
    intro:
      "A practical place for calendars, classroom expectations, handbook links, and reminders that help each day run smoothly.",
    calendarTitle: "Calendar",
    calendarDesc: "Placeholder for school year dates, holidays, events, and closure notices.",
    handbookTitle: "Handbook",
    handbookDesc: "Placeholder for policies, communication expectations, and classroom routines.",
    snacksTitle: "Snacks and lunch",
    snacksDesc: "Placeholder for nutrition guidance, allergies, and full-day lunch notes.",
    bringTitle: "What to bring",
    bringDesc: "Placeholder for indoor shoes, weather-ready clothing, backpack items, and labels.",
    commTitle: "Family communication",
    commIntro:
      "Use this section for newsletters, board updates, volunteer opportunities, and teacher notes.",
    updatesTitle: "Monthly updates",
    updatesDesc: "Placeholder for newsletter links or recent announcements.",
    volunteerTitle: "Volunteer opportunities",
    volunteerDesc: "Placeholder for classroom helper, event, and fundraising signups.",
    policiesTitle: "Policies",
    policiesDesc: "Placeholder for attendance, illness, weather, and safety policies.",
  },
  sponsors: {
    eyebrow: "Sponsors & fundraising",
    title: "Community support makes preschool experiences richer.",
    intro:
      "This page can recognize sponsors, explain current fundraisers, and invite local partners to support early learning.",
    recognitionTitle: "Sponsor recognition",
    recognitionIntro: "Add approved logos, sponsor levels, and thank-you messages here.",
  },
  diamonds: {
    badge: "Signature annual fundraiser",
    title: "Diamonds & Pearls: A Night Out for the Girls",
    body: "A highly anticipated annual ladies night fundraiser celebrating the women of our community while supporting early childhood education at L'École des Petits.",
    detailsEyebrow: "Event details",
    detailsTitle:
      "Date, location, ticket information, sponsorship opportunities, and event details will be announced soon.",
    detailItems: [
      "Date to be confirmed",
      "Location to be confirmed",
      "Ticket price to be confirmed",
      "Sponsor names to be confirmed",
    ],
    whyEyebrow: "Why it matters",
    whyTitle: "An evening of connection, celebration, and support.",
    whyIntro:
      "Each year, Diamonds & Pearls brings our community together for an evening of connection, celebration, and support. Funds raised help strengthen the preschool experience for young learners and support the continued growth of bilingual early childhood education in Prince Albert.",
    learningTitle: "Stronger learning spaces",
    learningDesc:
      "Funds raised can support classroom resources, creative materials, enrichment opportunities, and special preschool experiences.",
    communityTitle: "Community connection",
    communityDesc:
      "The event celebrates local women, families, businesses, and supporters who believe in early childhood education.",
    momentumTitle: "Annual momentum",
    momentumDesc:
      "As a signature fundraiser, Diamonds & Pearls helps create steady support for preschool priorities each year.",
    highlightsEyebrow: "Event highlights",
    highlightsTitle: "A polished night out with meaningful purpose",
    highlightsIntro:
      "Exact event features will be confirmed closer to the event. These placeholders can be updated once the committee finalizes the schedule.",
    sponsorEyebrow: "Sponsor and support",
    sponsorTitle: "Help make the evening possible",
    sponsorIntro:
      "Sponsors, donors, volunteers, and attendees all play an important role in the success of Diamonds & Pearls and the preschool community it supports.",
    ctaBadge: "Event details coming soon",
    ctaTitle: "Contact us to learn more.",
    ctaBody:
      "Date, location, ticket information, sponsorship opportunities, and event schedule details will be shared once confirmed.",
  },
  contact: {
    eyebrow: "Contact",
    title: "We'd be happy to hear from you.",
    intro:
      "Reach out with questions about registration, program options, availability, sponsorship, or parent information.",
    nameLabel: "Parent/guardian name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    topicLabel: "Topic",
    topicPlaceholder: "Select a topic",
    topicOptions: ["Registration", "Programs and fees", "Parent information", "Sponsorship"],
    messageLabel: "Message",
    messagePlaceholder: "How can we help?",
    formNote: "Prototype only: this form is not connected yet.",
    phone: "Phone",
    email: "Email",
    address: "Address",
  },
  cta: {
    badge: "Ready to connect?",
    title: "Start with a conversation or registration inquiry.",
    body: "Ask about current availability, classroom fit, and next steps for your family.",
    contactBtn: "Contact",
  },
  footer: {
    tagline:
      "A warm English-French preschool community for children ages 3-5 in Prince Albert, Saskatchewan.",
    explore: "Explore",
    contact: "Contact",
    copyright: "Prototype content for review.",
    bilingualLabel: "English-French bilingual preschool",
  },
  // data arrays
  reasons: [
    {
      title: "French exposure",
      description:
        "Children hear and use French through songs, stories, routines, games, and everyday classroom moments.",
    },
    {
      title: "Play-based learning",
      description:
        "Curious, hands-on experiences help children build confidence, problem-solving skills, and independence.",
    },
    {
      title: "Creativity every day",
      description:
        "Art, music, movement, dramatic play, and sensory activities give children many ways to express themselves.",
    },
    {
      title: "Social development",
      description:
        "Small-group routines support friendship, kindness, emotional growth, and school readiness.",
    },
  ],
  programsList: [
    {
      title: "Half-day preschool",
      eyebrow: "Morning or afternoon options",
      description:
        "A gentle preschool rhythm for children building early independence, language, and peer relationships.",
      details: [
        "Play-based classroom time",
        "French songs and routines",
        "Creative centres",
        "Snack and social time",
      ],
    },
    {
      title: "Full-day preschool",
      eyebrow: "Extended learning day",
      description:
        "A fuller day of language-rich play, creative exploration, rest-balanced routines, and community connection.",
      details: [
        "Broader project time",
        "Outdoor and movement play",
        "Lunch routines",
        "School-readiness support",
      ],
    },
  ],
  resources: [
    { title: "Family handbook", description: "Policies and everyday classroom expectations." },
    { title: "Preschool calendar", description: "Important dates, holidays, and events." },
    { title: "Registration", description: "How to apply, prepare, and join the waitlist." },
    { title: "Contact the school", description: "Questions for the teacher or board." },
  ],
  sponsorTypes: [
    {
      title: "Community sponsors",
      description:
        "Local businesses and organizations help keep preschool experiences accessible, creative, and connected.",
    },
    {
      title: "Fundraising families",
      description:
        "Parent-led fundraising supports classroom resources, special events, and enrichment opportunities.",
    },
    {
      title: "In-kind support",
      description:
        "Supplies, services, and volunteer time all make a meaningful difference for the preschool community.",
    },
  ],
  eventHighlights: [
    {
      title: "An evening out",
      description:
        "A welcoming ladies night designed for connection, celebration, and time together in community.",
    },
    {
      title: "Local support",
      description:
        "Sponsor recognition, community partnerships, and fundraising moments help support the preschool.",
    },
    {
      title: "Prizes and features",
      description:
        "Placeholder for raffles, door prizes, entertainment, vendor features, or special event moments.",
    },
    {
      title: "Celebration",
      description:
        "A polished annual gathering that celebrates women while supporting bilingual early learning.",
    },
  ],
};

export type Translation = typeof en;

const fr: Translation = {
  nav: {
    home: "Accueil",
    about: "À propos",
    programs: "Programmes et frais",
    registration: "Inscription",
    parentInfo: "Infos aux parents",
    sponsors: "Commanditaires",
    diamonds: "Diamants et perles",
    contact: "Contact",
    register: "S'inscrire",
    subtitle: "École maternelle bilingue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  common: {
    registerNow: "S'inscrire maintenant",
    viewPrograms: "Voir les programmes et frais",
    startRegistration: "Commencer l'inscription",
    askAvailability: "Renseignez-vous sur la disponibilité",
    sendMessage: "Envoyer le message",
    contactUs: "Contactez-nous pour en savoir plus",
    supportPreschool: "Soutenir la prématernelle",
    becomeASponsor: "Devenez commanditaire",
    exploreEvent: "Découvrir Diamants et perles",
    documentPlaceholder: "Lien de document à venir",
    sponsorLogo: "Logo commanditaire",
    siteName: "L'École des Petits",
    ages: "3-5 ans",
  },
  home: {
    heroBadge: "3-5 ans • Prince Albert, Saskatchewan",
    heroTitle: "École maternelle\nbilingue anglais-français\nà Prince Albert.",
    heroBody:
      "L'École des Petits aide les enfants de 3 à 5 ans à s'épanouir par le jeu, le langage, la créativité et la communauté dans un milieu préscolaire chaleureux.",
    whyEyebrow: "Pourquoi nous choisir",
    whyTitle: "Pourquoi choisir L'École des Petits?",
    whyIntro:
      "Les familles choisissent cette prématernelle pour une expérience d'apprentissage équilibrée : exposition bilingue, routines douces et jeux significatifs.",
    programsEyebrow: "Programmes",
    programsTitle: "Programmes en un coup d'œil",
    programsIntro:
      "Des options préscolaires flexibles conçues pour soutenir les enfants dans leur développement de la confiance, des amitiés et de la préparation à l'étape suivante.",
    resourcesEyebrow: "Ressources aux parents",
    resourcesTitle: "Liens utiles pour les familles",
    resourcesIntro:
      "Accès rapide aux informations les plus demandées par les familles. Les fichiers définitifs pourront être reliés une fois les documents approuvés par le conseil disponibles.",
    fundraiserEyebrow: "Collecte de fonds signature",
    fundraiserTitle: "Diamants et perles : Une soirée entre filles",
    fundraiserBody:
      "Une collecte de fonds annuelle très attendue, une soirée entre femmes célébrant les femmes de notre communauté tout en soutenant l'éducation de la petite enfance à L'École des Petits.",
    fundraiserH3: "La collecte de fonds signature de la prématernelle",
    fundraiserP:
      "Chaque année, Diamants et perles réunit les gens pour une soirée de connexion et de soutien. Les fonds recueillis aident à renforcer l'expérience préscolaire des jeunes apprenants et à soutenir la croissance continue de l'éducation bilingue de la petite enfance à Prince Albert.",
    communityEyebrow: "Communauté",
    communityTitle: "Soutenu par les familles, les commanditaires et les partenaires locaux",
    communityIntro:
      "La communauté préscolaire est renforcée par les bénévoles, les activités de financement et le soutien local.",
    fundraiserTag: "Communauté • Célébration • Soutien",
  },
  about: {
    eyebrow: "À propos de l'école",
    title: "Un début bilingue chaleureux pour les jeunes apprenants.",
    intro:
      "L'École des Petits offre un environnement préscolaire anglais-français où les enfants sont encouragés à explorer, communiquer, créer et appartenir à une communauté.",
    sectionTitle: "Un apprentissage précoce chaleureux et axé sur la communauté",
    p1: "La prématernelle initie les enfants à la langue et à la culture françaises à travers des routines quotidiennes, des histoires, des chansons et des jeux. Les enfants apprennent à leur propre rythme tout en développant leur autonomie, leur curiosité et des relations positives.",
    p2: "La petite taille des classes, les rythmes quotidiens réguliers et les éducateurs bienveillants aident chaque enfant à se sentir vu et valorisé. Que ce soit la première fois d'un enfant dans un cadre de groupe ou une étape vers la maternelle, L'École des Petits les rejoint là où ils en sont.",
    guidesTitle: "Ce qui guide la classe",
    bilingualTitle: "Confiance bilingue",
    bilingualDesc:
      "Le français est introduit naturellement et positivement à travers des chansons, des routines, des histoires et des conversations.",
    trustTitle: "Confiance et soin",
    trustDesc:
      "Des rythmes prévisibles, des attentes claires et des adultes bienveillants aident les enfants à se sentir en sécurité.",
    familyTitle: "Partenariat avec les familles",
    familyDesc:
      "La communication avec les familles soutient chaque enfant et renforce la communauté préscolaire.",
  },
  programsPage: {
    eyebrow: "Programmes et frais",
    title: "Options préscolaires pour les apprenants en développement.",
    intro:
      "Les options demi-journée et journée complète offrent de la flexibilité aux familles pendant que les enfants vivent un programme préscolaire bilingue basé sur le jeu.",
    feesTitle: "Informations sur les frais",
    feesIntro:
      "Les frais de scolarité actuels, les frais d'inscription, les notes de subvention et les politiques de paiement doivent être examinés et approuvés avant la publication.",
    tuitionTitle: "Frais mensuels",
    tuitionDesc:
      "Espace réservé pour les tarifs mensuels approuvés par le conseil selon l'option de programme.",
    regFeeTitle: "Frais d'inscription",
    regFeeDesc:
      "Espace réservé pour tout frais d'inscription ou de matériel non remboursable.",
    subsidyTitle: "Subvention et reçus",
    subsidyDesc:
      "Espace réservé pour les informations sur la subvention, le calendrier des reçus fiscaux et les méthodes de paiement.",
  },
  registration: {
    eyebrow: "Inscription",
    title: "Un chemin clair pour rejoindre la prématernelle.",
    intro:
      "Utilisez cette page pour les détails d'inscription, les conseils sur la liste d'attente, les documents requis et les prochaines étapes pour les nouvelles familles.",
    steps: [
      "Examiner les options de programme et la disponibilité actuelle.",
      "Remplir le dossier d'inscription ou la demande de liste d'attente.",
      "Soumettre les documents requis et les frais d'inscription, le cas échéant.",
      "Communiquer avec la prématernelle pour confirmer les dates de début et les prochaines étapes.",
    ],
    stepLabel: "Étape",
    docsTitle: "Documents d'inscription",
    docsIntro:
      "Les formulaires définitifs pourront être liés ici une fois que le conseil de la prématernelle aura approuvé le dossier d'inscription actuel.",
    docs: [
      "Dossier d'inscription",
      "Guide des parents",
      "Informations médicales et d'urgence",
    ],
  },
  parentInfo: {
    eyebrow: "Informations aux parents",
    title: "Détails quotidiens pour les familles préscolaires.",
    intro:
      "Un endroit pratique pour les calendriers, les attentes de la classe, les liens vers le guide et les rappels qui aident chaque journée à se dérouler sans problème.",
    calendarTitle: "Calendrier",
    calendarDesc:
      "Espace réservé pour les dates de l'année scolaire, les congés, les événements et les avis de fermeture.",
    handbookTitle: "Guide",
    handbookDesc:
      "Espace réservé pour les politiques, les attentes en matière de communication et les routines de la classe.",
    snacksTitle: "Collations et repas",
    snacksDesc:
      "Espace réservé pour les conseils nutritionnels, les allergies et les notes sur le repas de la journée complète.",
    bringTitle: "Quoi apporter",
    bringDesc:
      "Espace réservé pour les chaussures d'intérieur, les vêtements adaptés à la météo, les articles de sac à dos et les étiquettes.",
    commTitle: "Communication familiale",
    commIntro:
      "Utilisez cette section pour les bulletins, les mises à jour du conseil, les opportunités de bénévolat et les notes des enseignants.",
    updatesTitle: "Mises à jour mensuelles",
    updatesDesc:
      "Espace réservé pour les liens de bulletins ou les annonces récentes.",
    volunteerTitle: "Opportunités de bénévolat",
    volunteerDesc:
      "Espace réservé pour les inscriptions aux aides en classe, aux événements et aux activités de financement.",
    policiesTitle: "Politiques",
    policiesDesc:
      "Espace réservé pour les politiques d'assiduité, de maladie, de météo et de sécurité.",
  },
  sponsors: {
    eyebrow: "Commanditaires et financement",
    title: "Le soutien communautaire enrichit les expériences préscolaires.",
    intro:
      "Cette page peut reconnaître les commanditaires, expliquer les activités de financement actuelles et inviter les partenaires locaux à soutenir l'apprentissage précoce.",
    recognitionTitle: "Reconnaissance des commanditaires",
    recognitionIntro:
      "Ajoutez ici les logos approuvés, les niveaux de commandite et les messages de remerciement.",
  },
  diamonds: {
    badge: "Collecte de fonds annuelle signature",
    title: "Diamants et perles : Une soirée entre filles",
    body: "Une collecte de fonds annuelle très attendue, une soirée entre femmes célébrant les femmes de notre communauté tout en soutenant l'éducation de la petite enfance à L'École des Petits.",
    detailsEyebrow: "Détails de l'événement",
    detailsTitle:
      "La date, le lieu, les informations sur les billets, les opportunités de commandite et les détails de l'événement seront annoncés prochainement.",
    detailItems: [
      "Date à confirmer",
      "Lieu à confirmer",
      "Prix du billet à confirmer",
      "Noms des commanditaires à confirmer",
    ],
    whyEyebrow: "Pourquoi c'est important",
    whyTitle: "Une soirée de connexion, de célébration et de soutien.",
    whyIntro:
      "Chaque année, Diamants et perles réunit notre communauté pour une soirée de connexion, de célébration et de soutien. Les fonds recueillis aident à renforcer l'expérience préscolaire des jeunes apprenants et à soutenir la croissance continue de l'éducation bilingue de la petite enfance à Prince Albert.",
    learningTitle: "Des espaces d'apprentissage renforcés",
    learningDesc:
      "Les fonds recueillis peuvent soutenir les ressources de classe, les matériaux créatifs, les opportunités d'enrichissement et les expériences préscolaires spéciales.",
    communityTitle: "Connexion communautaire",
    communityDesc:
      "L'événement célèbre les femmes, les familles, les entreprises et les partisans locaux qui croient en l'éducation de la petite enfance.",
    momentumTitle: "Élan annuel",
    momentumDesc:
      "En tant que collecte de fonds signature, Diamants et perles aide à créer un soutien constant pour les priorités préscolaires chaque année.",
    highlightsEyebrow: "Points forts de l'événement",
    highlightsTitle: "Une soirée élégante avec un objectif significatif",
    highlightsIntro:
      "Les détails exacts de l'événement seront confirmés à l'approche de l'événement. Ces espaces réservés pourront être mis à jour une fois que le comité aura finalisé le programme.",
    sponsorEyebrow: "Commandite et soutien",
    sponsorTitle: "Aider à rendre la soirée possible",
    sponsorIntro:
      "Les commanditaires, les donateurs, les bénévoles et les participants jouent tous un rôle important dans le succès de Diamants et perles et de la communauté préscolaire qu'il soutient.",
    ctaBadge: "Détails de l'événement à venir",
    ctaTitle: "Contactez-nous pour en savoir plus.",
    ctaBody:
      "La date, le lieu, les informations sur les billets, les opportunités de commandite et les détails du programme de l'événement seront partagés une fois confirmés.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Nous serions ravis d'avoir de vos nouvelles.",
    intro:
      "Contactez-nous avec des questions sur l'inscription, les options de programme, la disponibilité, la commandite ou les informations aux parents.",
    nameLabel: "Nom du parent/tuteur",
    namePlaceholder: "Votre nom",
    emailLabel: "Courriel",
    phoneLabel: "Téléphone",
    topicLabel: "Sujet",
    topicPlaceholder: "Choisir un sujet",
    topicOptions: ["Inscription", "Programmes et frais", "Informations aux parents", "Commandite"],
    messageLabel: "Message",
    messagePlaceholder: "Comment pouvons-nous vous aider?",
    formNote: "Prototype seulement : ce formulaire n'est pas encore connecté.",
    phone: "Téléphone",
    email: "Courriel",
    address: "Adresse",
  },
  cta: {
    badge: "Prêt à nous joindre?",
    title: "Commencez par une conversation ou une demande d'inscription.",
    body: "Renseignez-vous sur la disponibilité actuelle, l'intégration en classe et les prochaines étapes pour votre famille.",
    contactBtn: "Contacter",
  },
  footer: {
    tagline:
      "Une chaleureuse communauté préscolaire anglais-français pour les enfants de 3 à 5 ans à Prince Albert, en Saskatchewan.",
    explore: "Explorer",
    contact: "Contact",
    copyright: "Contenu prototype pour révision.",
    bilingualLabel: "École maternelle bilingue anglais-français",
  },
  reasons: [
    {
      title: "Exposition au français",
      description:
        "Les enfants entendent et utilisent le français à travers des chansons, des histoires, des routines, des jeux et des moments quotidiens en classe.",
    },
    {
      title: "Apprentissage par le jeu",
      description:
        "Des expériences curieuses et pratiques aident les enfants à développer leur confiance, leurs compétences en résolution de problèmes et leur autonomie.",
    },
    {
      title: "Créativité chaque jour",
      description:
        "L'art, la musique, le mouvement, le jeu dramatique et les activités sensorielles offrent aux enfants de nombreuses façons de s'exprimer.",
    },
    {
      title: "Développement social",
      description:
        "Les routines en petits groupes favorisent l'amitié, la gentillesse, la croissance émotionnelle et la préparation scolaire.",
    },
  ],
  programsList: [
    {
      title: "Prématernelle demi-journée",
      eyebrow: "Options matin ou après-midi",
      description:
        "Un rythme préscolaire doux pour les enfants qui développent leur autonomie, leur langage et leurs relations avec leurs pairs.",
      details: [
        "Temps de classe basé sur le jeu",
        "Chansons et routines en français",
        "Centres créatifs",
        "Collation et temps social",
      ],
    },
    {
      title: "Prématernelle journée complète",
      eyebrow: "Journée d'apprentissage prolongée",
      description:
        "Une journée plus complète de jeux riches en langage, d'exploration créative, de routines équilibrées avec du repos et de connexion communautaire.",
      details: [
        "Temps de projet plus large",
        "Jeu extérieur et de mouvement",
        "Routines du repas",
        "Soutien à la préparation scolaire",
      ],
    },
  ],
  resources: [
    { title: "Guide de la famille", description: "Politiques et attentes quotidiennes en classe." },
    { title: "Calendrier scolaire", description: "Dates importantes, congés et événements." },
    {
      title: "Inscription",
      description: "Comment postuler, se préparer et rejoindre la liste d'attente.",
    },
    {
      title: "Contacter l'école",
      description: "Questions pour l'enseignant ou le conseil d'administration.",
    },
  ],
  sponsorTypes: [
    {
      title: "Commanditaires communautaires",
      description:
        "Les entreprises et organisations locales aident à maintenir les expériences préscolaires accessibles, créatives et connectées.",
    },
    {
      title: "Familles impliquées",
      description:
        "La collecte de fonds menée par les parents soutient les ressources de la classe, les événements spéciaux et les occasions d'enrichissement.",
    },
    {
      title: "Soutien en nature",
      description:
        "Les fournitures, les services et le temps bénévole font tous une différence significative pour la communauté préscolaire.",
    },
  ],
  eventHighlights: [
    {
      title: "Une soirée dehors",
      description:
        "Une soirée entre femmes accueillante conçue pour la connexion, la célébration et le temps ensemble en communauté.",
    },
    {
      title: "Soutien local",
      description:
        "La reconnaissance des commanditaires, les partenariats communautaires et les moments de collecte de fonds aident à soutenir la prématernelle.",
    },
    {
      title: "Prix et attractions",
      description:
        "Espace réservé pour les tirages, les prix de présence, les divertissements, les exposants ou les moments spéciaux de l'événement.",
    },
    {
      title: "Célébration",
      description:
        "Un rassemblement annuel élégant qui célèbre les femmes tout en soutenant l'apprentissage bilingue précoce.",
    },
  ],
};

export const translations: Record<Lang, Translation> = { en, fr };
