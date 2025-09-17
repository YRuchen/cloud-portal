import { registerMicroApps, start as startQiankun } from 'qiankun'
import { microAppConfigs } from '~/qiankun/constants'

export const usePortal = () => {
  const start = () => {
    registerMicroApps(microAppConfigs)
    startQiankun()
  }
  return { start }
}
