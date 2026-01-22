import { Routes, Route } from "react-router-dom";
import Navbar from './component/Navbar'
import Home from './Pages/Home'
import Footer from './component/Footer'
import Shop from "./Pages/Shop";
import Blog from "./Pages/Blog";
import About from "./Pages/About";
import ProductDetailsPage from "./Pages/ProductDetailsPage";
import AddToCart from "./Pages/AddToCart";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";
import Wishlist from "./Pages/Wishlist";
import EditProfilePage from "./Pages/EditProfilePage";
import { ChangePasswordPage } from "./component/ChangePasswordPage";
import MyOrders from "./Pages/MyOrders";
import CancelledOrderDetails from "./Pages/CancelledOrderDetails";


const App = () => {
  return (
    
    <CartProvider>
      <WishlistProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:productid" element={<ProductDetailsPage />} />
          <Route path="/addToCart" element={<AddToCart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/editProfilePage" element={<EditProfilePage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route path="/myOrders" element={<MyOrders />} />
          <Route path="/cancellation" element={<CancelledOrderDetails />} />
        </Routes>
        <Footer />
      </WishlistProvider>
    </CartProvider>
 
  )
}

export default App
