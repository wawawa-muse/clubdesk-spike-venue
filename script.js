// Demo Community Venue fictional public data. No real booking or payment.
export class App {
  static SLOTS=[
    {"id": "V-SAT-10", "venue": "Demo Community Hall", "day": "Saturday", "time": "10:00", "capacity": 20, "stepFree": true, "facilities": ["mats", "changing room"]},
    {"id": "V-SAT-13", "venue": "Demo Community Hall", "day": "Saturday", "time": "13:00", "capacity": 20, "stepFree": true, "facilities": ["tables", "projector"]},
    {"id": "V-SUN-14", "venue": "Demo Community Hall", "day": "Sunday", "time": "14:00", "capacity": 12, "stepFree": true, "facilities": ["mats"]},
    {"id": "V-SUN-09", "venue": "Riverside Pavilion", "day": "Sunday", "time": "09:30", "capacity": 30, "stepFree": false, "facilities": ["outdoor shelter", "tables"]},
    {"id": "V-FRI-19", "venue": "Westgate Hall", "day": "Friday", "time": "19:00", "capacity": 16, "stepFree": true, "facilities": ["tables", "quiet room"]},
    {"id": "V-SAT-11", "venue": "Eastfield Studio", "day": "Saturday", "time": "11:30", "capacity": 18, "stepFree": true, "facilities": ["mirrors", "changing room"]},
    {"id": "V-SUN-10", "venue": "Eastfield Studio", "day": "Sunday", "time": "10:30", "capacity": 14, "stepFree": true, "facilities": ["workbenches", "projector"]},
    {"id": "V-SUN-16", "venue": "Westgate Hall", "day": "Sunday", "time": "16:00", "capacity": 16, "stepFree": true, "facilities": ["quiet room", "tables"]},
    {"id": "V-SAT-08", "venue": "Harbour Pool Annex", "day": "Saturday", "time": "08:00", "capacity": 10, "stepFree": true, "facilities": ["pool", "lockers"]},
    {"id": "V-SAT-15", "venue": "Riverside Pavilion", "day": "Saturday", "time": "15:30", "capacity": 24, "stepFree": false, "facilities": ["tables", "outdoor shelter"]}
  ];
  static page={
    getVenueSlots(args={}){
      const rows=App.SLOTS.filter(s=>(!args.day||s.day===args.day)&&(!args.venue||s.venue===args.venue)&&(!args.stepFreeOnly||s.stepFree));
      return {ok:true,fictional:true,count:rows.length,slots:rows,note:"Public fictional demo slots only. This site cannot book the hall or take payment."};
    }
  };
}
if (typeof document!=="undefined") {
  const el=document.querySelector("#slots");
  if(el) el.innerHTML="<table><thead><tr><th>Id</th><th>Venue</th><th>When</th><th>Capacity</th><th>Step-free</th><th>Facilities</th></tr></thead><tbody>"+
    App.SLOTS.map(s=>`<tr><td>${s.id}</td><td>${s.venue}</td><td>${s.day} ${s.time}</td><td>${s.capacity}</td><td>${s.stepFree?"yes":"no"}</td><td>${s.facilities.join(", ")}</td></tr>`).join("")+"</tbody></table>";
}
