// ดึงข้อมูล Pokemon แบบ random
async function getRandomPokemon() {
  const randomId = Math.floor(Math.random() * 151) + 1;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
  const data = await res.json();

  return {
    name: data.name,
    image: data.sprites.front_default,
  };
}

// สร้าง card แล้วเพิ่มใน grid
async function addPokemon() {
  const pokemon = await getRandomPokemon();
  const grid = document.getElementById("grid");

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${pokemon.image}" alt="${pokemon.name}" />
    <p>${pokemon.name}</p>
  `;

  grid.appendChild(card);
}

// ลบ card ล่าสุด
function removePokemon() {
  const grid = document.getElementById("grid");
  if (grid.lastChild) {
    grid.removeChild(grid.lastChild);
  }
}

// ผูก event กับปุ่ม
document.getElementById("addBtn").addEventListener("click", addPokemon);
document.getElementById("removeBtn").addEventListener("click", removePokemon);

// โหลด Pokemon เริ่มต้น 4 ตัว
for (let i = 0; i < 4; i++) {
  addPokemon();
}