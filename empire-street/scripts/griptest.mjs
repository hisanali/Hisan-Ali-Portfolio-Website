// Run against Vite. Exercise the real pose matrices without a live room.
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try{
  const page=await browser.newPage();
  await page.goto('http://localhost:5183/?online');
  console.log(await page.evaluate(async()=>{
    const T=await import('/node_modules/.vite/deps/three.js');
    const {cast}=await import('/src/online/avatar.ts');
    const {CharacterRenderer}=await import('/src/gfx/characters.ts');
    const {HANDLE,STEER_Z}=await import('/src/gfx/bicycle.ts');
    const chars=new CharacterRenderer(new T.Scene(),2);
    let checks=0;
    for(const {label,look} of cast)for(const steer of [-.35,0,.35]){
      const common={phase:2,hop:0,stride:1,sitting:false,carrying:false};
      for(const pose of [{...common,carrying:true,heldItem:'burger'},{...common,pedal:2,steer,bank:.13},{...common,carSeat:'driver',carSlope:.13,wheelAngle:steer*1.85}]){
        const hands=[new T.Vector3(),new T.Vector3()];
        chars.begin();
        chars.draw(0,0,0,0,look,pose,...hands);
        chars.end();
        hands.forEach((hand,i)=>{
          const side=i?-1:1;
          let want;
          if(pose.carrying)want=new T.Vector3(side*.068,.96*look.scale,.31*look.scale);
          else if(pose.carSeat){
            want=new T.Vector3(side*.163,0,0).applyEuler(new T.Euler(-.37,0,pose.wheelAngle));
            want.add(new T.Vector3(-.39,1.115,.333)).applyEuler(new T.Euler(0,0,.13));
          }
          else{
            want=new T.Vector3(side*HANDLE.x,HANDLE.y,HANDLE.z-HANDLE.length/2-STEER_Z);
            want.applyEuler(new T.Euler(0,steer,0));
            want.z+=STEER_Z;
            want.multiplyScalar(look.scale).applyEuler(new T.Euler(0,0,.13));
          }
          if(!(hand.distanceTo(want)<1e-5))throw Error(label+JSON.stringify({pose,hand,want}));
          checks++;
        });
      }
    }
    return {characters:cast.length,checks};
  }));
}finally{await browser.close()}
