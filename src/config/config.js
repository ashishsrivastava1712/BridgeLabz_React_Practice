/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : API Configuration (UC 9)
 * Logic  : Resolves backend API mode ("spring-boot" or "json-server") and
 *          base URLs from Vite environment variables with sensible local defaults.
 */

const activeApiMode = import.meta.env.VITE_API_MODE || 'spring-boot';

const config = {
  apiMode: activeApiMode,
  springBootBaseUrl:
    import.meta.env.VITE_SPRING_BOOT_URL || 'http://localhost:8080/employeepayrollservice',
  jsonServerBaseUrl:
    import.meta.env.VITE_JSON_SERVER_URL || 'http://localhost:3001/',
  get baseUrl() {
    return this.apiMode === 'spring-boot'
      ? this.springBootBaseUrl
      : this.jsonServerBaseUrl;
  },
};

export default config;
