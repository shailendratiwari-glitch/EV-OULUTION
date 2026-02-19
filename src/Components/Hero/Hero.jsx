import React from 'react'
import arrow_btn from '../../assets/arrow_btn.png'
import play_btn from '../../assets/play_icon.png'
import pause_btn from '../../assets/pause_icon.png'
import './Hero.css'

// Added curly braces {} around the arguments to destructure props
const Hero = ({ heroData, setHeroCount, heroCount, setPlayStatus, playStatus }) => {
  return (
    <div className='hero'>
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>

      <div className='hero-explore'>
        <p>Explore the features</p>
        <img src={arrow_btn} alt="arrow" />
      </div>

      <div className="hero-dot-play">
        <ul className='hero-dots'>
          <li onClick={() => setHeroCount(0)} className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}></li>
          <li onClick={() => setHeroCount(1)} className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}></li>
          <li onClick={() => setHeroCount(2)} className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}></li>
        </ul>

        {/* I've added the play/pause logic here since you imported the buttons! */}
        <div className="hero-play">
          <img className='btn' onClick={() => setPlayStatus(!playStatus)} 
            src={playStatus ? pause_btn : play_btn} 
            alt="play/pause"  />
          <p>See the video</p>
        </div>
      </div>
    </div>
  )
}

export default Hero