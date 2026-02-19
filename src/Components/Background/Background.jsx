import React from 'react'
import './Background.css'
import video1 from '../../Assets/video1.mp4'
import image1 from '../../Assets/image1.png'
import image2 from '../../Assets/image2.png'
import image3 from '../../Assets/image3.png'

const Background = ({ playstatus, herocount }) => {
    
    // 1. Handle Video Playback
    if (playstatus) {
        return(
            <video autoPlay loop muted className='background'>
                <source src={video1} type='video/mp4' />
            </video>
        );
    } 
    
    else if (herocount === 0) {
        return <img src={image1} alt="Background" className='background fade-in' />
    } 
    
    else if (herocount === 1) {
        return <img src={image2} alt="Background" className='background fade-in' />
    } 
    
    else if (herocount === 2) {
        return <img src={image3} alt="Background" className='background fade-in' />
    }

    // 3. MANDATORY: Default return to prevent "Nothing was returned from render" error
    return null;
}

export default Background;