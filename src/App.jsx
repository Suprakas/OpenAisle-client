import { RouterProvider } from 'react-router/dom';
import Providers from '@/app/Providers';
import { router } from '@/app/router';

const App = () => (
  <Providers>
    <RouterProvider router={router} />
  </Providers>
);

export default App;
