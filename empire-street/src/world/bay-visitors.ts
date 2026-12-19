import {randomLook,type CharacterRenderer,type Pose} from '../gfx/characters';

// Use the room clock so a pair of players sees the walkers at the same bend.
export class BayVisitors {
  private looks=Array.from({length:23},()=>randomLook());
  draw(chars:CharacterRenderer,time:number,x:number,z:number,wet:boolean,density:number){
    if(x<700||x>911||z>175)return;
    const pose:Pose={phase:0,stride:1,carrying:false,sitting:false,hop:0};
    const draw=(id:number,px:number,pz:number,rot:number,speed=0)=>{
      if(Math.hypot(px-x,pz-z)>55)return;
      pose.phase=time*(speed?4+speed*2:1.3)+id;
      pose.stride=speed?1:0;
      pose.jogging=speed>2;
      pose.sitting=!speed;
      pose.umbrella=wet&&!!speed;
      pose.dog=id===1||id===15;
      chars.draw(px,-.12,pz,rot,this.looks[id],pose);
    };
    // Separate inner and outer lanes prevent runners overtaking through walkers.
    if(z<40){
      for(let i=0;i<Math.ceil(12*density);i++){
        const run=i%2===0,speed=run?2.65:1.38,dir=run?1:-1;
        const a=Math.floor(i/2)*Math.PI/3+time*speed*dir/31;
        const rx=run?31.28:32.67,rz=rx-2;
        draw(i,811+rx*Math.sin(a),-46+rz*Math.cos(a),Math.atan2(dir*rx*Math.cos(a),-dir*rz*Math.sin(a)),speed);
      }
      if(!wet){
        draw(12,806.62,-13.65,Math.PI-.24);
        draw(13,807.38,-13.65,Math.PI+.24);
      }
    }
    if(z>12){
      // A continuous tree-lined circuit on the promenade with rounded ends.
      for(let i=0;i<Math.ceil(7*density);i++){
        const a=time*.113+i*Math.PI*2/7;
        draw(i+14,828+6*Math.sin(a),88+12*Math.cos(a),Math.atan2(6*Math.cos(a),-12*Math.sin(a)),1.26);
      }
      if(!wet){
        draw(21,819,87,0);
        draw(22,841,99,0);
      }
    }
  }
}
