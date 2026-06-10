import { useEffect, useRef } from 'react';
import { I18nProvider } from './i18n';
import { ThemeProvider, useTheme } from './theme';
import { Toolbar } from './components/layout/Toolbar';
import { MainLayout } from './components/layout/MainLayout';
import { Palette } from './components/palette/Palette';
import { CanvasArea } from './components/canvas/CanvasArea';
import { PropertiesPanel } from './components/properties/PropertiesPanel';
import { LayerPanel } from './components/layout/LayerPanel';
import { OutputPanel } from './components/output/OutputPanel';
import { useKeyboard } from './hooks/useKeyboard';
import { useAutoSave } from './hooks/useAutoSave';

function AppInner() {
  const { theme } = useTheme();
  const appRef = useRef<HTMLDivElement>(null);
  useKeyboard(appRef);
  const { load } = useAutoSave();
  useEffect(() => { load(); }, [load]);

  return (
    <div ref={appRef} className={`h-screen w-screen flex flex-col overflow-hidden ${theme === 'light' ? 'theme-light' : ''}`} tabIndex={0}>
      <div className="flex flex-col flex-1 overflow-hidden bg-gray-950 text-gray-100">
        <Toolbar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <MainLayout>
            <Palette />
            <CanvasArea />
            <div className="flex flex-col h-full overflow-hidden">
              <div className="flex-1 overflow-y-auto">
                <PropertiesPanel />
              </div>
              <div className="border-t border-gray-700 overflow-y-auto">
                <LayerPanel />
              </div>
            </div>
          </MainLayout>
          <OutputPanel />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <AppInner />
      </ThemeProvider>
    </I18nProvider>
  )
}

export default App
