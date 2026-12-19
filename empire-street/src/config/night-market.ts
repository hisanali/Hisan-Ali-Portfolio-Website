export const stalls=[
  {x:737,sign:'Bao Bar',meal:'steamed buns',color:0xc04335},
  {x:743,sign:'Lime & Mint',meal:'lime juice',color:0x187965},
  {x:757,sign:'Fire Grill',meal:'skewers',color:0xae4324},
  {x:763,sign:'Berry Snow',meal:'shaved ice',color:0x984066},
] as const;
export const atMarket=(x:number,z:number)=>x>732&&x<768&&z>119&&z<136;
