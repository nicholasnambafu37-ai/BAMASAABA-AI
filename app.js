let DB = {};
async function load() {
  const d = await fetch("data.json").then(r => r.json());
  d.pairs.forEach(p => DB[p.en.toLowerCase()] = p.lugisu);
  console.log("Loaded", Object.keys(DB).length);
}
load();
function ask(){
  const q = document.getElementById("q").value.trim().toLowerCase();
  const out = document.getElementById("out");
  if(!q) return;
  out.innerText = DB[q] || "Not learned yet - teach me in v2";
}