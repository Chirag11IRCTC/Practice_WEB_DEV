const card1 = document.querySelector('.card');
let clicks = 0 ;
card1.addEventListener('click', function() {
    alert(card1.classList) ;
    card1.classList.add('classAdd') ;
    card1.style.backgroundColor = 'pink';
    // card1.classList.toggle('moveRightAnimation') ;
    alert(card1.classList) ;
    card1.classList.toggle('classAdd') ;
    alert(card1.classList) ;


}) ;