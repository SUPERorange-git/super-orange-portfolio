import { Play } from 'lucide-react';

export default function ShootIntroduction({poster,onPlay}:{poster:string;onPlay:()=>void}){
  return <section className="section shoot-introduction" id="introduction" aria-labelledby="intro-title">
    <div className="intro-letter">
      <h2 id="intro-title">你好，<br/>我是<span>橘橘。</span></h2>
      <p>我在武汉，是演员、模特，也是一名主播。用这段自我介绍，和你在镜头前见个面。</p>
      <button className="intro-start" onClick={onPlay}><Play size={16} fill="currentColor"/>播放自我介绍</button>
    </div>
    <figure className="intro-still">
      <button aria-label="播放橘橘的自我介绍视频" onClick={onPlay}><img src={poster} width="640" height="1138" alt="橘橘穿着白衬衫，面对镜头做自我介绍" loading="lazy"/><span className="intro-time">00:05</span></button>
      <figcaption><span>超级橘橘</span>武汉 · 自我介绍</figcaption>
    </figure>
  </section>;
}
