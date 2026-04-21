import { Toaster } from 'sonner';
import { QueryProvider } from './providers/QueryProvider';
import { AppRouter } from './router/AppRouter';
import { SidebarProvider } from '@/components/ui/sidebar';
import { SocketProvider } from './providers/SocketProvider';

function App() {
  return (
    <QueryProvider>
      <SidebarProvider>
        <SocketProvider>
          <AppRouter />
          <Toaster position="top-right" richColors />
        </SocketProvider>
      </SidebarProvider>
    </QueryProvider>
  );
}

export default App;
