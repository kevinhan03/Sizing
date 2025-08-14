import styled from 'styled-components';
import {
  RouterProvider,
  Outlet,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from 'react-router-dom';
import  useAuth   from './pages/AuthPages/Auth';
import  { AuthProvider } from './pages/AuthPages/Auth';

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



import { createGlobalStyle } from 'styled-components';
import reset from 'styled-reset';

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  font-size: 1.1rem;
  color: #666;
`;

const GlobalStyles = createGlobalStyle`
  ${reset};
  * {
    box-sizing: border-box;
  }
  body {
    background-color: white;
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
  const { isLoggedIn, loading } = useAuth();  
  // firebase 인증 상태 확인 중일 때
  if (loading) {
    return (
      <LoadingContainer>
        <div>인증 상태를 확인하는 중...</div>
      </LoadingContainer>
    );
  }

    // 로그인되지 않은 상태
    if (!isLoggedIn) {
      return <Navigate to="/login" replace />;

    }
    // 로그인된 상태
    return <Outlet />;
  };

  const PublicOnlyLayout = () => {
    const { isLoggedIn, loading } = useAuth();

    if (loading) {
      return <div>로딩 중...</div>;
    }
    if (isLoggedIn) {
      return <Navigate to="/" replace />; // 로그인된 사용자는 메인으로
    }
    return <Outlet />; // 로그인되지 않은 사용자는 자식 컴포넌트 렌더링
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

      {/* 인증 관련 경로 */}
      <Route element={<MainLayout />}>
        <Route element={<PublicOnlyLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Route>
      
    </Route>
  )
)

function App() {
  return (
    <AuthProvider>
      <GlobalStyles />
      <RouterProvider router = {router} />
    </AuthProvider>
  )
}

export default App
