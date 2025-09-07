import { useContext } from 'react'
import styles from './Content.module.css'
import { ThemeContext } from '../ThemeContext'
import { FiSettings } from 'react-icons/fi'
import { RiChat1Line, RiChat3Line } from 'react-icons/ri'

import Card from '../Components/CardTemplate/Card'
import { AiOutlineLike, AiOutlineUsergroupAdd } from 'react-icons/ai'
import { IoCashOutline } from 'react-icons/io5'

import Analytics from '../Components/AnalyticsTemplate/Analytics'

const Content = () => {
  const { DarkTheme } = useContext(ThemeContext)

  return (
    <div className={`${styles.content} ${DarkTheme ? styles.dark : ''}`}>
      
      {/* first header */}
      <div className={`${styles.row} ${styles.header} ${styles.headerFirst}`}>
        <FiSettings className={styles.cog}/>
        <h1 className={styles.txtHead}>Current Notifications</h1>
        <div className={styles.divider}></div>
        <div className={styles.notification}>
          <RiChat1Line />
          <RiChat1Line />
          <RiChat1Line />
          <RiChat1Line />
          <RiChat1Line />
        </div>
      </div>

      {/* second header */}
      <div className={`${styles.row} ${styles.header} ${styles.headerSecond}`}>
        <Card Icon={AiOutlineUsergroupAdd} title='Customers' value='None'/>
        <Card Icon={RiChat3Line} title='Messages' value='+ 0'/>
        <Card Icon={AiOutlineLike} title='likes' value='+ 0'/>
        <Card Icon={IoCashOutline} title='Earnings' value='$ 0.0'/>
      </div>

      <span className={styles.sectionTitle}>Brief Overview</span>

      <div className={`${styles.row} ${styles.square}`}>
        <Analytics chart_i />
      </div>

      <div className={`${styles.row} ${styles.square}`}>
        <Analytics chart_ii />
      </div>

      <div className={`${styles.row} ${styles.square}`}>
        <Analytics chart_iii />
      </div>
    </div>
  )
}

export default Content
