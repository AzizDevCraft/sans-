# Cache — SANS+

Source de vérité du cache (Cache Components, Next.js 16). Tenu par `cache-builder`.
`cacheComponents: true` est activé dans `next.config.ts`.

## Conventions

- `"use cache"` est TOUJOURS accompagné de `cacheLife(...)` ET `cacheTag(...)` dans la
  même fonction : jamais de durée de vie implicite, jamais d'entrée sans tag.
- Format des tags (2 niveaux par défaut) : group = entité au pluriel (`categories`),
  unité = `group:<slug>` (`categories:<slug>`). Le slug est préféré à l'id ; l'id
  n'est utilisé que si l'entité n'a pas de slug (à documenter).
- Layer (couche) OPTIONNEL : ajouté uniquement si un événement réel doit invalider
  plusieurs groupes ensemble. C'est un tag autonome supplémentaire (`catalog`), jamais
  un préfixe du groupe : on l'ajoute ou le retire sans renommer les tags existants.
- Les tags Next.js sont plats : chaque fonction en cache porte TOUTE sa chaîne.
  Liste : tag de groupe (+ layer s'il existe). Élément : unité + groupe (+ layer).
- Invalidation : toujours le tag le plus étroit qui couvre le changement.
  Modification d'un élément = son unité ; ajout/suppression = le groupe ;
  changement global = la couche (si elle existe).
- Aucun tag hors taxonomie.
- Profils intégrés disponibles : `default`, `seconds`, `minutes`, `hours`, `days`, `weeks`, `max`.
- Méthodes d'invalidation : `updateTag` (immédiate, l'utilisateur voit sa propre
  écriture) ; `revalidateTag(tag, profil)` (stale-while-revalidate, délai acceptable).

## Taxonomie des tags

| Group | Unité | Layer | Regroupe | Pourquoi |
|---|---|---|---|---|
| `categories` | `categories:<slug>` (motif réservé, aucune fonction ne le porte) | aucun | Catégories de produits (Category + image Media), y compris `label` lu à travers un produit (`getProductBySlug`, `getProductPreview`) | Données catalogue qui changent uniquement par seed/déploiement |
| `products` | `products:<slug>` (porté par `getProductBySlug` et `getProductPreview`) | aucun | Produits de la boutique (Product + images Media du produit) | Données catalogue qui changent uniquement par seed/déploiement. Les images (Media) n'ont pas de groupe propre : elles sont portées par leur entité propriétaire (`categories` pour l'image de catégorie, `products` pour les images de produit) |
| `distributors` | `distributors:<slug>` (motif réservé, aucune fonction ne le porte) | aucun | Partenaires / distributeurs (Distributor) | S'invalide à l'arrivée, la modification ou la suppression d'un partenaire |
| `reviews` | `reviews:<productSlug>` (porté par `getReviewSummary` et `getProductReviews`) | aucun | Avis clients (Review) d'un produit : liste des derniers avis + résumé (moyenne, nombre) | Seul groupe écrit à l'exécution (création d'avis). Unité par slug du produit (Review n'a pas de slug propre ; l'avis est toujours lu à travers son produit). Invalidation de l'unité du produit concerné uniquement. Le groupe `reviews` seul n'est visé par aucun événement d'exécution : aucune lecture ne liste les avis de plusieurs produits, donc aucun événement n'a à les invalider ensemble ; il reste porté par les fonctions pour la cohérence de la chaîne |

Aucun layer : aucun événement réel n'invalide plusieurs groupes ensemble à ce jour (seed + redéploiement renouvelle tout le cache, pas d'invalidation runtime).

## Carte des données

| Fonction | Chemin | Chaîne de tags | Profil | Consommée par | Statut | Raison |
|---|---|---|---|---|---|---|
| `getHomeCategories` | `src/data/catalog/categories.ts` | `categories` | `max` | `/` (CategorySection) | En cache | Donnée partagée, change uniquement via seed/déploiement |
| `getShopData` | `src/data/catalog/shop.ts` | `categories`, `products` | `max` | `/boutique` (page) | En cache | Donnée partagée (catégories + produits + 1re image), change uniquement via seed/déploiement. Renvoie une liste de catégories contenant des produits : porte le groupe de chaque entité qu'elle contient (`categories` et `products`) |
| `getPartners` | `src/data/partners/distributors.ts` | `distributors` | `max` | `/` (PartnersSection) | En cache | Donnée partagée, invalidée à l'arrivée d'un partenaire |
| `getProductBySlug` | `src/data/product/products.ts` | `products`, `products:<slug>`, `categories` | `max` (`minutes` si slug inconnu) | `/boutique/[slug]` (page + `generateMetadata`, appels dédupliqués par le cache) | En cache | Donnée publique partagée. Aucune mutation produit dans l'app (seed / Prisma Studio uniquement). Un slug inconnu met `null` en cache sous `products:<slug>` avec un profil `minutes` (durée de vie conditionnelle) : les URL inventées ne restent pas 30 j en cache. L'ajout d'un produit = seed + redéploiement : aucune règle d'exécution n'invalide `products`, c'est le nouveau build qui vide le cache. Renvoie `categorySlug` et `categoryLabel` (`categorie.slug`, `categorie.label`, lus dans `Category`) : donnée d'une catégorie contenue dans le produit, donc le groupe `categories` est porté aussi (comme `getShopData`) |
| `getProductPreview` | `src/data/product/products.ts` | `products`, `products:<slug>`, `categories` | `max` (`minutes` si slug inconnu) | `/boutique/@modal/(.)[slug]` | En cache | Même raison que `getProductBySlug`, y compris `categorySlug` et `categoryLabel` (données `Category`) : tag `categories` porté |
| `getSuggestedProducts` | `src/data/product/products.ts` | `products` | `max` | `/boutique/[slug]` (SuggestedProductsSection) | En cache | Liste de produits d'une catégorie hors produit courant : porte le groupe `products`. La catégorie n'est qu'un filtre (aucune donnée de `categories` renvoyée), donc pas de tag `categories` |
| `getProductSlugs` | `src/data/product/products.ts` | `products` | `max` | `generateStaticParams` des deux routes `[slug]` | En cache | Liste de slugs : groupe `products` |
| `getReviewSummary` | `src/data/reviews/reviews.ts` | `reviews`, `reviews:<productSlug>` | `max` | `/boutique/@modal/(.)[slug]` ; appelée aussi par `getProductReviews` | En cache | Donnée publique partagée, invalidée immédiatement à la création d'un avis |
| `getProductReviews` | `src/data/reviews/reviews.ts` | `reviews`, `reviews:<productSlug>` | `max` | `/boutique/[slug]` (FeedbackSection, ProductHeroSection) | En cache | Donnée publique partagée (10 derniers avis + résumé). Contient `getReviewSummary` : même chaîne de tags |
| `createReview` | `src/data/reviews/reviews.ts` | aucun | n/a | `submitReview` (Server Action) | Non caché | Écriture |
| `getHeroContent` | `src/data/brand/hero.ts` | aucun | n/a | `/` (HeroSection) | Non caché | Assets statiques importés, pas de DB |
| `getHeroOgImage` | `src/data/brand/hero.ts` | aucun | n/a | `/` (metadata) | Non caché | Asset statique importé |
| `getIngredientGallery` | `src/data/brand/gallery.ts` | aucun | n/a | `/` (IngredientsSection) | Non caché | Assets statiques importés |

## Règles d'invalidation

| Événement | Produit par | Tags à invalider | Méthode | Statut | Justification |
|---|---|---|---|---|---|
| Création d'un partenaire (Distributor) | Future Server Action de création de partenaire (n'existe pas encore) | `distributors` | `revalidateTag("distributors", "max")` | EN ATTENTE DE BRANCHEMENT (server-builder) | Ajout = tag du groupe. Le visiteur de la homepage ne voit pas sa propre écriture, un délai est acceptable : revalidation stale-while-revalidate, pas `updateTag`. Profil `max` cohérent avec le `cacheLife("max")` de la fonction |
| Modification / suppression d'un partenaire | Futures actions correspondantes | `distributors` | `revalidateTag("distributors", "max")` | EN ATTENTE DE BRANCHEMENT (server-builder), validée par l'utilisateur | La homepage liste tous les partenaires : la même règle s'applique. Pas d'unité taguée car aucune fonction ne renvoie un partenaire seul |
| Changement de catégorie (Category / Media) | Aucun : seed ou déploiement | aucun | aucune invalidation runtime | Décision utilisateur | Les catégories ne changent que via seed/déploiement ; un déploiement renouvelle le cache. Tout seed exécuté sur la DB de production DOIT être suivi d'un redéploiement, sinon la homepage, la boutique, `/boutique/[slug]` et l'aperçu intercepté restent obsolètes jusqu'à la revalidation `max` (30 j). Le tag `categories` est porté par `getHomeCategories` (`/`), `getShopData` (`/boutique`), `getProductBySlug` (`/boutique/[slug]`) ET `getProductPreview` (aperçu intercepté), ces deux dernières renvoyant `categoryLabel` : la règle couvre ces pages. Si une mutation runtime apparaît, ajouter une règle sur `categories` |
| Changement de produit / image de produit (Product / Media) via seed ou Prisma Studio | Aucun : seed ou déploiement, pas de mutation produit dans l'application | aucun | aucune invalidation runtime | Décision utilisateur 2026-11-21 (étendue à `/boutique/[slug]` et à l'aperçu intercepté `/boutique/@modal/(.)[slug]`) | Les produits et leurs images ne changent que via seed/déploiement, comme les catégories. Tout seed exécuté sur la DB de production DOIT être suivi d'un redéploiement, sinon `/boutique`, `/boutique/[slug]` et l'aperçu restent obsolètes jusqu'à la revalidation `max` (30 j). Un produit ajouté après le build est rendu à la demande puis mis en cache (voir carte des pages). Si une mutation runtime apparaît (ajout/suppression : `products` ; modification : `products:<slug>`, porté par `getProductBySlug` et `getProductPreview`), ajouter une règle |
| Création d'un avis (Review) | `submitReview` (`src/features/reviews/actions/submit-review.ts`, après `createReview` réussi, à la place du `// TODO(cache)`) | `reviews:<productSlug>` | `updateTag("reviews:<productSlug>")` | Branché (2026-11-23, validé par server-reviewer) | Modification du contenu d'une unité : tag le plus étroit (seul ce produit change, `reviews` entier non visé). Immédiate : l'auteur doit voir son avis tout de suite (`updateTag` est réservé aux Server Actions, ce qui est le cas). `productSlug` est celui validé par le schéma Zod et confirmé existant par `createReview` |
| Suppression / modération d'un avis hors application (Prisma Studio) | Aucun : pas d'action d'administration des avis dans l'application | `reviews:<slug>` (future action d'administration uniquement) | Redéploiement ; future action d'administration : `updateTag("reviews:<slug>")` | REPORTÉ (décision utilisateur 2026-11-23) | Sans action applicative, rien ne peut appeler `updateTag` : l'entrée `reviews:<slug>` reste en cache (`max`, 30 j) jusqu'au redéploiement. Si une action d'administration est créée, elle invalide l'unité du produit concerné (tag le plus étroit, l'administrateur voit son écriture). `reviews` (groupe) n'est visé par aucun événement : aucune lecture ne liste les avis de plusieurs produits |

## Carte des pages

| Route | Coquille statique | Parties dynamiques | Frontière Suspense | Raison |
|---|---|---|---|---|
| `/` | Page entière (statique, ○ au build) | Aucune | Aucune | Données DB en cache (`max`), reste en assets statiques ; aucune lecture de cookies, en-têtes ou paramètres |
| `/contact` | Page entière (statique, placeholder) | Aucune | Aucune | Aucune donnée, aucune lecture de cookies, en-têtes ou paramètres |
| `/quiz` | Page entière (statique, placeholder) | Aucune | Aucune | Aucune donnée, aucune lecture de cookies, en-têtes ou paramètres |
| `/boutique` | Page entière : en-tête, filtre et sections produit (données `getShopData` en cache `max`) | `CategoryScrollSync` (client, ne rend rien) : lit `useSearchParams` | `<Suspense fallback={null}>` dans `ShopCatalog` (déjà en place) | Aucune donnée dynamique côté serveur : pas de cookies, en-têtes, session ni `searchParams` serveur. Les sections produit (Server Components) sont hors de la frontière. pas d'`instant = false` (inutile, donnée cachée) |
| `/boutique/[slug]` | Prérendue au build pour chaque slug de `getProductSlugs` (`generateStaticParams`) : tout le contenu produit, avis, suggestions (toutes données en cache `max`) | Aucune lecture dynamique côté serveur. `SiteChrome` (`usePathname`) est un composant client rendu sur route statique dont le chemin est connu via les params | Aucune (aucun fallback défini dans `design/units/productPage/components.md`, aucune frontière nécessaire) | `generateMetadata` et la page appellent `getProductBySlug` : le cache dédoublonne. Slug non listé au build : aucune coquille statique, le premier rendu est bloquant (rendu à la demande), puis la page devient une entrée ISR mise en cache ; `notFound()` si le produit n'existe pas. Ce comportement vient de `partialPrefetching: false` (défini explicitement par l'utilisateur dans `next.config.ts`, 2026-11-23). Mocks `power-pops` : replis purs en couche app, non cachés |
| `/boutique/@modal/(.)[slug]` (route interceptée) | Prérendue pour chaque slug (`generateStaticParams`) : aperçu produit + résumé d'avis (cache `max`) | Aucune | Aucune | Même logique, y compris pour un slug non listé au build (premier rendu bloquant, puis entrée ISR). `/boutique` (layout) ne lit rien de dynamique : `children` + `modal` sont composés sans accès aux params. Preuve (`pnpm build`, 2026-11-23) : `/boutique/(.)[slug]` et `/boutique/[slug]` → `○ /boutique/chickly 30d 1y`, `○ /boutique/crunchies 30d 1y` … `◐ [+8 more paths]` (10 slugs du seed) ; repli `◐ /boutique/[slug]` (coquille partielle pour les slugs non listés) |

## Profils personnalisés

Aucun. Tous les profils utilisés sont intégrés à Next.js (`max`). Les avis utilisent aussi `max` : l'invalidation `updateTag` à la création rend un profil court inutile.

## Historique

- 2026-11-17 — Mode 0 : création de `docs/cache.md` ; `cacheComponents: true` vérifié, non modifié.
- 2026-11-17 — Taxonomie créée : layers `catalog` et `distribution`, groups `catalog:categories` et `distribution:distributors`.
- 2026-11-17 — `getHomeCategories` : tag plat `categories` remplacé par `catalog`, `catalog:categories` ; profil `max` conservé.
- 2026-11-17 — `getPartners` : tag plat `partners` remplacé par `distribution`, `distribution:distributors` ; profil `max` conservé.
- 2026-11-17 — Règles d'invalidation documentées : création de partenaire (en attente de branchement), modification/suppression (proposition), catégories (aucune invalidation runtime).
- 2026-11-17 — Carte des pages : `/` documentée ; `/boutique` notée non couverte.
- 2026-11-17 — Correction suite au review : `/contact` et `/quiz` ajoutées à la carte des pages (statiques) ; règle explicite « aucun événement global » pour `catalog` et `distribution` ; tags unit précisés « motif réservé » ; règle catégories complétée (seed en production suivi d'un redéploiement) ; profil `default` ajouté aux profils intégrés.
- 2026-11-17 — Règle modification/suppression de partenaire validée par l'utilisateur : passe de PROPOSITION à EN ATTENTE DE BRANCHEMENT (`revalidateTag("distribution:distributors", "max")`).
- 2026-11-18 — Conventions révisées (décision utilisateur) : trio `"use cache"` + `cacheLife` + `cacheTag` obligatoire ; taxonomie à 2 niveaux par défaut (group, unité `group:<slug>`, slug préféré à l'id) ; layer optionnel, tag autonome ajouté seulement sur besoin réel.
- 2026-11-18 — Layers `catalog` et `distribution` supprimés (aucun événement ne les visait). `getHomeCategories` : `catalog`, `catalog:categories` → `categories`. `getPartners` : `distribution`, `distribution:distributors` → `distributors`. Règles d'invalidation partenaires : `revalidateTag("distributors", "max")`. Ligne « changement global de couche » retirée.
- 2026-11-21 — Mode A boutique : group `products` ajouté à la taxonomie (unité `products:<slug>` en motif réservé, pas de layer). Media sans groupe propre (porté par son entité propriétaire).
- 2026-11-21 — `getShopData` mise en cache : `"use cache"` + `cacheLife("max")` + `cacheTag("categories", "products")`. Requête, types et mapping inchangés.
- 2026-11-21 — Règle ajoutée : changement produit/média de la boutique = aucune invalidation runtime, seed + redéploiement (décision utilisateur). Règle catégories étendue à `/boutique` (tag `categories` partagé avec `getHomeCategories`).
- 2026-11-21 — Carte des pages : `/boutique` documentée (statique ; `CategoryScrollSync` sous Suspense existant). `export const instant = false` absent de `page.tsx` à l'état courant, rien à retirer.
- 2026-11-22 — Réorganisation de la couche data par domaine (aucun changement de cache) : `src/data/homepage.ts` éclaté en `catalog/categories.ts`, `brand/hero.ts`, `brand/gallery.ts`, `partners/distributors.ts` (+ helpers image partagés `src/data/media.ts`) ; `src/data/shop.ts` → `src/data/catalog/shop.ts`. Agrégateur `getHomepageData` supprimé : `src/app/page.tsx` appelle directement les fonctions. Directives, tags et profils inchangés.
- 2026-11-22 — `/boutique` : `ShopPageContent` supprimé, `src/app/boutique/page.tsx` appelle `getShopData` et compose directement. Aucun changement de cache.
- 2026-11-23 — Mode A page produit : group `reviews` ajouté (unité `reviews:<productSlug>`, pas de layer). Unité `products:<slug>` désormais portée par `getProductBySlug` et `getProductPreview`.
- 2026-11-23 — Mise en cache (`"use cache"` + `cacheLife("max")` + `cacheTag`) : `getProductBySlug`, `getProductPreview` (`products`, `products:<slug>`), `getSuggestedProducts`, `getProductSlugs` (`products`), `getReviewSummary`, `getProductReviews` (`reviews`, `reviews:<productSlug>`). `createReview` non caché. Requêtes, types et mapping inchangés.
- 2026-11-23 — Règles ajoutées : création d'avis = `updateTag("reviews:<productSlug>")` [À BRANCHER dans `submitReview`] ; produits via seed = aucune invalidation runtime.
- 2026-11-23 — Carte des pages : `/boutique/[slug]` et `/boutique/@modal/(.)[slug]` documentées. Aucune frontière Suspense posée (aucun fallback défini dans `design/units/productPage/components.md`).
- 2026-11-23 — Correctif après `cache-reviewer` (documentation seule, code inchangé) : règle de modération d'avis hors application ajoutée (défaut à confirmer) et raison pour laquelle `reviews` n'est visé par aucun événement ; exception `categorySlug` documentée pour `getProductBySlug` et `getProductPreview` ; phrase « l'ajout d'un produit invalide `products` » corrigée (seed + redéploiement, coût des slugs inventés noté) ; règles produit en double fusionnées en une seule (étendue à `/boutique/[slug]` et à l'aperçu) ; carte des pages complétée pour un slug non listé au build (`partialPrefetching` non défini).
- 2026-11-23 — Règle « création d'avis » branchée dans `submitReview` (`updateTag("reviews:<productSlug>")` après création réussie uniquement) ; preuve de prérendu collée dans la carte des pages.
- 2026-11-23 — [OPTIMISATION] acceptée : `getProductBySlug` et `getProductPreview` passent en durée de vie conditionnelle (`cacheLife("minutes")` si slug inconnu, `max` sinon). Aperçu : `getReviewSummary` lu seulement après vérification du produit. `partialPrefetching: false` défini explicitement (utilisateur). Modération des avis hors application : reportée.
- 2026-12-12 — Ajout de `Category.label` : `getProductBySlug` et `getProductPreview` renvoient `categoryLabel` (lu dans `Category`) ; tag `categories` ajouté à leur chaîne (`products`, `products:<slug>`, `categories`). L'exception « `categorySlug` sans tag `categories`, libellé issu de `category-labels.ts` » (2026-11-23) est supprimée de la carte : le fichier n'existe plus, le libellé vient de la base. `getShopData` (`ShopCategory.label`) porte déjà `categories` : inchangé. Taxonomie (`categories`) et règle « changement de catégorie » mises à jour. Aucune règle d'invalidation d'exécution ajoutée : les catégories ne changent que par seed + redéploiement. Profils et `select` inchangés.
- 2026-12-12 — Précision sur l'entrée précédente, qui se trompe sur « `select` inchangés » : les `select` ont été étendus hors périmètre cache par l'extension de schéma (`categorie: { select: { slug, label } }` dans `src/data/product/products.ts` pour `getProductBySlug` / `getProductPreview`, `label` dans `CATEGORY_WITH_PRODUCTS_SELECT` de `src/data/catalog/shop.ts`). Côté cache, seule la chaîne de tags a changé ; les profils sont inchangés.
