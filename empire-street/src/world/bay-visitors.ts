import {JOG,kitStep} from './kit-motion';
import {gardens} from '../config/east';
import {randomLook,type CharacterRenderer,type Pose} from '../gfx/characters';

// Use the room clock so a pair of players sees the walkers at the same bend.
export class BayVisitors {
  private looks=Array.from({length:47+gardens.length*6},()=>randomLook());
  draw(chars:CharacterRenderer,time:number,x:number,z:number,wet:boolean,density:number){
    if(x<600||x>911||z>240)return;
    const pose:Pose={phase:0,stride:1,carrying:false,sitting:false,hop:0};
    const draw=(id:number,px:number,pz:number,rot:number,speed=0)=>{
      if(Math.hypot(px-x,pz-z)>55)return;
      pose.phase=time*(speed?speed*Math.PI/(kitStep(speed>2?JOG:0)*this.looks[id].scale):1.3)+id;
      pose.stride=speed?1:0;
      // Paired walkers glance at one another, while runners look straight ahead.
      const pair=id>=47?(id-47)%6:-1;
      pose.lookAround=pair===2||pair===3?(pair===2?.47:-.47)*Math.max(0,Math.sin(time*.91+id-pair)):
        speed>0&&speed<2?.24*Math.sin(time*.74+id):0;
      pose.jogging=speed>2;
      pose.sitting=!speed;
      pose.umbrella=wet&&!!speed;
      pose.dog=id===1||id===15;
      chars.draw(px,-.12,pz,rot,this.looks[id],pose);
    };

    for(const [i,[gx,gz]] of gardens.entries()){
      if(Math.hypot(gx-x,gz-z)>65)continue;
      const first=47+i*6;
      if(!wet){
        draw(first,gx+3.64,gz+3,Math.PI-.28);
        draw(first+1,gx+4.36,gz+3,Math.PI+.28);
      }
      for(let k=0;k<Math.ceil(4*density);k++){
        const speed=k===2?2.4:1.28,dir=k===2?-1:1;
        const a=time*speed*dir/7.75+i+[0,.11,2,4][k];
        const rx=k===2?8.15:8.95,rz=rx-1.7;
        draw(first+2+k,gx+rx*Math.cos(a),gz+rz*Math.sin(a),
          Math.atan2(-dir*rx*Math.sin(a),dir*rz*Math.cos(a)),speed);
      }
    }
    // Each side of a block has its own pair of walking lanes. The small
    // semicircles keep walkers on the pavement as they turn back at corners.
    if(z>-36&&z<110){
      const radius=.45,straight=33,arc=Math.PI*radius,lap=2*(straight+arc);
      for(let block=0;block<8;block++){
        const cx=[665,712,795,855][block>>1]+(block%2?7.38:-7.38);
        if(Math.abs(cx-x)>55)continue;
        const speed=1.25+.11*(block%4);
        for(let k=0;k<Math.ceil(3*density);k++){
          const id=23+block*3+k;
          const d=(time*speed+block*13.7+k*lap/3)%lap;
          const back=d>=straight+arc,dist=back?d-straight-arc:d;
          const angle=Math.max(0,dist-straight)/radius;
          const along=Math.min(dist,straight)+radius*Math.sin(angle);
          const px=cx+(back?-1:1)*radius*Math.cos(angle);
          pose.groceryBasket=k===1 && !wet;
          draw(id,px,back?52-along:19+along,(back?Math.PI:0)-angle,speed);
        }
      }
      pose.groceryBasket=false;
    }
    if(x<700)return;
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
