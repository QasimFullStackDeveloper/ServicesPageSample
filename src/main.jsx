import './index.css';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import ServicesDetail from './services/ServicesDetail.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <ServicesDetail />,
      },
      // {
      //   path: '/about',
      //   element: <AboutDetail />,
      // },
      // {
      //   path: '/services',
      //   element: <ServicesDetail />,
      // },
      // {
      //   path: '/portfolio',
      //   element: <PortfolioDetail />,
      // },
      // {
      //   path: '/contact',
      //   element: <ContactDetail />,
      // },
      // {
      //   path: '/privacy-policy',
      //   element: <PrivacyAndPolicy />,
      // },
      // {
      //   path: '/terms-and-conditions',
      //   element: <TermAndConditionPage />,
      // },
    ],
  },
]);

const root = createRoot(document.querySelector('#root'));
root.render(<RouterProvider router={router} />);
