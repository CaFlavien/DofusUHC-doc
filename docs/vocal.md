---
description: Installer Mumble, lier son jeu et comprendre le vocal de proximité du Monde des Douze.
---

# Vocal Mumble

Certaines parties se jouent avec un **vocal de proximité** : tu entends les joueurs qui sont près de toi en jeu, et plus ils sont loin, moins tu les entends. Il passe par **Mumble**, un logiciel gratuit.

::: info Pas à toutes les parties
L'host décide d'utiliser Mumble ou non. S'il est actif, tu reçois un lien dans le chat en arrivant sur le serveur. Sinon, tu n'as rien à faire.
:::

## La première fois

### 1. Installer Mumble

Télécharge-le sur [mumble.info](https://www.mumble.info/downloads/), puis ouvre-le une fois pour régler ton micro.

### 2. Activer Mumble Link dans Minecraft

Ce mod envoie ta position à Mumble. Il est déjà dans **Lunar Client** et **Badlion** : cherche « Mumble » dans leurs réglages et active-le.

### 3. Régler Mumble

Dans **Configuration → Paramètres** :

| Page | Réglage |
|---|---|
| **Plugins** | Coche « Lier au jeu et transmettre la position », et laisse « Link » activé |
| **Sortie audio** | Active l'audio positionnel et « Casque audio » |
| **Sortie audio** | Distance minimale 1 m, distance maximale 50 m, volume minimum 0 % |

## Rejoindre le vocal

1. Sur le serveur, tape `/mumble`.
2. Clique sur **[Rejoindre le vocal]** et accepte d'ouvrir le lien.
3. Une page web s'ouvre et lance Mumble. Accepte le certificat s'il est demandé.

Tu arrives dans le salon **Lobby**. Ensuite, tu changes de salon tout seul.

::: warning Passe toujours par `/mumble`
C'est ce lien qui dit au serveur qui tu es. Si tu entres dans Mumble autrement, tu restes au Lobby. Il est à toi : ne le partage pas.
:::

## Pendant la partie

| Tu es | Tu entends | Qui t'entend |
|---|---|---|
| **En vie** | Les joueurs en vie proches de toi | Les joueurs en vie et les spectateurs proches de toi |
| **Mort ou spectateur** | Les joueurs en vie et les spectateurs proches de toi | Les spectateurs proches de toi |

::: danger La proximité vaut pour tout le monde
Un ennemi proche t'entend, et un allié trop loin ne t'entend plus. Pour parler à ta guilde sans être entendu, écris `@message` dans le chat.
:::

### Les pseudos sont cachés

En partie, les noms dans Mumble sont remplacés par des lettres au hasard, qui changent toutes les 5 minutes. Tu ne peux donc pas voir qui parle avec qui. Les vrais pseudos reviennent au Lobby et chez les spectateurs.

### Si ton jeu n'est pas lié

Sans Mumble Link, tu entendrais toute la partie. Ton micro et ton son sont donc **coupés** au bout de quelques secondes, et reviennent dès que ton jeu est lié.

## Les symboles du TAB

Un symbole devant chaque pseudo montre l'état de son vocal :

| Symbole | État |
|---|---|
| <span style="color:#3fae3f">⚲</span> vert | Lié, tout va bien |
| <span style="color:#e05252"><s>⚲</s></span> rouge barré | Micro coupé |
| <span style="color:#e05252"><s>☊</s></span> rouge barré | Casque coupé |
| <span style="color:#e0962e">⚠</span> orange | Connecté à Mumble, mais pas lié au jeu |
| <span style="color:#8a8a8a">✖</span> gris | Pas dans le vocal |

## Ça ne marche pas

**Je suis affiché en orange dans le TAB.** Ton jeu n'est pas lié. Vérifie que Mumble Link est activé dans ton client, puis la page Plugins de Mumble.

**Je reste au Lobby alors que la partie a commencé.** Quitte Mumble et reviens avec `/mumble`.

**Mumble ne s'ouvre pas.** Installe-le d'abord, puis clique sur le bouton de la page web.

**Le serveur a redémarré.** Refais `/mumble`, même si tu es encore connecté au vocal.
