import { Routes, Route } from 'react-router-dom';
import Carousel from '../Carousel';
import OurStory from '../OurStory';
import VellankiBanner from '../VellankiBanner';
import FoodGallery from '../FoodGallery';
import NibblesSection from '../NibblesSection';
import Blog from '../Blog';
import Online from '../Online';
import Footer from '../Footer';
import ProductPage from '../ProductPage';
import ProductDetail from '../ProductDetail';
import ChilliPowder from '../ChilliPowder';
import GiftPacks from '../GiftPacks';
import InstantDelivery from '../InstantDelivery';
import Login from '../Login';
import Search from '../Search';
import Cart from '../Cart';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={
        <>
          <Carousel />
          <OurStory />
          <FoodGallery />
          <NibblesSection />
          <VellankiBanner />
          <Blog />
          <Online />
          <Footer />
        </>
      } />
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
      <Route path="/search" element={<Search />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default AppRoutes;