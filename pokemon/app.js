const grid      = document.querySelector('#grid')
const addBtn    = document.querySelector('#addBtn')
const removeBtn = document.querySelector('#removeBtn')

addBtn.addEventListener('click', addCharacter)
removeBtn.addEventListener('click', removeCharacter)

async function addCharacter() {
  const randomId = Math.floor(Math.random() * 151) + 1  // สุ่ม 1-151
  const res  = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  const data = await res.json()

  const card = document.createElement('div')
  card.innerHTML = `
    <img src="${data.sprites.front_default}">
    <p>${data.name}</p>
  `
  grid.appendChild(card)
}

function removeCharacter() {             // ← อันนี้ไม่ต้องแตะ
  const card = grid.lastChild
  if (card) {
    grid.removeChild(card)
  }
}