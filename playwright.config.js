import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30000,
  // En Actions, un reintento: una prueba que falla y luego pasa se reporta como «flaky» (inestable), no se oculta.
  retries: process.env.CI ? 1 : 0,
  fullyParallel: false,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', trace: 'off', screenshot: 'only-on-failure' },
  webServer: {
    command: 'npm run build:single && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120000,
  },
  // Chrome (escritorio y Android), Firefox y el motor de Safari (WebKit) en
  // escritorio y en iPhone. WebKit se parece a Safari pero no es idéntico: la
  // lista manual de docs/lista-prueba-dispositivos.md cubre el dispositivo real.
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'safari', use: { ...devices['Desktop Safari'] } },
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
  ],
});
