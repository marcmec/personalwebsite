import { defineConfig, devices } from '@playwright/test'

const PORT = 3210

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  // Sem placa de vídeo, o WebGL roda na CPU: mais de 2 navegadores juntos travam a máquina.
  workers: 2,
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Usa o Chrome já instalado, sem baixar outro navegador.
    channel: 'chrome',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  // Testa o build de produção, que é o que vai ao ar. Rode `npm run build` antes.
  webServer: { command: `npm start -- -p ${PORT}`, port: PORT },
})
