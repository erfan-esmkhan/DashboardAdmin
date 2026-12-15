import Home from './page/home/Home';
import NewUser from './page/newUser/newUser';
import UserList from './page/userList/userList';
import Products from './page/Products/products';
import Product from './page/Product/product';
import AdminSection from './page/sections/AdminSection';

const routes = [
  { path: '/', element: <Home /> },
  { path: '/analytics', element: <AdminSection /> },
  { path: '/sales', element: <AdminSection /> },
  { path: '/users', element: <UserList /> },
  { path: '/newuser', element: <NewUser /> },
  { path: '/products', element: <Products /> },
  { path: '/product/:UserID', element: <Product /> },
  { path: '/transactions', element: <AdminSection /> },
  { path: '/reports', element: <AdminSection /> },
  { path: '/messages', element: <AdminSection /> },
  { path: '/feedback', element: <AdminSection /> },
  { path: '/settings', element: <AdminSection /> }
];

export default routes;
