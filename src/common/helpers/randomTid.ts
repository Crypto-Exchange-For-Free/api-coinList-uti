import crypto from "crypto";
export const randomTid = ()=>{
   return "LEND"+ crypto.randomBytes(10).toString('hex').toUpperCase();
};
export const randomTidW = ()=>{
   return "LW"+ crypto.randomBytes(10).toString('hex').toUpperCase();
};
