
let signarr = ["none" , "none" , "none" , "none" , "none" , "none" , "none" , "none" , "none" ] ;

let turn = "dot" ; 

let e1 = document.querySelector("#div1") ;
let e2 = document.querySelector("#div2") ;
let e3 = document.querySelector("#div3") ;
let e4 = document.querySelector("#div4") ;
let e5 = document.querySelector("#div5") ;
let e6 = document.querySelector("#div6") ;
let e7 = document.querySelector("#div7") ;
let e8 = document.querySelector("#div8") ;
let e9 = document.querySelector("#div9") ;



function addsign(n ,sign)
      {
        let element;
        switch(n) {
            case 1: element = e1; break;
            case 2: element = e2; break;
            case 3: element = e3; break;
            case 4: element = e4; break;
            case 5: element = e5; break;
            case 6: element = e6; break;
            case 7: element = e7; break;
            case 8: element = e8; break;
            case 9: element = e9; break;
        }
        
        if (element) {
            if (sign === "dot") {
                element.style.backgroundImage = "url('signdot.png')";
                 element.style.backgroundSize = "cover" ; 
                   
            } else {
                element.style.backgroundImage = "url('signcross.png')";
                element.style.backgroundSize = "cover" ;                   
                }
        }

    }

// function wins(arr)
//       {if(arr[0] !== "none")
//           {let sign = arr[0] ; 
//                 if(arr[1] === sign && arr[2] === sign )
//                   return sign;
//                 else if(arr[3] === sign  && arr[6] === sign ) 
//                   return sign ;
//                 else if(arr[4] === sign && arr[8] === sign )
//                   return sign ;

//           }       
//        else if(arr[2] !== "none")
//           {let sign = arr[0] ; 

//             if(arr[5] === sign  && arr[8] === sign ) 
//               return sign ;
//             else if(arr[4] === sign && arr[6] === sign )
//               return sign ;


//           }
//         else if(arr[1] !== "none") 
//           {{let sign = arr[1] ;
//             if(arr[4] === sign && arr[7] === "sign" )
//                  return sign ;    
//           }}    
//         else if(arr[3] !== "none")  
//           {let sign = arr[3] ;
//             if(arr[4] === sign && arr[5] === "sign" )
//                  return sign ;    
//           }
//          else if(arr[6] !== "none") 
//             {let sign = arr[6] ;
//                 if(arr[7] === sign && arr[8] === "sign" )
//                      return sign ;    
//             }
//          else 
//              return "none" ;   
        
//             }


function wins(arr) {
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (arr[a] !== "none" && arr[a] === arr[b] && arr[a] === arr[c]) {
            return arr[a];
        }
    }
    return "none";
}






function winnerpage(sign)
      {if(sign === "none")
          return ;
       else
          {alert( (sign + " wins .") ) ;
             



          }   
      }
 




e1.addEventListener("click" , ()=>{
      if(signarr[0] !== "none" )
        return ;
      else 
        {
            addsign( 1 , turn) ;  
         
            if(turn === "dot")
                  {signarr[0] = "dot" ;
                    turn = "cross" ;
                  }
             else
                  {signarr[0] = "cross" ;
                    turn = "dot" ;
                  }
            
         winnerpage(wins(signarr)) ;
                  
           
        }
 }

)

e2.addEventListener("click" , ()=>{
    if(signarr[1] !== "none" )
      return ;
    else 
      {addsign( 2 , turn) ;  
       
          if(turn === "dot")
                {signarr[1] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[1] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e3.addEventListener("click" , ()=>{
    if(signarr[2] !== "none" )
      return ;
    else 
      {addsign( 3 , turn) ;  
       
          if(turn === "dot")
                {signarr[2] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[2] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e4.addEventListener("click" , ()=>{
    if(signarr[3] !== "none" )
      return ;
    else 
      {addsign( 4 , turn) ;  
       
          if(turn === "dot")
                {signarr[3] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[3] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e5.addEventListener("click" , ()=>{
    if(signarr[4] !== "none" )
      return ;
    else 
      {addsign( 5 , turn) ;  
       
          if(turn === "dot")
                {signarr[4] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[4] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e6.addEventListener("click" , ()=>{
    if(signarr[5] !== "none" )
      return ;
    else 
      {addsign( 6 , turn) ;  
       
          if(turn === "dot")
                {signarr[5] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[5] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e7.addEventListener("click" , ()=>{
    if(signarr[6] !== "none" )
      return ;
    else 
      {addsign( 7 , turn) ;  
       
          if(turn === "dot")
                {signarr[6] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[6] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e8.addEventListener("click" , ()=>{
    if(signarr[7] !== "none" )
      return ;
    else 
      {addsign( 8 , turn) ;  
       
          if(turn === "dot")
                {signarr[7] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[7] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)

e9.addEventListener("click" , ()=>{
    if(signarr[8] !== "none")
      return ;
    else 
      {addsign( 9 , turn) ;  
       
          if(turn === "dot")
                {signarr[8] = "dot" ;
                  turn = "cross" ;
                }
           else
                {signarr[8] = "cross" ;
                  turn = "dot" ;
                }

                winnerpage(wins(signarr)) ;
      }
}

)
