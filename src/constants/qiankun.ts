/** 子应用 */
export enum MicroApp {
  /** 可观测 */
  OBSERVABLE = "OBSERVABLE",
  /** 证书中心 */
  CERT = "CERT",
  /** 防火墙 */
  WAF = "WAF",
  // 控制台
  CONSOLE = "CONSOLE",
  /** 域名防护 */
  DOMAIN = "DOMAIN",
  // 监控告警
  ALERT = "ALERT",
}

/**
 * 根据浏览器URL动态获取子应用的entry URL
 * 避免打包后部署到不同域名时的跨域问题
 */
function getMicroAppEntry(
  envUrl: string | undefined,
  defaultPath: string
): string {
  // 开发环境：优先使用环境变量
  if (import.meta.env.DEV && envUrl) {
    return envUrl;
  }

  // 非开发环境：根据浏览器URL动态获取
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    
    // 如果环境变量是相对路径，拼接当前域名
    if (envUrl && envUrl.startsWith('/')) {
      return `${origin}${envUrl}`;
    }
    
    // 如果环境变量是完整URL，提取路径部分，然后拼接当前域名
    if (envUrl && (envUrl.startsWith('http://') || envUrl.startsWith('https://'))) {
      try {
        const url = new URL(envUrl);
        // 提取路径部分，拼接当前域名
        return `${origin}${url.pathname}`;
      } catch (e) {
        // URL解析失败，使用默认路径
        return `${origin}${defaultPath}`;
      }
    }
    
    // 如果环境变量不存在，使用默认路径
    return `${origin}${defaultPath}`;
  }

  // 兜底：使用环境变量或默认路径
  return envUrl || defaultPath;
}

/** 子应用配置map */
export const getMicroAppConfigs = (env: Record<string, any>) => [
  {
    name: MicroApp.CERT,
    entry: getMicroAppEntry(env?.VITE_CERT_URL, '/app/cert'),
    activeRule: "/app/cert",
  },
  {
    name: MicroApp.WAF,
    entry: getMicroAppEntry(env?.VITE_WAF_URL, '/app/waf'),
    activeRule: "/app/waf",
    // 启用样式隔离
    sandbox: {
      strictStyleIsolation: true, // 样式严格隔离
      experimentalStyleIsolation: true, // 实验性 shadow DOM
    },
  },
  {
    name: MicroApp.CONSOLE,
    entry: getMicroAppEntry(env?.VITE_CONSOLE_URL, '/app/console'),
    activeRule: "/app/console",
    // 启用样式隔离
    sandbox: {
      strictStyleIsolation: true, // 样式严格隔离
      experimentalStyleIsolation: true, // 实验性 shadow DOM
    },
  },
  {
    name: MicroApp.DOMAIN,
    entry: getMicroAppEntry(env?.VITE_DOMAIN_URL, '/domain-shield'),
    activeRule: (location: Location) => {
      // 只匹配 /app/domain-shield 或 /app/domain 开头的路径
      // 注意：不再匹配 /domain-shield，避免与子应用真实路径冲突
      const pathname = location.pathname;
      // 明确排除 /domain-shield 路径，避免刷新页面时直接路由到子应用
      if (pathname.startsWith("/domain-shield")) {
        return false;
      }
      // 只匹配 /app/domain-shield 或 /app/domain 开头的路径
      return (
        pathname.startsWith("/app/domain-shield") ||
        pathname.startsWith("/app/domain")
      );
    },
    // 启用样式隔离
    sandbox: {
      strictStyleIsolation: true, // 样式严格隔离
      experimentalStyleIsolation: true, // 实验性 shadow DOM
    },
  },
  {
    name: MicroApp.ALERT,
    entry: env?.VITE_ALERT_URL,
    activeRule: "/app/alert",
    sandbox: {
      strictStyleIsolation: true,
      experimentalStyleIsolation: true,
    },
  },
];
