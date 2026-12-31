---
description: Préparer, lancer et gérer une partie du Monde des Douze quand on est host ou co-host.
---

# Guide de l'host

Pour ceux qui organisent la partie : les opérateurs du serveur et leurs co-hosts.

## Avant de lancer

1. **Vérifie la map.** La boussole de ta barre d'objets te téléporte dessus. Si elle ne te plaît pas, la TNT en génère une autre.
2. **Règle la partie** avec le répéteur, ou `/uhc config`.
3. **Choisis si vous utilisez Mumble**, dans le menu des scénarios. Voir [Le vocal Mumble](#le-vocal-mumble).
4. **Demande à chacun s'il a le pack.** Tous doivent voir les icônes en 3D. Sinon : `/dofus pack`.
5. **Attends que les équipes soient faites**, puis `/uhc start`.

::: tip La map doit être prête
Une nouvelle map est générée entièrement avant la partie, pour éviter les ralentissements. Une barre de progression indique où elle en est.
:::

## Les réglages

Dans `/uhc config`, tout est rangé par menu : map, minerais, bordure, partie, équipes, règles, limites de stuff et scénarios.

Pour le mode Dofus, va dans **Scénarios** et fais un **clic droit** sur « Monde des Douze » :

| Réglage | Valeur du serveur | Possible |
|---|---|---|
| Classes proposées | 3 | 1 à 5 |
| Boss par vague | 2 | 1 à 4 |
| Première vague | 35 min | 1 à 180 |
| Temps entre deux vagues | 20 min | 1 à 60 |
| Chaos d'Ogrest | 80 min | 1 à 240 |
| Distance max. du 0 (boss et marchands) | 500 blocs | 50 à 1000 |
| Vie des boss | 100 % | 25 à 400 % |
| Dofus pour le Rituel | 4 | 2 à 6 |
| Durée du Rituel | 5 min | 1 à 15 |
| Marchands | 4 | 1 à 5 |
| Kamas gagnés | 100 % | 25 à 300 % |
| Fermeture des Havre-Sacs | 75 min | 5 à 240 |

Tu peux aussi désactiver des classes une par une, ou couper les boss, les monstres, l'économie ou le Havre-Sac.

::: info À peu de joueurs
Entre 6 et 9 joueurs, baisse la vie des boss à 50 ou 75 % et réduis la taille de la map : les guildes se croiseront plus.
:::

## Le vocal Mumble

Dans `/uhc config`, menu **Scénarios**, clique sur **Vocal Mumble** pour l'activer ou non. Ce choix est gardé dans tes configurations sauvegardées.

- **Activé** : chacun reçoit son lien, les salons changent tout seuls et l'état du vocal s'affiche dans le TAB. Les joueurs trouveront l'aide sur la page [Vocal Mumble](/vocal).
- **Désactivé** : rien n'est demandé aux joueurs, par exemple si vous parlez sur Discord.

Avant de lancer, `/mumble liste` montre à qui il manque quelque chose.

## Commandes

### Gérer la partie

| Commande | Effet |
|---|---|
| `/uhc start` | Lancer la partie |
| `/uhc stop` | L'arrêter |
| `/uhc config` | Menu des réglages |
| `/uhc spec` | Regarder au lieu de jouer |
| `/uhc map` | Visiter la map, ou revenir au lobby |
| `/uhc regen` | Changer de map |
| `/uhc heal` | Soigner tout le monde |
| `/uhc revive <joueur>` | Ressusciter un joueur, avec son stuff |
| `/uhc forcepvp` | Activer le PvP tout de suite |
| `/uhc forceborder` | Lancer la bordure tout de suite |
| `/uhc cohost add <joueur>` | Nommer un co-host (opérateurs seulement) |
| `/uhc cohost remove <joueur>` | Le retirer |

### Configurations

| Commande | Effet |
|---|---|
| `/uhc stuff` | Modifier l'inventaire de départ, en créatif. `/uhc stuff save` ou `cancel` pour finir |
| `/uhc config save <nom>` | Sauvegarder tous les réglages |
| `/uhc config load <nom>` | Les recharger |
| `/uhc config list` | Voir les configurations sauvegardées |
| `/uhc config delete <nom>` | En supprimer une |
| `/uhc reset` | Revenir aux réglages par défaut |

### Vocal Mumble

| Commande | Effet |
|---|---|
| `/mumble liste` | Qui est lié, pas lié ou absent |
| `/mumble qui <lettres>` | Quel joueur se cache derrière un nom, avec ses premières lettres |
| `/mumble mute` | Couper ou non les joueurs pas liés |

### Monde des Douze

| Commande | Effet |
|---|---|
| `/classe set <joueur> <classe>` | Imposer une classe |
| `/classe recharge <joueur>` | Recharger son sort |
| `/kamas give <joueur> <montant>` | Donner des kamas à sa guilde |
| `/dofus suivant` | Faire venir la prochaine vague tout de suite |
| `/dofus boss <nom>` | Faire apparaître un boss à ta place |
| `/dofus give <dofus> [joueur]` | Donner un Dofus |

Noms des boss : `bouftou`, `chene`, `dragon`, `tournesol`, `ogrest`.
Noms des Dofus : `emeraude`, `pourpre`, `turquoise`, `ocre`, `ivoire`, `ebene`.

## En cas de problème

**Un joueur est mort à cause d'un bug.** `/uhc revive <joueur>` : il revient avec ce qui n'a pas été ramassé par d'autres.

**Un joueur a perdu la connexion.** Il a 5 minutes pour revenir, et retrouve sa place et son stuff.

**Une classe pose problème.** `/classe set` pour lui en donner une autre en pleine partie.
