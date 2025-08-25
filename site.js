//console.log("Hello World")

//     setTimeout(() => {
//         const p = document.querySelector("p")
//         p.textContent = "Paragraph"
//     }, 5000)

//     setTimeout(() => {
//         const h1 = document.querySelector("h1")
//         h1.textContent = "Ian"
//     }, 5000)

setInterval(() => {

const now = new Date()

const p = document.querySelector("p")
p.textContent = now.getHours()
}, 1000)