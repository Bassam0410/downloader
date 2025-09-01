let submit = document.getElementById('submit')
let url = document.getElementById('url')
let loading = document.getElementById('loading')
let main = document.getElementById('main')
let year = document.getElementById('year')

let date = new Date()
let fullYear = date.getFullYear()
year.textContent = fullYear


submit.addEventListener('click', ()=> {
    if (check(url.value)) {
        main.style.filter = 'blur(5px)'
        loading.style.display  = 'block'
    }
})
function check(url) {
    try {
        new URL(url)
        return true
    } catch (error) {
        alert('Please paste a url')
    }
}