import {
  RouterProvider,
  Outlet,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

{/* components */}
import  Header  from './components/Header';
import  Footer  from './components/Footer';
{/* pages */}
import MainHomePage from './pages/MainHomePage';
import SearchPage from './pages/SearchPage';
import ProductDetailPage from './pages/ProductDetailPage';
import MyPage from './pages/MyPage';
import AddProductPage from './pages/AddProductPage';
import LikedProductPage from './pages/LikedProductPage';
{/* Auth Pages */}
import LoginPage from './pages/AuthPages/LoginPage';
import SignUpPage from './pages/AuthPages/SignUpPage';


import { createGlobalStyle } from 'styled-components';
import reset from 'styled-reset';

const GlobalStyles = createGlobalStyle`
  ${reset};
  * {
    box-sizing: border-box;
  }
  body {
    background-color: #f0f0f0;
    text-color: black;

  }
`;
const MainLayout = () => (
  <>
    <Header /> {/* 로그인 상태에 따라 버튼 변경 */}
    <Outlet />
    <Footer />
  </>
);

const ProtectedLayout = () => {
  const { isLoggedIn } = useAuth();  {/* firebase 연동에 따라 useAuth가 아닌 다른거로 변경 가능 */}
  return (
    isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />
  )

};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      {/* 비로그인 사용자도 접속가능한 경로 (헤더포함) */}
      <Route element={<MainLayout />}>
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
      </Route>

      {/* 로그인 사용자만 접속가능한 경로 (헤더포함) */}
      <Route element={<MainLayout />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<MainHomePage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/liked-product" element={<LikedProductPage />} />
        </Route>
      </Route>

      {/* 인증 관련 경로로 */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/singup" element={<SignUpPage />} />
    </Route>
  )
)

function App() {
  return (
    <>
      <GlobalStyles />
      <RouterProvider router = {router} />
    </>
  )
}

export default App
