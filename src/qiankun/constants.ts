/** 子应用 */
export enum MicroApp {
  /** 可观测 */
  OBSERVABLE = 'OBSERVABLE',
  /** 证书中心 */
  CERT = 'CERT',
  /** 防火墙 */
  WAF = 'WAF',
}

/** 子应用配置map */
export const microAppConfigs = [
  {
    name: MicroApp.OBSERVABLE,
    entry: import.meta.env.VITE_AVAILABILITY_URL,
    container: '#main',
    activeRule: '/observable',
  },
  {
    name: MicroApp.CERT,
    entry: import.meta.env.VITE_CERT_URL,
    container: '#main',
    activeRule: '/cert',
  },
  {
    name: MicroApp.WAF,
    entry: import.meta.env.VITE_WAF_URL,
    container: '#main',
    activeRule: '/waf',
  },
]
