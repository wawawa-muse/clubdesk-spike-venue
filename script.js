// Demo Community Venue fictional public data. No real booking or payment.
export class App {
  static SLOTS=[
    {id:"V-SAT-10",venue:"Demo Community Hall",day:"Saturday",time:"10:00",capacity:20,stepFree:true,facilities:["mats","changing room"]},
    {id:"V-SAT-13",venue:"Demo Community Hall",day:"Saturday",time:"13:00",capacity:20,stepFree:true,facilities:["tables","projector"]},
    {id:"V-SUN-14",venue:"Demo Community Hall",day:"Sunday",time:"14:00",capacity:12,stepFree:true,facilities:["mats"]},
    {id:"V-SUN-09",venue:"Riverside Pavilion",day:"Sunday",time:"09:30",capacity:30,stepFree:false,facilities:["outdoor shelter"]}
  ];
  static page={
    getVenueSlots(args={}){
      const rows=App.SLOTS.filter(s=>(!args.day||s.day===args.day)&&(!args.venue||s.venue===args.venue));
      return {ok:true,fictional:true,slots:rows,note:"Public fictional demo slots only. This site cannot book the hall or take payment."};
    }
  };
}
if (typeof document!=="undefined") {
  const el=document.querySelector("#slots");
  if(el) el.innerHTML="<table><tr><th>Id</th><th>Venue</th><th>When</th><th>Capacity</th><th>Step-free</th></tr>"+
    App.SLOTS.map(s=>`<tr><td>${s.id}</td><td>${s.venue}</td><td>${s.day} ${s.time}</td><td>${s.capacity}</td><td>${s.stepFree?"yes":"no"}</td></tr>`).join("")+"</table>";
}
