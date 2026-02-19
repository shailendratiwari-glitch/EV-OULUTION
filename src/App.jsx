import { useEffect, useState } from 'react'
import Background from './Components/Background/Background'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'

import './App.css'

const App = () => {
  let herodata=
  [{text1: "Dive into", text2:"what you love"},
  {text1: "Indulge", text2:"Your Passions"},
{text1: "Give in to", text2:"Your Passions"},]

  const [heroCount, setHeroCount] = useState(0);
  const[playStatus, setPlayStatus] = useState(false);

  useEffect(() => { 
    setInterval(()=> 
    {
      setHeroCount((count) =>{return count===2?0:count+1})
    },3000);},[])
return (
    
 <div>
         
  <Background playstatus={playStatus} herocount={heroCount}/>
      <Navbar />
 
     

        <Hero setPlayStatus={setPlayStatus}
         heroData={herodata [heroCount]}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}/>

      </div>
      )
}

export default App
