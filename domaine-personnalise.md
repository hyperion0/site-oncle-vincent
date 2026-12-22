# Configurer un nom de domaine sur GitHub Pages

Le site est disponible sur [hyperion0.github.io/site-oncle-vincent](https://hyperion0.github.io/site-oncle-vincent/). Pour le tester sans interrompre le site actuel, commencez par `new.vincentbressac.com`. Si vous êtes prêt à remplacer l’ancien site, passez directement à l’étape 2 après les préparatifs.

## Avant de commencer

- Ouvrez les [paramètres GitHub Pages du dépôt](https://github.com/hyperion0/site-oncle-vincent/settings/pages) et la zone DNS du domaine chez EvxOnline. Les enregistrements DNS indiquent aux navigateurs et aux serveurs de messagerie où se connecter.
- Exportez la zone DNS ou faites une capture des enregistrements actuels. Conservez cette sauvegarde en privé pour pouvoir revenir en arrière.
- **Préservez la messagerie.** Lors de la rédaction, le site et `mail.vincentbressac.com` partageaient l’adresse `51.159.15.119`. L’enregistrement MX dirige les courriels vers ce serveur. Laissez les entrées `mail`, MX et TXT intactes. Avant de résilier l’ancien hébergement, vérifiez auprès du prestataire que la messagerie et la gestion DNS resteront actives.

## 1. Tester le site sur un sous-domaine (facultatif)

1. Dans **Settings → Pages → Custom domain**, saisissez `new.vincentbressac.com` et cliquez sur **Save**.
2. Chez EvxOnline, ajoutez un enregistrement de type `CNAME`, de nom `new` et de cible `hyperion0.github.io`. Saisissez uniquement le nom d’hôte, sans `https://` ni chemin.
3. Suivez l’étape 3 pour vérifier le site de test. Les adresses `vincentbressac.com` et `www.vincentbressac.com` continuent de desservir l’ancien site.

## 2. Basculer le domaine principal

1. Si vous avez effectué le test, supprimez le CNAME `new` avant de retirer le sous-domaine des paramètres GitHub Pages.
2. Dans **Settings → Pages → Custom domain**, saisissez `vincentbressac.com` et cliquez sur **Save**. Ce dépôt utilise GitHub Actions. Aucun fichier `CNAME` à ajouter au dépôt.
3. Dans la zone DNS, remplacez l’ancien enregistrement A du domaine principal par les quatre entrées A ci-dessous. Remplacez aussi l’ancienne entrée A de `www` par le CNAME indiqué. Le signe `@` désigne le domaine principal. Certains formulaires utilisent un champ vide à sa place.

| Type | Nom | Cible |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `hyperion0.github.io` |

**Pour utiliser un autre domaine**, enregistrez-le auprès du prestataire de votre choix, puis appliquez cette étape à son nom et à sa zone DNS. Les cibles du tableau restent identiques.

## 3. Activer HTTPS et vérifier le résultat

1. Attendez que GitHub Pages valide les DNS, puis cochez **Enforce HTTPS**. Cette option peut prendre jusqu’à 24 heures pour apparaître.
2. Ouvrez l’adresse de test ou, après la bascule, [vincentbressac.com](https://vincentbressac.com/) et [www.vincentbressac.com](https://www.vincentbressac.com/). Vérifiez que le navigateur affiche le nouveau site en HTTPS sans alerte.
3. Testez le menu, un téléchargement PDF et une vidéo. Après la bascule, vérifiez aussi l’envoi et la réception des courriels du domaine.

## Revenir à l’ancien site

Si nécessaire, restaurez les entrées DNS sauvegardées pour `@` et `www`. Attendez que les deux adresses pointent de nouveau vers l’ancien hébergement avant de retirer le domaine personnalisé de GitHub Pages.

Consultez la [documentation officielle de GitHub Pages](https://docs.github.com/fr/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) pour vérifier les adresses IP et les options IPv6.
