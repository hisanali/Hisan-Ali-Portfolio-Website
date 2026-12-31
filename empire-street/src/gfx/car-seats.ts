// Car-local axes: +Z is the bonnet, +Y is up. The same dimensions drive
// both the upholstery meshes and the occupant skeletons.
/** Where people sit in one model of car, how large they are drawn there, and where its wheel is. */
export interface Seats { side: number; hip: number; front: number; rear: number; scale: number; /** The carpet, where legs have to be fitted in above it. */ floor?: number; wheel: { radius: number; y: number; z: number; tilt: number } }
export const cabin = { side:.39, front:-.035, rear:-.85, cushion:.72, hip:.83, scale:1.04 };
export const seatZ=(slot:number)=>slot>=2?cabin.rear:cabin.front;
export const steeringWheel={radius:.163,y:1.115,z:.333,tilt:-.37};
/** The open cars, which every other car is measured against. */
export const openSeats:Seats={...cabin,wheel:steeringWheel};
