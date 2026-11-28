import { Dna, Network, ArrowDownRight, DraftingCompass, Zap, MoveRight, Orbit, Atom } from 'lucide-react';
import { ReferenceIcon } from './ReferenceAssets';

export const studyCourses = [
  {name:'Physics I',subject:'Physics',code:'PHY 2048',teacher:'Dr. Chen',topic:'Newton’s Laws',progress:68,theme:'physics',icon:Atom,description:'Draw a free-body diagram, resolve forces, and connect net force to acceleration.'},
  {name:'Chemistry II',subject:'Chemistry',code:'CHM 2046',teacher:'Dr. Rivera',topic:'Chemical equilibrium',progress:42,theme:'chemistry',icon:Network,description:'Compare reactant and product concentrations, build an ICE table, and reason about equilibrium shifts.'},
  {name:'Biology I',subject:'Biology',code:'BSC 1010',teacher:'Dr. Patel',topic:'Cell structure',progress:51,theme:'biology',icon:Dna,description:'Connect organelle structure to function and trace how materials move through a cell.'},
] as const;
export const topicIcons:Record<string,typeof Atom> = {
  'Newton’s Laws':Orbit,'Force Components':MoveRight,'Free-Body Diagrams':DraftingCompass,
  'Inclined Planes':ArrowDownRight,'Work and Energy':Zap,'Momentum':Atom,
};

export function StudyContinuation({course,onContinue}:{course:typeof studyCourses[number];onContinue:()=>void}) {
  const Icon=course.icon;
  return <section className={'study-continuation '+course.theme} aria-label={'Continue studying '+course.subject}>
    <div className="study-symbol" aria-hidden="true">{course.theme==='physics'?<ReferenceIcon name="study-icon"/>:<Icon strokeWidth={1.4}/>}</div>
    <div className="study-caption"><h2>Continue<br/>Studying?</h2><p>{course.subject}</p></div>
    <button className="study-play" aria-label={'Continue learning '+course.name} onClick={onContinue}><ReferenceIcon name="play-icon"/></button>
    <div className="study-progress" role="progressbar" aria-label={course.name+' course progress'} aria-valuenow={course.progress} aria-valuemin={0} aria-valuemax={100}><span style={{width:course.progress+'%'}}/></div>
    <span className="sr-only">{course.progress}% explored · Simulated course progress</span>
  </section>;
}
