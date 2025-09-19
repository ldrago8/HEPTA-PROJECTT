import React from 'react';
import home3 from '../../Assets/home3.png';
import Foods from '../Foods/Foods';
import home from '../../Assets/home.png';
import home1 from '../../Assets/home1.jpg';
import food from '../../Assets/food.png';
import resort from '../../Assets/resort.png';
import hotelroom from '../../Assets/hotelroom.png';
import './Hotels.css';
import Slideshow from '../Slideshow/Slideshow';

const Hotels = () => {
  return (
    <div>
      <div className='main' data-aos="fade-in">
        <img src={home3} alt="our hotel" className="image" />
        <div className='logo' data-aos="fade-down" data-aos-delay="200">Hepta</div>
        <div className='text' data-aos="zoom-in" data-aos-delay="250">
          <h1>Our Hotel</h1>
          <h4>A free template by Colorlib. Download and Share!</h4>
        </div>
      </div>

      <Foods />

      {/* Family Room - image left, text right */}
      <div className='home' data-aos="fade-up" data-aos-offset="160">
        <img src={home} alt="family room" className="home-img" />
        <div className="home-text">
          <h1>Family Room</h1>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
            there live the blind texts. Separated they live in Bookmarksgrove right at the coast of
            the Semantics, a large language ocean.
            <br />
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          <button> Learn More</button>
        </div>
      </div>

      {/* Presidential Room - image right, text left */}
      <div className='home reverse' data-aos="fade-up" data-aos-offset="160">
        <img src={home1} alt="presidential room" className="home-img" />
        <div className="home-text">
          <h1>Presidential Room</h1>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
            there live the blind texts. Separated they live in Bookmarksgrove right at the coast of
            the Semantics, a large language ocean.
            <br />
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          <button> Learn More</button>
        </div>
      </div>

      <div className='hotelgallery'>
        <h1>Hotel Gallery</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio <br /> 
           repudiandae sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis,<br />
           blanditiis laboriosam alias. Sed.</p>
        <Slideshow />
      </div>

      <div className='hotelgallery'>
        <h1>More Hotel Features</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio <br />
           repudiandae sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis,<br />
           blanditiis laboriosam alias. Sed.</p>
      </div>

      <div className="display1">
        <div className="item">
          <img src={food} alt="food" />
          <p><b>Five Reasons to Stay at<br /> Villa Resort</b></p>
        </div>
        <div className="item">
          <img src={resort} alt="resort" />
          <p><b>Five Reasons to Stay at <br />Villa Resort</b></p>
        </div>
        <div className="item">
          <img src={hotelroom} alt="hotelroom" />
          <p><b>Five Reasons to Stay at<br /> Villa Resort</b></p>
        </div>
      </div>
    </div>
  );
};

export default Hotels;
