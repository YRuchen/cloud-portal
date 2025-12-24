/**
 * 根据浏览器URL动态获取API地址
 * 避免打包后部署到不同域名时的跨域问题
 */
function getApiBaseUrl(): string {
  // 开发环境（npm run dev）：优先使用环境变量
  if (import.meta.env.DEV && import.meta.env.VITE_APP_BASE_API) {
    return import.meta.env.VITE_APP_BASE_API;
  }
  
  // 非开发环境（build:test、build:prod等）：根据浏览器URL动态获取
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  // 兜底：使用环境变量或空字符串
  return import.meta.env.VITE_APP_BASE_API || '';
}

/**
 * 根据浏览器URL动态获取用户API地址
 */
function getUserApiBaseUrl(): string {
  // 开发环境（npm run dev）：优先使用环境变量
  if (import.meta.env.DEV && import.meta.env.VITE_APP_USER_API) {
    return import.meta.env.VITE_APP_USER_API;
  }
  
  // 非开发环境（build:test、build:prod等）：根据浏览器URL动态获取
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  // 兜底：使用环境变量或空字符串
  return import.meta.env.VITE_APP_USER_API || '';
}

export const PROXY = {
  API: getApiBaseUrl(),
  USER: getUserApiBaseUrl(),
};
