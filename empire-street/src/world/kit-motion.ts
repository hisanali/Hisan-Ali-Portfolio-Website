// Steps are in metres before avatar scale. A cycle is two alternate contacts.
export const kitStep = (run:number)=>.755+.575*run**1.4;
const tau=Math.PI*2;
const ramp=(t:number)=>{
  t=Math.max(0,Math.min(1,t));
  return t*t*(3-2*t);
};


/** The part of a cycle that each foot spends on the ground. */
export const kitContact = (run:number)=>.60-.30*run**.75;
/** How much of a full run a jogger's easy pace is. */
export const JOG=.6;

// ---- the way of a foot through the air ----
// Taken from how people move: [time in the air, ahead of the hips, ankle above the ground, foot pointing down].
// Walking, the heel peels off, the foot swings low under the body and the heel is held out for the ground.
// Running, the heel folds up behind, the knee comes through bent, and the foot is already coming back when it lands.
const WALK=[[.24,-.215,.178,.98],[.52,.075,.100,.28],[.80,.335,.082,-.24]];
const RUN=[[.18,-.455,.275,1.62],[.42,-.185,.350,1.45],[.66,.185,.240,.62],[.86,.330,.125,.08]];
const smooth=(keys:number[][],from:number[],to:number[],t:number,c:number)=>{
  const all=[from,...keys,to];let i=0;while(i<all.length-2&&all[i+1][0]<t)i++;
  const a=all[i],b=all[i+1],slope=(k:number)=>k<=0?from[c+3]:k>=all.length-1?to[c+3]:(all[k+1][c]-all[k-1][c])/(all[k+1][0]-all[k-1][0]);
  const h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*a[c]+(u3-2*u2+u)*h*slope(i)+(3*u2-2*u3)*b[c]+(u3-u2)*h*slope(i+1);
};

/**
 * `rest` is the side a standing person puts their weight on, from -1 to 1. `curve` is how far they turn for every metre they go:
 * the steps lie along that bend, so that a foot on the ground stays put while the body comes round over it. `slant` is how far they
 * drift to the side for every metre: somebody making way steps across, and is not pushed across.
 */
export function kitGait(phase:number,stride:number,run:number,rest=1,curve=0,slant=0){
  const t=phase/tau;
  // Walking, one foot is always down and for a moment both are. Running, neither is for a while.
  const contact=kitContact(run);
  const strideLength=kitStep(run)*2;
  const weight=Math.cos(phase-Math.PI*contact);
  const beat=Math.cos(2*phase-tau*contact);
  // Highest at mid-stance when walking, lowest under load when running.
  const height=.78+stride*((.757+.020*beat)*(1-run)+(.748-.026*beat)*run-.78);
  const idle=1-stride;
  const sway=(.031-.015*run)*weight*stride+idle*(.029*rest+.005*Math.sin(phase*.73));
  const swing=Math.cos(phase-.18)*stride;
  // The pelvis turns into the step: part of the reach of a long stride comes from the hip, not the knee.
  const reach=.040*stride*(1-.35*run);
  // How far ahead of the hips a foot lands, how the heel meets the ground and how far the foot rolls over the toes.
  const land=.365-.135*run,toe=.98+.14*run,heel=-.30+.24*run;
  /** A foot on the ground: it stays where it was put while the hips travel over it, turning on its heel and then on its toes. */
  const planted=(u:number)=>{
    const s=u/contact,peel=Math.max(0,(s-.52)/.48);
    const pitch=heel*(1-ramp(s/.22))+toe*peel*peel,pivot=pitch>0?.16:-.057;
    return [land-strideLength*u+pivot*(1-Math.cos(pitch))+.04*Math.sin(pitch),.04*Math.cos(pitch)+pivot*Math.sin(pitch),pitch];
  };
  const air=1-contact,E=.004;
  const off=planted(contact),was=planted(contact-E),on=planted(0),next=planted(E);
  const from=[0,...off,...off.map((v,i)=>(v-was[i])/E*air)],to=[1,...on,...on.map((v,i)=>(next[i]-v)/E*air)];
  // `raise` is how far the ground under this foot lies above the ground under the body.
  const foot=(side:number,raise=0)=>{
    const cycle=t+(side<0?.5:0);
    const u=cycle-Math.floor(cycle);
    const flight=Math.max(0,(u-contact)/air);
    const way=u<contact?planted(u):[1,2,3].map(c=>(run<1?smooth(WALK,from,to,flight,c)*(1-run):0)+(run>0?smooth(RUN,from,to,flight,c)*run:0));
    const pitch=way[2]*stride;
    const ahead=(way[0]*stride+side*.065*idle)/(slant?Math.hypot(1,slant):1),turned=curve*ahead,wide=side*(.0655+.046*idle-.029*stride*run);
    const z=curve?Math.sin(turned)/curve-wide*Math.sin(turned):ahead;
    const y=.04+(way[1]-.04)*stride+raise;
    const hip=side*reach*swing/Math.max(.001,stride||1);
    // Fold the knee before the heel strikes rather than lengthening the bones.
    // A wide, uneven stance at rest narrows into a single line in a run.
    // Solve each leg in the plane through its hip and ankle.
    const x=(curve?(1-Math.cos(turned))/curve+wide*Math.cos(turned):wide)+slant*ahead;
    const dx=x-(side*.0655+sway);
    const maxDown=Math.sqrt(.751**2-(z-hip)**2-dx*dx);
    // Ease into full extension during recovery to avoid a knee lock.
    const delta=height-y-maxDown;
    const ease=.023*ramp(flight*12)*ramp((1-flight)*12);
    const down=height-y-Math.max(0,delta)-(ease>0?Math.max(0,ease-Math.abs(delta))**2/(4*ease):0);
    const plane=Math.hypot(down,dx);
    const bend=Math.acos(Math.min(1,Math.hypot(plane,z-hip)/.754));
    return {thigh:-Math.atan2(z-hip,plane)-bend,knee:2*bend,pitch,extension:.377,
      hip,down:u<contact,tilt:Math.atan2(dx,down),x,z,y:height-down,/** Where the ankle belongs, whether or not these short legs get there. */tread:y,yaw:side*(idle*.10+.05)+turned};
  };
  return {height,sway,swing,weight,foot};
}
