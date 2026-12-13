import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import TrustStats from './components/TrustStats'
import Home from './pages/products/Home'
import Laptops from './pages/products/Laptops'
import Macbooks from './pages/products/Macbooks'
import Printers from './pages/products/Printers'
import CCTV from './pages/products/CCTV'
import ComputerLabSetup from './pages/services/ComputerLabSetup'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Accessories from './pages/products/Accessories'
import CCTVInstallation from './pages/services/CCTVInstallation'
import ComputerRepair from './pages/services/ComputerRepair'
import AccessoriesServices from './pages/services/AccessoriesServices'
import SpecialOffers from "./components/SpecialOffers";
import BlogsPage from "./pages/blog/BlogsPage";
import BlogDetailPage from "./pages/blog/BlogDetailPage";

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function ProductLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Blog Listing Page */}
      <Route
        path="/blogs"
        element={
          <ProductLayout>
            <BlogsPage />
          </ProductLayout>
        }
      />

  {/* Individual Blog Article Page */}
      <Route
        path="/blogs/:slug"
        element={
          <ProductLayout>
            <BlogDetailPage />
          </ProductLayout>
        }
/>
        <Route
          path="/products/laptops"
          element={<ProductLayout><Laptops /></ProductLayout>}
        />

        <Route
          path="/products/macbooks"
          element={<ProductLayout><Macbooks /></ProductLayout>}
        />

        <Route
          path="/products/printers"
          element={<ProductLayout><Printers /></ProductLayout>}
        />

        <Route
          path="/products/cctv"
          element={<ProductLayout><CCTV /></ProductLayout>}
        />
        <Route
          path="/products/computer-accessories"
              element={
            <ProductLayout>
              <Accessories />
            </ProductLayout>
            }
/>
            <Route
              path="/services/computer-lab-setup"
              element={
                <ProductLayout>
                  <ComputerLabSetup />
                </ProductLayout>
            }
          />
          <Route
          path="/services/cctv-installation"
          element={
            <ProductLayout>
              <CCTVInstallation />
            </ProductLayout>
          }
/>
    <Route
    path="/services/computer-repair"
    element={
    <ProductLayout>
      <ComputerRepair />
    </ProductLayout>
       }
/>
        <Route
  path="/services/computer-accessories"
  element={
    <ProductLayout>
      <AccessoriesServices />
    </ProductLayout>
  }
/>
        <Route
          path="*"
          element={
            <ProductLayout>
              <div className="px-4 py-24 text-center">
                <h1 className="text-3xl font-bold text-blue-950">
                  Page not found
                </h1>
                <a href="/" className="mt-5 inline-block text-blue-700 underline">
                  Back to Home
                </a>
              </div>
            </ProductLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}