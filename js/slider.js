let prev = document.querySelector('.prev')
let next = document.querySelector('.next')
let slide = document.querySelector('.slider')
let slidepos = 0;

prev.addEventListener('click', changeSlide)
next.addEventListener('click', changeSlide)
function changeSlide(event) {
    if(event.target.innerHTML === 'prev' && slidepos !== -392){
        slidepos -= 196;
        console.log(1);
    }
    if(event.target.innerHTML === 'next' && slidepos !== 0){
        slidepos += 196;
    }
    slide.style.transform = `translateX(${slidepos}px)`
}
