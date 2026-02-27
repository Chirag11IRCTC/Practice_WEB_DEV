const select = document.querySelectorAll('.select');
const selectLanguage = document.querySelector('.selectLanguage');
const netFlixSGV = document.querySelector('.netFlixSGV');
const input = document.querySelectorAll('.input');
const btn = document.querySelectorAll('.btn');
const getStarted = document.querySelectorAll('.getStarted');
// const element = document.querySelectorAll('.element');
const arrowContainer = document.querySelectorAll('.arrowContainer');
const cards = document.querySelectorAll('.cards');
const spanContainer = document.querySelector('.spanContainer');
const reasonsDiv = document.querySelectorAll('.reasonsDiv');
const queryDiv = document.querySelectorAll('.queryDiv');
const queryButton = document.querySelectorAll('.queryButton');





const cardWidth = 138.2; // Each card is 250px + 10px margin
const containerWidth = 542; // Visible width of the container
const visibleCards = Math.floor(containerWidth / cardWidth); // Number of visible cards at once
const maxScroll = spanContainer.scrollWidth - containerWidth; // Maximum scrollable width

let position = 0; // Track current scroll position







let right = 0 ;

select.forEach((element) => {
    element.addEventListener('mouseenter', (evt) => {
                  element.style.transform = "scale(1.03)" ;
                 
    });
    element.addEventListener('mouseleave', (evt) => {

        element.style.transform = "scale(1)" ;
    });
});




btn.forEach((element) => {
    element.addEventListener('mouseenter', (evt) => {
        element.style.transform = "scale(1.03)" ;
    });
    element.addEventListener('mouseleave', (evt) => {
        element.style.transform = "scale(1)" ;
    });
}
) ;





input.forEach((element) => {
    element.addEventListener('mouseenter', (evt) => {
        element.style.transform = "scale(1.03)" ;
    });
    element.addEventListener('mouseleave', (evt) => {
        element.style.transform = "scale(1)" ;
    });
}
) ;




arrowContainer.forEach((element , index )=>{
element.addEventListener('mouseenter', (evt) => {
    element.style.transform = "scale(1.1)" ;
});

element.addEventListener('mouseleave' , (evt)=>{
    element.style.transform = "scale(1)" ;
}) ;
element.addEventListener('mousedown', (evt) => { 
    element.style.transform = "scale(0.95)" ;              
}
)
// if(index == 0)
//     {element.addEventListener('mouseup', (evt) => {
//      element.style.transform = "scale(1)" ;
//      if(spanContainer.style.right != 0) 
//         {if(spanContainer.style.right >= 452)
//             {  let right = spanContainer.style.right ;
//                 spanContainer.style.right = right - 452 ;
//             }
//          else 
//             spanContainer.style.right = 0 ;    

//         }   
// })
//     }
// else
//     {element.addEventListener('mouseup', (evt) => {
//      element.style.transform = "scale(1)" ;
//         if(spanContainer.style.right < 1100) 
//           { spanContainer.style.right 
//           }    
//      })

//     }


// if(index == 0)
//    {element.addEventListener('mouseup', (evt) => {
//     element.style.transform = "scale(1)" ; 
//     if(right != 0)
//       {
//         --right ;
//         spanContainer.classList.add("moveLeft") ; 
//       }
     

//     })
//    }
// else 
//    {
//     element.addEventListener('mouseup', (evt) => {
//     element.style.transform = "scale(1)" ;
//    if(right < 4)
//     {++right ;
//      spanContainer.classList.add("moveRight") ;   
//     }
//    })
//     }


arrowContainer[0].style.contentVisibility = "hidden" ;




if(index == 0)
    { 
        element.addEventListener('mouseup', () => {
       element.style.transform = "scale(1)" ;
         // Left arrow click event
       position += cardWidth * visibleCards; // Scroll left
     if (position > 0) {
       position = 0; // Prevent over-scrolling
     }
     spanContainer.style.transform = `translateX(${position}px)`;
     --right ;
     if(spanContainer.right == 0 )
        arrowContainer[0].style.contentVisibility= "hidden" ;
      else
        arrowContainer[0].style.contentVisibility = "visible" ;
   });
   } 
else
{element.addEventListener('mouseup', () => {
    element.style.transform = "scale(1)" ;
    // Right arrow click event
    position -= cardWidth * visibleCards; // Scroll right
    if (Math.abs(position) > maxScroll) {
      position = -maxScroll; // Prevent over-scrolling
    }
    spanContainer.style.transform = `translateX(${position}px)`;
    ++right ;

    arrowContainer[0].style.contentVisibility = "visible" ; 
     
  });
}

}) ;

cards.forEach((element , index)=>{
 element.style.backgroundImage = `url('./cards/card${index+1}.jpg')` ;
 
 element.style.backgroundSize = "cover" ;
 element.style.backgroundPosition = "center" ; 

//  element.innerHTML = `<img src = '.\\cards\\card1.jpg' style = 'width : 100% ; '>` ;





})

cards.forEach((element) => {
element.addEventListener('mouseenter', (evt) => {    
element.style.transform = "scale(1.025)" ; 
});
element.addEventListener('mouseleave', (evt) => {
    element.style.transform = "scale(1)" ;
});
}) ;


queryDiv.forEach((element , index) => {
element.addEventListener('mouseenter', (evt) => {
element.style.transform = "scale(1.03)" ;
}) ;
element.addEventListener('mouseleave', (evt) => {   
    element.style.transform = "scale(1)" ;
}) ;    
}) ;

reasonsDiv.forEach((element , index) => {

    element.addEventListener('mouseenter', (evt) => {    
        element.style.transform = "scale(1.025)" ; 
        });
        element.addEventListener('mouseleave', (evt) => {
            element.style.transform = "scale(1)" ;}
        ) ;
}
) ;

queryButton.forEach((element , index)=> {
element.addEventListener('click', (evt) => {
    
    let parentElement = queryDiv[index];
    parentElement.backgroundColor = "red" ;
    if(parentElement.classList.contains('expanded'))
      { element.innerHTML = "&plus;" ;
        parentElement.classList.toggle('expanded');
        parentElement.style.overflowY = "hidden" ; 
        parentElement.style.minHeight = "45px" ;
     }
    else 
       {element.innerHTML = "&minus;" ;
        parentElement.classList.toggle('expanded');
        parentElement.style.overflowY= "auto" ; 
        parentElement.style.minHeight = "155px" ;
}

        })
    } 
);



