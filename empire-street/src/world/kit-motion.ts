// Steps are in metres before avatar scale. A cycle is two alternate contacts.
export const kitStep = (run:number)=>.738+.61*run;
const tau=Math.PI*2;
const ramp=(t:number)=>{
  t=Math.max(0,Math.min(1,t));
  return t*t*(3-2*t);
};

export function kitGait(phase:number,stride:number,run:number){
  const t=phase/tau;
  const contact=.535-.27*run;
  const strideLength=kitStep(run)*2;
  const weight=Math.cos(phase-Math.PI*contact);
  const beat=Math.cos(2*phase-tau*contact);
  // Highest at mid-stance when walking, lowest under load when sprinting.
  const height=.78+stride*((.712+.032*beat)*(1-run)+(.687-.068*beat)*run
    -.045*Math.sin(Math.PI*run)*(.5+.5*Math.cos(2*phase))-.78);
  const idle=1-stride;
  const sway=(.025-.012*run)*weight*stride+idle*(.029+.005*Math.sin(phase*.73));
  const swing=Math.cos(phase-.18)*stride;
  const foot=(side:number)=>{
    const cycle=t+(side<0?.5:0);
    const u=cycle-Math.floor(cycle);
    const flight=Math.max(0,(u-contact)/(1-contact));
    const stance=Math.min(1,u/contact);
    // In stance, subtract exactly the distance the hips travelled. A cubic
    // return keeps the heel moving backwards at both contact boundaries.
    const advance=strideLength*(contact*.5-u+ramp(flight));
    const toe=.42+.45*run,heel=-.19+.14*run;
    const pitch=stride*(heel*(1-ramp(stance/.23))+toe*ramp((stance-.67)/.33)
      +(.27+.41*run)*Math.sin(Math.PI*ramp(flight/.51))
      +(heel-toe)*ramp((flight-.29)/.56));
    const lift=stride*Math.sin(Math.PI*flight)**2*(.095+run*.26)*(1+.5*Math.cos(Math.PI*flight));
    const pivot=pitch>0?.16:-.057;
    // Rotate around the sole's contacting edge, not the ankle.
    const z=advance*stride+side*.065*idle+pivot*(1-Math.cos(pitch))+.04*Math.sin(pitch);
    const y=.04*Math.cos(pitch)+pivot*Math.sin(pitch)+lift;
    // Fold the knee before the heel strikes rather than lengthening the bones.
    // A wide, uneven stance at rest narrows into a single line in a run.
    // Solve each leg in the plane through its hip and ankle.
    const x=side*(.0655+.046*idle-.029*stride*run);
    const dx=x-(side*.0655+sway);
    const maxDown=Math.sqrt(.751**2-z*z-dx*dx);
    // Ease into full extension during recovery to avoid a knee lock.
    const delta=height-y-maxDown;
    const ease=.023*ramp(flight*12)*ramp((1-flight)*12);
    const down=height-y-Math.max(0,delta)-(ease>0?Math.max(0,ease-Math.abs(delta))**2/(4*ease):0);
    const plane=Math.hypot(down,dx);
    const bend=Math.acos(Math.min(1,Math.hypot(plane,z)/.754));
    return {thigh:-Math.atan2(z,plane)-bend,knee:2*bend,pitch,extension:.377,
      tilt:Math.atan2(dx,down),x,z,y:height-down,yaw:side*(idle*.255+.04)};
  };
  return {height,sway,swing,weight,foot};
}
