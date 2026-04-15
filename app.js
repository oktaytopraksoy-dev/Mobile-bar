const imgPage = document.querySelector("img")
const buttonElements = document.querySelectorAll("button")


buttonElements.forEach(el => {

    el.addEventListener("click",
        () => {
let activeOlan = document.querySelectorAll('.active')[0]
activeOlan.classList.remove('active')
el.classList.add('active')
        }
    )
});


function cart(source) {
    imgPage.src = source
        }
        
    









