import React from 'react';
const ref = '/assets/reference/';
export function ReferenceLogo({className=''}:{className?:string}) {return <img className={'reference-logo '+className} src={ref+'logo.png'} alt="Kaizen · 改善"/>;}
const navigation:Record<string,string>={Dashboard:'dashboard','My Courses':'courses',Courses:'courses',Assignments:'assignments','AI Tutor':'tutor',Practice:'practice','Study History':'history',Settings:'settings'};
export function ReferenceNavIcon({name,fallback}:{name:string;fallback:React.ReactNode}){return navigation[name]?<img className="reference-nav-icon" src={ref+'nav-'+navigation[name]+'.png'} alt=""/>:<>{fallback}</>;}
export function ReferenceIcon({name,className=''}:{name:string;className?:string}){return <img className={'reference-icon '+className} src={ref+name+'.png'} alt=""/>;}
