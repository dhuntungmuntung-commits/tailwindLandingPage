import './style.css'

const root = document.documentElement
const toggle = document.querySelector('#theme-toggle')

if(localStorage.getItem('theme')==='dark') root.classList.add('dark')

toggle.addEventListener('click',()=>{
    const isDark = root.classList.toggle('dark')
    localStorage.setItem('theme',isDark? 'dark': 'light')
})