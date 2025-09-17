import Header from './header'
import SideBar from './sideBar'
import styles from './index.module.scss'

const layout = () => {
  return (
    <div className={styles.container}>
      <Header />
      <SideBar />
      <div id="main" style={{ height: '100%', width: '100%' }}></div>,
    </div>
  )
}

export default layout
