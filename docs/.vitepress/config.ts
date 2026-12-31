import { defineConfig } from 'vitepress'
import { classes } from './classes'

const base = '/DofusUHC-doc/'
const icone = (image: string, texte: string) => `<img class="puce" src="${base}img/${image}.png" alt="">${texte}`

const emoji = (signe: string, texte: string) => `<span class="puce">${signe}</span>${texte}`

export default defineConfig({
  base,
  lang: 'fr-FR',
  title: 'Monde des Douze',
  description: 'La documentation du mode UHC Dofus : classes, Dofus, boss, kamas et règles.',
  appearance: 'dark',
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: `${base}img/dofus/emeraude.png` }]],
  themeConfig: {
    logo: '/img/dofus/emeraude.png',
    nav: [
      { text: 'Accueil', link: '/' },
      { text: 'Le mode', link: '/presentation', activeMatch: '^/(presentation|rejoindre|pack|vocal|deroulement|regles|mecaniques|commandes)' },
      { text: 'Classes', link: '/classes/', activeMatch: '^/classes/' },
      { text: 'Dofus et boss', link: '/dofus', activeMatch: '^/(dofus|rituel|boss|monstres)' },
      { text: "Guide de l'host", link: '/host' }
    ],
    sidebar: [
      {
        text: 'Monde des Douze',
        items: [
          { text: emoji('🐾', 'Présentation'), link: '/presentation' },
          { text: emoji('🚪', 'Rejoindre une partie'), link: '/rejoindre' },
          { text: emoji('🎨', 'Pack de textures'), link: '/pack-de-textures' },
          { text: emoji('🎙️', 'Vocal Mumble'), link: '/vocal' },
          { text: emoji('⏳', "Déroulement d'une partie"), link: '/deroulement' },
          { text: emoji('📜', 'Règles et limites'), link: '/regles' },
          { text: emoji('⚔️', 'Mécaniques de combat'), link: '/mecaniques' },
          { text: emoji('⌨️', 'Commandes'), link: '/commandes' },
          { text: emoji('❓', 'Questions fréquentes'), link: '/faq' }
        ]
      },
      {
        text: 'Objectifs',
        items: [
          { text: icone('dofus/emeraude', 'Les 6 Dofus'), link: '/dofus' },
          { text: emoji('🔮', 'Le Rituel'), link: '/rituel' },
          {
            text: icone('boss/bouftou-royal', 'Les boss'),
            link: '/boss/',
            collapsed: true,
            items: [
              { text: 'Bouftou Royal', link: '/boss/bouftou-royal' },
              { text: 'Chêne Mou', link: '/boss/chene-mou' },
              { text: 'Dragon Cochon', link: '/boss/dragon-cochon' },
              { text: 'Tournesol Affamé', link: '/boss/tournesol-affame' },
              { text: 'Ogrest', link: '/boss/ogrest' }
            ]
          },
          { text: icone('monstres/tofu', 'Les monstres'), link: '/monstres' }
        ]
      },
      {
        text: 'Économie',
        items: [
          { text: icone('objets/kamas', 'Kamas et marchands'), link: '/economie' },
          { text: icone('objets/havre-sac', 'Havre-Sac'), link: '/havre-sac' }
        ]
      },
      {
        text: 'Classes',
        items: [
          { text: emoji('📋', 'Les 20 classes'), link: '/classes/' },
          ...classes.map(([slug, nom]) => ({ text: icone(`classes/${slug}`, nom), link: `/classes/${slug}` }))
        ]
      },
      { text: 'Host', items: [{ text: emoji('🛠️', "Guide de l'host"), link: '/host' }] }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
          modal: {
            displayDetails: 'Afficher le détail',
            resetButtonTitle: 'Effacer',
            backButtonTitle: 'Fermer',
            noResultsText: 'Aucun résultat pour',
            footer: { selectText: 'ouvrir', navigateText: 'naviguer', closeText: 'fermer' }
          }
        },
        // « feca » trouve « Féca », et « coeur » trouve « cœur ».
        miniSearch: {
          options: {
            processTerm: (term: string) => term.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          }
        }
      }
    },
    outline: { label: 'Sur cette page', level: [2, 3] },
    docFooter: { prev: 'Page précédente', next: 'Page suivante' },
    darkModeSwitchLabel: 'Apparence',
    lightModeSwitchTitle: 'Passer en thème clair',
    darkModeSwitchTitle: 'Passer en thème sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Haut de page',
    skipToContentLabel: 'Aller au contenu',
    notFound: { title: 'Page introuvable', quote: "Cette page n'existe pas, ou elle a changé d'adresse.", linkText: "Retour à l'accueil", linkLabel: "Retour à l'accueil" },
    footer: { message: "Projet de fans, sans lien avec Ankama ni Mojang. Dofus est une marque d'Ankama." }
  }
})
