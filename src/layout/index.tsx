import { defineComponent } from 'vue'
import { RouterView } from 'vue-router'
import Header from './header'
import SideBar from './sideBar'

export default defineComponent({
  name: 'Layout',
  setup() {
    return () => (
      <>
        <Header />
        <SideBar />
        <RouterView />
      </>
    )
  }
})
