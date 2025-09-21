import { ref } from 'vue'
import { initGlobalState, registerMicroApps, start as startQiankun } from 'qiankun'
import MicroApp from './microApp'
import { MICRO_APP_CONTAINER_KEY, MICRO_APP_PATH_MATCH } from './constants'

import type { App } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import type { ICommonObj } from '../interfaces'
import type { IRouteRecordRaw } from '../interfaces'
import type { 
  IStartParams, 
  IUseMasterRes, 
  IRoutes, 
  IRouterConfig,
  IMicroAppConfig,
} from './interfaces'

export { default as MicroApp } from './microApp'
/** 初始化基座 */
export const useMaster = (): IUseMasterRes => {
  /** 全局数据的操作集 */
  const actions = ref<ICommonObj>({})
  /** 子应用路由配置表 */
  const microAppRoutes = ref<IRoutes[]>([])
  /** 生成子应用占位路由 */
  const generateMicroAppRoutes = (
    routes: IRouteRecordRaw[] = [],
  ) => {
    routes.forEach(v => {
      if (v.microApp) {
        // TODO: 加入路由是否匹配的校验
        v.component = MicroApp
        v.path = `${v.path}${MICRO_APP_PATH_MATCH}`
      }
      v.children && generateMicroAppRoutes(v.children)
    })
  }
  /** 向基座路由表注入子应用占位路由 */
  const injectMicroAppRoutes = (routerConfig: IRouterConfig) => {
    generateMicroAppRoutes(routerConfig.basicRoutes)
    return async (app: App) => {
      const router = routerConfig.createRouter({
        history: routerConfig.createWebHistory(import.meta.env.BASE_URL),
        routes: routerConfig.basicRoutes as RouteRecordRaw[],
      })
      app.use(router)
    }
  }
  // 生成子应用配置表
  const generateMicroApps = (microAppConfigs: IMicroAppConfig[] = []) => microAppConfigs.map(v => ({ ...v, container: `#${MICRO_APP_CONTAINER_KEY}` }))
  /** 注册子应用 */
  const start = async ({
    microAppConfigs = [],
    initialGlobalState,
    routerConfig,
    initApp,
  }: IStartParams) => {
    actions.value = initGlobalState(initialGlobalState)
    const result = generateMicroApps(microAppConfigs)
    const registerRouter = injectMicroAppRoutes(routerConfig)
    await initApp(registerRouter)
    registerMicroApps(result)
    startQiankun()
  }
  return {
    start,
    actions,
    microAppRoutes,
  }
}
