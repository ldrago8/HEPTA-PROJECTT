import React, { useState } from 'react';
import home4 from '../../Assets/home4.png';
import './Contact.css'; 
import Customers from '../Customers/Customers';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message Sent Successfully!');
    setFormData({ name: '', phone: '', email: '', message: '' }); 
  };

  return (
    <div>
      <div className="main" data-aos="fade-in">
        <img src={home4} alt="travel" className="image" />
        <div className="logo" data-aos="fade-down" data-aos-delay="200">Hepta</div>
        <div className="text" data-aos="zoom-in" data-aos-delay="250">
          <h1>Contacts</h1>
          <h4>A free template by Colorlib. Download and Share!</h4>
        </div>
      </div>
      <div className='form' data-aos="fade-up" data-aos-offset="160">
      <div className="left">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <br></br>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <br></br>
          <label>Message</label>
          <br></br>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            required
          ></textarea>
          <br></br>
          <button type="submit">Send Message</button>
        </form>
      </div>
      <div className='right'>
        <h4>ADDRESS</h4>
        <p><b>98 West 21th Street, Suite 721 New York NY 10016</b></p>
        <h4>PHONE</h4>
        <p><b>(+1) 435 3533</b></p>
        <h4>Email:</h4>
        <p><b>info@yourdomain.com</b></p>
      </div>
      
    </div>
    <Customers/>
    </div>
    
  );
};

export default Contact;
