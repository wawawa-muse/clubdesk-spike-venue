import { App } from "./script.js";
class SiteActions {
  static registerActions(actions){
    actions.register({name:"get_venue_slots",effect:"read",
      description:"Read fictional public venue slots, capacity and facilities, optionally filtered by day or venue. Call before answering about slots or capacity. Demo data only; no booking or payment.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        day:{type:"string",enum:["Friday","Saturday","Sunday"]},
        venue:{type:"string",enum:["Demo Community Hall","Riverside Pavilion","Eastfield Studio","Westgate Hall","Harbour Pool Annex"]},
        stepFreeOnly:{type:"boolean",description:"Only step-free venues."}}},
      execute:(args)=>App.page.getVenueSlots(args)});
  }
}
export const registerActions = SiteActions.registerActions;
