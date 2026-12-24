import { App } from "../script.js";
class BridgeActions {
  static registerActions(actions){
    actions.register({name:"get_venue_slots",effect:"read",availability:"bridge",callerOrigins:["https://wawawa-muse.github.io"],
      description:"Read fictional public venue slots, capacity and facilities, optionally filtered by day or venue. Demo data only; no booking or payment.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        day:{type:"string",enum:["Saturday","Sunday"]},
        venue:{type:"string",enum:["Demo Community Hall","Riverside Pavilion"]}}},
      execute:(args)=>App.page.getVenueSlots(args)});
  }
}
export const registerActions = BridgeActions.registerActions;
