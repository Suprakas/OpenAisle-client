import { Provider as ReduxProvider } from 'react-redux';
import { ToastProvider } from '@/components/ui/Toast';
import { AuthProvider } from '@/features/auth/AuthContext';
import { A11yProvider } from '@/features/accessibility/A11yContext';
import { store as defaultStore } from './store';

// Order matters: A11yProvider reads the logged-in user from AuthProvider.
const Providers = ({ children, store = defaultStore }) => (
  <ReduxProvider store={store}>
    <AuthProvider>
      <A11yProvider>
        <ToastProvider>{children}</ToastProvider>
      </A11yProvider>
    </AuthProvider>
  </ReduxProvider>
);

export default Providers;
