# Ressources de marque

La référence est la page `charte.html`. Ce fichier ne documente que ce qui ne
se voit pas à l'écran : d'où viennent les fichiers.

## Les SVG sont la source

Les SVG du kit sont écrits à la main. Depuis l'indice C de la charte, le
monogramme `JM` et le mot `PROJECTLAB` sont du **texte**, pas des tracés :
aucune police n'est embarquée, tout suit la pile système.

Conséquence : modifier le dessin du sceau se fait dans les SVG, jamais dans
les PNG.

## Deux sceaux, deux usages

| Fichier | Quand |
|---|---|
| `logo-mark*.svg` | 48 px et au-dessus : le sceau complet, anneau de texte et réseau |
| `logo-mark-small-*.svg` | sous 48 px : anneau unique, monogramme seul |

La variante simplifiée n'existe qu'en encre et en blanc, les deux seules
couleurs où le sceau travaille en petit : en-tête du site et favicon. Elle n'a
pas de déclinaison bleue, parce qu'elle ne sert jamais en grand.

**Les deux doivent bouger ensemble.** Si le monogramme change dans l'un, il
change dans l'autre. C'est le prix d'avoir deux dessins.

## Les PNG sont générés

`favicon-16.png`, `favicon-32.png` et `apple-touch-icon.png` ne sont pas
dessinés. Ce sont des rendus des SVG, servis en repli aux clients qui ne
savent pas afficher une icône SVG.

| Fichier | Source | Fond |
|---|---|---|
| `favicon-16.png` | `logo-mark-small-ink.svg` | transparent |
| `favicon-32.png` | `logo-mark-small-ink.svg` | transparent |
| `apple-touch-icon.png` | `logo-icon-tile.svg`, **coins non arrondis** | bleu plein |
| `og-image.png` | `og-image.svg`, 1200 × 630 | blanc plein |

L'arrondi de l'icône Apple est retiré volontairement : iOS applique son propre
masque, et un arrondi déjà cuit dans l'image laisserait apparaître des coins
clairs sous ce masque.

**À régénérer dès que le sceau change.** Un PNG oublié est un logo qui dit
autre chose que le SVG à côté de lui.

Méthode : rasteriser le SVG à la taille cible dans un navigateur — le même
chemin que celui qu'emprunte le navigateur pour fabriquer une favicon — puis
enregistrer le résultat. Pas d'agrandissement ni de réduction après coup : on
rastérise directement à 16, 32 et 180.

## L'image de partage

`og-image.svg` est la seule pièce du kit qui ne soit pas un logo : c'est la
vignette que Facebook, LinkedIn, WhatsApp ou iMessage affichent quand
quelqu'un colle l'adresse du site. Format imposé par les réseaux : **1200 ×
630**, en PNG — aucun d'eux n'accepte un SVG.

Le sceau y garde sa zone de respiration : rien n'entre à moins d'une hauteur
de « J » autour de lui.

Pour régénérer le PNG après une retouche du SVG, sur macOS :

```bash
# qlmanage rend toujours dans un carré : on étire la zone de dessin en carré
# le temps du rendu, puis on reprend la bande de 630 au milieu. Ce qui
# dépasse est transparent, et le recadrage l'enlève.
sed 's|viewBox="0 0 1200 630" width="1200" height="630"|viewBox="0 -285 1200 1200" width="1200" height="1200"|' \
  brand/og-image.svg > /tmp/og-square.svg
qlmanage -t -s 1200 -o /tmp /tmp/og-square.svg
sips -c 630 1200 /tmp/og-square.svg.png --out brand/og-image.png
```

Contrairement aux favicons, celui-ci a été rasterisé **sur un Mac** : le texte
y est en SF Pro, pas dans le repli décrit ci-dessous.

## La police du rendu

Ces PNG ont été rasterisés sur une machine sans SF Pro. La pile système y
retombe sur Liberation Sans, métriquement identique à Arial, qui est la
dernière police de la pile du logo.

C'est donc exactement ce que voit déjà un visiteur sous Windows, dont le
navigateur ne trouve ni `-apple-system` ni SF Pro. Le repli est cohérent avec
le SVG pour ces visiteurs, et légèrement différent pour ceux sous macOS — qui
reçoivent le SVG, pas le PNG.
