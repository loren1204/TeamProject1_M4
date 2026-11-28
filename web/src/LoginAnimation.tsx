import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

export function LoginAnimation(){
  const video=useRef<HTMLVideoElement>(null);
  const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setPaused(preference.matches);
    preference.addEventListener('change',update);
    return ()=>preference.removeEventListener('change',update);
  },[]);
  useEffect(()=>{
    const element=video.current;
    if(!element)return;
    if(paused)element.pause();
    else element.play().catch(()=>setPaused(true));
  },[paused]);
  return <aside className="auth-brand-panel reference-login-art animated-login-art" aria-label="Kaizen animated artwork">
    {failed?<img src="/assets/reference/login-loop-poster.jpg" alt="Kaizen logo above a golden jellyfish on a blue and yellow background"/>:<video ref={video} autoPlay={!paused} muted loop playsInline preload="auto" poster="/assets/reference/login-loop-poster.jpg" onError={()=>setFailed(true)} aria-label="Kaizen logo and golden jellyfish animation"><source src="/assets/reference/login-art-loop.mp4" type="video/mp4"/></video>}
    {!failed&&<button className="login-animation-toggle" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play login animation':'Pause login animation'}>{paused?<Play size={15}/>:<Pause size={15}/>}<span>{paused?'Play animation':'Pause animation'}</span></button>}
  </aside>;
}
