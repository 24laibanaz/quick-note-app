async function load(){
  let res = await fetch('/api/notes');
  let notes = await res.json();
  let list = document.getElementById('list');
  list.innerHTML = '';
  notes.forEach(n => {
    list.innerHTML += `<div class="note"><span>${n.text}<br><small>${n.date}</small></span><button onclick="delNote(${n.id})">Delete</button></div>`;
  });
}
async function addNote(){
  let input = document.getElementById('noteInput');
  if(!input.value) return;
  await fetch('/api/notes', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({text: input.value})});
  input.value = '';
  load();
}
async function delNote(id){
  await fetch('/api/notes/'+id, {method:'DELETE'});
  load();
}
load();
