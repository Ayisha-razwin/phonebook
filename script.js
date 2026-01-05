let contacts=[];
const nameInput=document.getElementById('name');
const phoneInput=document.getElementById('phone');
const errorEl=document.getElementById('error');
const contactIdEl=document.getElementById('contactId');

fetch('data/contacts.json').then(r=>r.json()).then(d=>{contacts=d;render(contacts);});

function render(list){
document.getElementById('contactList').innerHTML=list.map(c=>`
<tr><td>${c.name}</td><td>${c.phone}</td>
<td><button onclick="edit(${c.id})">Edit</button>
<button onclick="del(${c.id})">Delete</button></td></tr>`).join('');
}

function saveContact(){
let n=nameInput.value.trim(),p=phoneInput.value.trim(),id=contactIdEl.value;
if(!n||!p){errorEl.textContent="All fields required";return;}
if(!/^\d{10}$/.test(p)){errorEl.textContent="Phone must be 10 digits";return;}
errorEl.textContent="";
if(id){
let c=contacts.find(x=>x.id==id);c.name=n;c.phone=p;
}else{
contacts.push({id:Date.now(),name:n,phone:p});
}
contactIdEl.value="";nameInput.value="";phoneInput.value="";
render(contacts);
}
function edit(id){
let c=contacts.find(x=>x.id===id);
contactIdEl.value=c.id;nameInput.value=c.name;phoneInput.value=c.phone;
}
function del(id){
contacts=contacts.filter(c=>c.id!==id);render(contacts);
}
function searchContacts(){
let t=search.value.toLowerCase();
render(contacts.filter(c=>c.name.toLowerCase().includes(t)||c.phone.includes(t)));
}