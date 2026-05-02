import React from 'react';
import Footer from './Footer';

function Delivery() {
  return (
    <div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', color: '#333', textAlign: 'center' }}>
          Delivery Policy
        </h1>
        
        <div style={{ fontSize: '16px', lineHeight: '1.8', color: '#555' }}>
          <p style={{ marginBottom: '20px' }}>
            Cross border shipments for countries such as Canada have a higher chance of attracting customs duties. Please note that Vellanki Foods will not be responsible for any charges incurred during customs clearance/delays arising due to customs clearance and the customer will have to bear it.
          </p>

          <p style={{ marginBottom: '20px' }}>
            Vellanki Foods is not responsible for shipment held for any reason beyond our control like government agencies, natural calamities, or unforeseen events.
          </p>

          <p style={{ marginBottom: '20px' }}>
            In case of damage of shipments because of solely Vellanki Foods' mistake, a refund will be given in 30 days.
          </p>

          <p style={{ marginBottom: '20px' }}>
            <strong>Claiming conditions:</strong> Complaint must be given within 72hrs in mail from the shipment delivery date, along with proof.
          </p>

          <p style={{ marginBottom: '20px' }}>
            Transaction fees will be deducted for all Cancelled orders.
          </p>

          <p style={{ marginBottom: '20px' }}>
            All disputes are subject to Hyderabad jurisdiction only.
          </p>

          <p style={{ marginBottom: '20px' }}>
            Unless otherwise specified herein, this agreement constitutes the entire agreement between the user and Vellanki Foods with respect to the Vellanki Foods sites/services, and it supersedes all prior or contemporaneous communications and proposals, whether electronic, oral, or written, between the user and Vellanki Foods with respect to the Vellanki Foods sites/services.
          </p>

          <p style={{ marginBottom: '20px' }}>
            All copyright, trademarks, and all other intellectual property rights in the websites and its content (including without limitation to the website's design, text, graphics, and all software and source codes connected with the websites) are owned by or licensed to Vellanki Foods. In accessing the websites, you agree that you will access the content solely for your personal, non-commercial use. None of the content may be downloaded, copied, reproduced, transmitted, stored, sold, or distributed without prior consent of the copyright holder.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Delivery;
