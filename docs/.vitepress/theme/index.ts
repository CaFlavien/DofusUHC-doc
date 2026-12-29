import DefaultTheme from 'vitepress/theme'
import Grille from './components/Grille.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Grille', Grille)
  }
}
