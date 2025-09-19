import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar'
import netflixbanner from '../../assests/netflix-banner.jpg'
import hero_title from '../../assests/hero_title.png'
// import PlayArrow from '@mui/icons-material/PlayArrow';
import Title_Card from '../../components/Title_Card';
import Footer from '../../components/Footer/Footer'


const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className="hero">
        <img src={netflixbanner} alt="" className='banner_img' />
        <div className="hero_caption">
          <img src={hero_title} alt="" className='caption_img' />
          <p className='hero-text'>

            Discovering his ties to a secret ancient order, a young
            man living in modern Istanbul embarks on a quest to save the
            city from an immortal enemy.

          </p>
          <div className="btns">
            <button className="play-btn">▶ Play</button>
            <button className="info-btn">ℹ️ More info </button>

          </div>

        </div>
      </div>
      <Title_Card title={"Popular On Netflix"}/>
      <div className="more_cards">
        <Title_Card title={"Blockbuster Movies"}/>
        <Title_Card title={"Only On Netflix"}/>
        <Title_Card title={"Upcoming"}/>
        <Title_Card title={"Tops Pics for You"}/>
      </div>
      <Footer />

    </div>

  )
}

export default Home