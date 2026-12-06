import { defineComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
// 样式按区域拆分，import 顺序即层叠顺序，勿调整：
// responsive.css 必须最后，才能覆盖前面各段并在窄屏/减动效时生效。
import './base.css'
import './chrome.css'
import './doc.css'
import './home.css'
import './evidence.css'
import './lightbox.css'
import './responsive.css'
import EvidenceGallery from './EvidenceGallery.vue'
import EvidenceLightbox from './EvidenceLightbox.vue'
import EvidenceImage from './EvidenceImage.vue'
import EvidenceCount from './EvidenceCount.vue'
import ArchiveHome from './ArchiveHome.vue'
import ReadingProgress from './ReadingProgress.vue'

const Layout = defineComponent({
  setup() {
    return () => h(DefaultTheme.Layout, null, {
      'layout-top': () => h(ReadingProgress),
      'layout-bottom': () => h(EvidenceLightbox)
    })
  }
})

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('EvidenceGallery', EvidenceGallery)
    app.component('EvidenceImage', EvidenceImage)
    app.component('EvidenceCount', EvidenceCount)
    app.component('ArchiveHome', ArchiveHome)
  }
}
