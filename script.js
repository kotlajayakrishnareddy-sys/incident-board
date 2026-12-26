let incidents = [];
function addIncident(){
  let t = document.getElementById("title").value;
  let d = document.getElementById("desc").value;
  let p = document.getElementById("priority").value;
  if(t==""){ alert("Title Rayi Thalli!"); return; }
  incidents.push({title:t, desc:d, priority:p, status:"Open", seconds:4*60*60});
  show();
  document.getElementById("title").value="";
  document.getElementById("desc").value="";
}
function show(){
  let html=""; let open=0, resolved=0;
  incidents.forEach((inc,i)=>{
    if(inc.status=="Resolved") resolved++; else open++;
    let h=Math.floor(inc.seconds/3600);
    let m=Math.floor((inc.seconds%3600)/60);
    let s=inc.seconds%60;
    html+=`<tr><td>${inc.title}</td><td>${inc.desc}</td><td>${inc.priority}</td>
    <td><select onchange="changeStatus(${i}, this.value)">
    <option ${inc.status=="Open"?"selected":""}>Open</option>
    <option ${inc.status=="In Progress"?"selected":""}>In Progress</option>
    <option ${inc.status=="Resolved"?"selected":""}>Resolved</option>
    </select></td><td>${h}:${m}:${s}</td>
    <td><button onclick="removeIncident(${i})">Delete</button></td></tr>`;
  });
  document.getElementById("list").innerHTML=html;
  document.getElementById("total").innerText=incidents.length;
  document.getElementById("openCount").innerText=open;
  document.getElementById("resolvedCount").innerText=resolved;
}
function changeStatus(i,val){ incidents[i].status=val; show(); }
function removeIncident(i){ incidents.splice(i,1); show(); }
setInterval(()=>{
  incidents.forEach(inc=>{ if(inc.status!="Resolved" && inc.seconds>0) inc.seconds--; });
  if(document.getElementById("list")) show();
},1000);