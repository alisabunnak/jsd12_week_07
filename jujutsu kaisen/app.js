// เก็บตัวละครทั้งหมดที่ดึงมาจาก API
let allCharacters = [];

// ดึงรายชื่อตัวละครทั้งหมดจาก JJK ก่อน
async function fetchAllCharacters() {
  const res = await fetch(
    "https://api.jikan.moe/v4/anime/40748/characters"
  );
  const data = await res.json();

  // กรองเฉพาะตัวที่มีรูป
  allCharacters = data.data.filter(
    (c) => c.character.images?.jpg?.image_url
  );

  console.log(`Loaded ${allCharacters.length} characters`);
}

// สุ่มตัวละครจาก list ที่มี
function getRandomCharacter() {
  const random = Math.floor(Math.random() * allCharacters.length);
  const char = allCharacters[random];

  return {
    name: char.character.name,
    image: char.character.images.jpg.image_url,
    role: char.role, // "Main" หรือ "Supporting"
  };
}

// สร้าง card แล้วเพิ่มใน grid
function addCharacter() {
  if (allCharacters.length === 0) {
    alert("Still loading characters...");
    return;
  }

  const char = getRandomCharacter();
  const grid = document.getElementById("grid");

  const card = document.createElement("div");
  card.className = `card ${char.role === "Main" ? "main" : "supporting"}`;
  card.innerHTML = `
    <img src="${char.image}" alt="${char.name}" />
    <p class="name">${char.name}</p>
    <span class="role">${char.role}</span>
  `;

  grid.appendChild(card);
}

// ลบ card ล่าสุด
function removeCharacter() {
  const grid = document.getElementById("grid");
  if (grid.lastChild) {
    grid.removeChild(grid.lastChild);
  }
}

// ผูก event กับปุ่ม
document.getElementById("addBtn").addEventListener("click", addCharacter);
document.getElementById("removeBtn").addEventListener("click", removeCharacter);

// โหลดข้อมูลแล้วแสดง 4 ตัวแรก
fetchAllCharacters().then(() => {
  for (let i = 0; i < 4; i++) {
    addCharacter();
  }
});