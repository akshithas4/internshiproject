import { Routes, Route } from 'react-router-dom';
import Carousel from '../Carousel';
import OurStory from '../OurStory';
import OurStoryPage from '../OurStoryPage';
import VellankiBanner from '../VellankiBanner';
import FoodGallery from '../FoodGallery';
import NewArrivals from '../NewArrivals';
import NibblesSection from '../NibblesSection';
import Blog from '../Blog';
import Online from '../Online';
import Footer from '../Footer';
import ProductPage from '../ProductPage';
import ProductDetail from '../ProductDetail';
import AllProducts from '../AllProducts';
import ChilliPowder from '../ChilliPowder';
import GiftPacks from '../GiftPacks';
import InstantDelivery from '../InstantDelivery';
import Login from '../Login';
import Profile from '../Profile';
import Search from '../Search';
import Cart from '../Cart';
import Checkout from '../Checkout';
import Terms from '../Terms';
import PrivacyPolicy from '../PrivacyPolicy';
import CancellationPolicy from '../CancellationPolicy';
import Shipping from '../Shipping';
import Delivery from '../Delivery';
import Contact from '../Contact';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={
        <>
          <Carousel />
          <OurStory />
          <FoodGallery />
          <NewArrivals />
          <NibblesSection />
          <VellankiBanner />
          <Blog />
          <Online />
          <Footer />
        </>
      } />
      <Route path="/our-story" element={<OurStoryPage />} />
      <Route path="/all-products" element={<AllProducts />} />
      <Route path="/sweets" element={<ProductPage />} />
      <Route path="/sweets/:productId" element={<ProductDetail />} />
      <Route path="/namkeen" element={<ProductPage />} />
      <Route path="/namkeen/:productId" element={<ProductDetail />} />
      <Route path="/pickles" element={<ProductPage />} />
      <Route path="/pickles/:productId" element={<ProductDetail />} />
      <Route path="/millets" element={<ProductPage />} />
      <Route path="/millets/:productId" element={<ProductDetail />} />
      <Route path="/daily-essentials" element={<ProductPage />} />
      <Route path="/daily-essentials/:productId" element={<ProductDetail />} />
      <Route path="/chilli-powder" element={<ChilliPowder />} />
      <Route path="/gift-packs" element={<GiftPacks />} />
      <Route path="/instant-delivery" element={<InstantDelivery />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/search" element={<Search />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/cancellation" element={<CancellationPolicy />} />
      <Route path="/shipping" element={<Shipping />} />
      <Route path="/delivery" element={<Delivery />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default AppRoutes;