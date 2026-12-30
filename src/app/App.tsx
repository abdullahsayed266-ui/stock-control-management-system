import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@/hooks/useTheme'
import { AppShell } from '@/components/layout/AppShell'
import { DashboardPage } from '@/pages/DashboardPage'
import { ModuleBlueprintPage } from '@/pages/ModuleBlueprintPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { MODULE_BLUEPRINTS } from '@/config/moduleBlueprints'

export function App() {
  const blueprintRoutes = Object.values(MODULE_BLUEPRINTS)

  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            {blueprintRoutes.map((blueprint) => (
              <Route
                key={blueprint.path}
                path={blueprint.path}
                element={<ModuleBlueprintPage blueprint={blueprint} />}
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
