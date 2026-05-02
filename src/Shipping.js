import React from 'react';
import Footer from './Footer';

function Shipping() {
  return (
    <div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          Shipping Policy
        </h1>
        
        <div style={{ fontSize: '16px', lineHeight: '1.8', color: '#555' }}>
          <p style={{ marginBottom: '20px' }}>
            Vellanki Foods is committed to deliver your order with good quality packaging within given time frame. We will try to meet your requirements as closely as possible. Kindly indicate any special requirements you have in the comments column during checkout. If you are allergic to any ingredient or food product, request you to write to us for advice before placing your order.
          </p>

          <p style={{ marginBottom: '20px' }}>
            To ensure that your order reaches you in good condition, in the shortest span of time, we ship through reputed courier agencies only and to the specific geographies serviced by them. We ship throughout the week during normal working hours except Sunday/Public holidays (which are excluded to prevent the lag in shipments).
          </p>

          <p style={{ marginBottom: '20px' }}>
            In case of receipt of damaged product/Wrong Product, please email us at info@vellankifoods.com within 12 hours of receipt of the shipment. The Customer should provide adequate information (including photographs).
          </p>

          <p style={{ marginBottom: '20px' }}>
            In the case of shipping within Hyderabad, deliveries will be done in the time slot and date selected by the customer. A person should be available at the given address to collect the shipment.
          </p>

          <p style={{ marginBottom: '20px' }}>
            In the case of shipping to the USA, the shipping would be done on behalf of a relative or friend of yours residing in India. Products won't be shipped from Vellanki Foods directly. So, for this we would need a local address and an identification card supporting the address for US shipping. The local address and ID should be submitted within 24hrs of placing the order. If not, the order would automatically be cancelled. Read cancellation policy for information related to refunds.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Shipping;
