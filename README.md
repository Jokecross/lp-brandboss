# The Brand Boss (Camélia Benattia) — page de vente

Page statique sans build (HTML + CSS + JS), même mécanique que la page de L'Institut Digital
(même base Supabase, même CRM avec bascule d'équipe, même plan Whop).

- `index.html` — la page ; `merci.html` — confirmation après paiement ; `legal.html` — mentions, CGV, confidentialité
- `reglages.js` — prix, plan Whop, Supabase, VSL, témoignages, pixels : **tout ce qui se règle est là**
- `brandboss.css` — charte noir / rose / blanc, Montserrat (titres) + Inter (texte) en local ; les deux roses en tête du fichier
- `page.js` / `merci.js` — comportement

Parcours : bouton → fenêtre (prénom, e-mail, WhatsApp, case, code promo) → lead dans Supabase
(`source = 'brand-boss'`, opt-in) → paiement Whop intégré (19,99 €, `metadata.lead_id`) → `merci.html?lead=…`
(« Un coach va t'appeler très vite », pas de calendrier). Le payé tombe dans les Leads du jour de l'équipe The Brand Boss.
Visites comptées pour l'onglet Sources (`visite_compter`, `p_equipe: 'brandboss'`) ; liens courts `/nom` = `?ref=nom`.

Aperçu : `python3 -m http.server 8830 --bind 127.0.0.1` puis http://127.0.0.1:8830
