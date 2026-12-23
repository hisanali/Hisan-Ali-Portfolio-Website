// Car-local axes: +Z is the bonnet, +Y is up. The same dimensions drive
// both the upholstery meshes and the occupant skeletons.
export const cabin = { side:.39, front:-.035, rear:-.85, cushion:.72, hip:.83, scale:1.04 };
export const seatZ=(slot:number)=>slot>=2?cabin.rear:cabin.front;
export const steeringWheel={radius:.163,y:1.115,z:.333,tilt:-.37};
