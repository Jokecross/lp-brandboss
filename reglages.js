/* ============================================================
   RÉGLAGES — The Brand Boss (Camélia Benattia). Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Le prix affiché partout (boutons, bloc prix, fenêtre, FAQ, barre mobile).
   Il doit être celui du plan Whop ci-dessous. */
var PRIX = '19,99 €';

/* Paiement : plan Whop à 19,99 € (paiement unique ; 4,99 € du 22 au 24/12, revenu à 19,99 € : vérifié au checkout Whop le 25/12/2026), le même produit que
   l'autre page de l'équipe (plan « Offre IA » du compte Whop ScaleX).
   Le lead est reconnu par son identifiant envoyé en metadata.
   Vide = la fenêtre enregistre le lead puis affiche « paiement bientôt disponible ». */
var WHOP_PLAN_ID = 'plan_Bipf1NAxdTZAK';

/* Enregistrement des leads : table `leads` du projet Supabase du CRM
   (CRM commun, bascule « The Brand Boss »).
   La clé anon est PUBLIQUE par conception (RLS : insertion seule).
   Jamais la clé service_role ici. */
var SUPABASE_URL      = 'https://weqlmkkljbgululilhof.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlcWxta2tsamJndWx1bGlsaG9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NzcwOTcsImV4cCI6MjExMjI1MzA5N30.2wIIppWLgXjCdKBq9J7CW8aodmDFoWxKZoMqA-mOb5Y';

/* Chaque lead part avec cette source : c'est elle qui range le lead
   dans l'équipe The Brand Boss du CRM. Ne pas la changer. */
var SOURCE = 'brand-boss';

/* La vidéo de présentation (verticale 9:16) et son image d'attente.
   VSL de Camélia reçue le 17/12/2026 (Drive), réduite en 720x1280.
   Vide = cadre « Vidéo bientôt disponible ».
   Nouvelle vidéo = nouveau nom de fichier (cache de 7 jours). */
var VSL = { fichier: 'videos/vsl-brandboss-01.mp4', affiche: 'img/vsl-affiche-01.jpg' };

/* Témoignages vidéo : nombre de clips déposés dans videos/temoins/
   (clip-01.mp4, clip-02.mp4…) avec leur affiche dans img/temoins/
   (clip-01.webp…). 0 = section masquée. [À FOURNIR] */
var TEMOIGNAGES = 0;

/* Pixels : vides = rien n'est chargé.
   Meta : PageView, InitiateCheckout à l'étape paiement, Purchase sur merci.html.
   [À FOURNIR : ID du pixel Meta / TikTok] */
var PIXELS = { meta: '', tiktok: '' };

/* Pages légales. [À FOURNIR : contenu de legal.html] */
var LIENS = { mentions: 'legal.html#mentions', cgv: 'legal.html#cgv', confidentialite: 'legal.html#confidentialite' };

/* Page de confirmation après paiement. */
var URL_MERCI = 'merci.html';

/* Vidéo de bienvenue sur merci.html (MP4, 16:9 ou 9:16). Vide = bloc masqué.
   [À FOURNIR si souhaité] */
var VIDEO_MERCI = '';
