let dsp = document.querySelector(".display") ;
let arrnum = document.querySelectorAll(".num") ;
let arrop = document.querySelectorAll(".op") ;
let elac = document.querySelector(".AC") ;
let eldel = document.querySelector(".DEL") ;

let str = "" ;



function changeString(evt , el , string = str)  
{   evt.stopPropagation() ;
    string += el.getAttribute("value") ;
    str = string ;
    dsp.textContent = string ;
}

function mouseDown(evt, el = null)
{evt.stopPropagation() ;
   if(el) 
    el.style.transform = 'scale(0.85)' ;
   else 
    console.log("el not found") ;

}

function mouseUp(evt , el = null)
{evt.stopPropagation() ;
    if(el)
        el.style.transform = "scale(1)";
    else 
       console.log("el not found .") ;    
}
   
function mouseEnter(evt , el = null)
{evt.stopPropagation() ;
    if(el)
        el.style.transform = "scale(1.1)";
    else 
       console.log("el not found .") ; 

}

function mouseLeave(evt , el = null)
{evt.stopPropagation() ;
    if(el)
        el.style.transform = "scale(1)";
    else 
       console.log("el not found .") ; 

}
 
for(let el of arrnum)
{el.addEventListener("click" ,(event)=>{changeString(event , el )
    ;} ) ;
}

for(let el of arrnum)
    {el.addEventListener("mousedown",(event)=>{
        mouseDown(event ,el);}) ;
    
    }


for(let el of arrnum)
    {el.addEventListener("mouseup" ,(event)=>{mouseUp(event , el);} ) ;
        
    }

for(let el of arrnum)
    {el.addEventListener("mouseenter" ,(event)=>{mouseEnter(event , el);} ) ;
        
    }
     

for(let el of arrnum)
    {el.addEventListener("mouseleave" ,(event)=>{mouseLeave(event , el);} ) ;
        
    }





for(let el of arrop)
    {el.addEventListener("click" ,(event)=>{changeString(event , el ) ;

    }) ;
        
    }

for(let el of arrop)
    {el.addEventListener("mousedown" ,(event)=>{mousedown(event , el )
        ;} ) ;
    }
    
    for(let el of arrop)
        {el.addEventListener("mouseup",(event)=>{
            mouseUp(event ,el);}) ;
        
        }
    

    for(let el of arrop)
        {el.addEventListener("mouseenter" ,(event)=>{mouseEnter(event , el);} ) ;
            
        }
         
    
    for(let el of arrop)
        {el.addEventListener("mouseleave" ,(event)=>{mouseLeave(event , el);} ) ;
            
        }

        
elac.addEventListener("click" ,(event)=>{
    event.stopPropagation() ;
    str= "" ;
    dsp.textContent = str ;
} )   

elac.addEventListener("mouseenter" , (event)=>{event.stopPropagation() ;
    elac.style.transform = "scale(1.1)" ;
}) ;
elac.addEventListener("mouseleave" ,  (event)=>{event.stopPropagation() ;
     elac.style.transform = "scale(1)" ;
}) ;
elac.addEventListener("mousedown" ,  (event)=>{event.stopPropagation() ;
    elac.style.transform = "scale(0.85)" ;
}) ;
elac.addEventListener("mouseup" ,  (event)=>{event.stopPropagation() ;
    elac.style.transform = "scale(1)" ;
}) ;


eldel.addEventListener("click" , (event)=>{
 event.stopPropagation() ;
 str  = str.slice(0 , (str.length -1) ) ;
 dsp.textContent = str ;

}) ;


eldel.addEventListener("mouseenter" , (event)=>{event.stopPropagation() ;
    eldel.style.transform = "scale(1.1)" ;
}) ;
eldel.addEventListener("mouseleave" ,  (event)=>{event.stopPropagation() ;
     eldel.style.transform = "scale(1)" ;
}) ;
eldel.addEventListener("mousedown" ,  (event)=>{event.stopPropagation() ;
    eldel.style.transform = "scale(0.85)" ;
}) ;
eldel.addEventListener("mouseup" ,  (event)=>{event.stopPropagation() ;
    eldel.style.transform = "scale(1)" ;
}) ;



function cToN(char)
{switch(char)
    {case '0' : return 0 ;
     case '1' : return 1 ;   
     case '2' : return 2 ;   
     case '3' : return 3 ;   
     case '4' : return 4 ;   
     case '5' : return 5 ;   
     case '6' : return 6 ;   
     case '7' : return 7 ;   
     case '8' : return 8 ;   
     case '9' : return 9 ;   
     case '+' : return -1 ;   
     case '-' : return -3 ;
     case '.' : return -5;   
      default : return -10 ;  
        

    }

}

function aToI(string)
{let length = string.length ;
 let index = string.indexOf('.') ;
 if(index = -1)
     index = length ;
 let num = 0 ;
 let place = 0 ;
 let negative = false ;
if(string[0] == '-')
    negative = true ;

if((string[0] == '+' )|| (string[0] == '-'))
{let string1 = string.slice(1) ;
string = string1 ;
length = string.length ;
index = string.indexOf('.') ;
}

for(let i = index-1 ; i > -1 ; --i)
{num += cToN(string[i]) * (10**place) ;
 ++place ;
  
}
place = -1 ;

for(let i = index+1 ; i < length ; ++i )
{num += cToN(string[i]) * (10**place)
--place ;

}
if(negative)
    num *= -1 ; 



return num ;





}


function indexOfAll(char , string = str)
{
    let indices = [] ;
    let length = string.length ;
    for(let i = 0 ; i < length ; ++i )
     {if(string[i] === char)
        {indices.push(i) ;
        }
     }      
     return indices ;
}


function startEndIndices(index , string = str)
{let startEnd = [] ;
 let dot = 0 ;
 let i = index-1 ;
 
 if(cToN(string[i]) != -5 )
   {if(cToN(string[i-1]) < 0 )
       return -1 ;
    else   
       dot = 1 ;

   }
 else if(cToN(string[i]) < 0 )
    return -1 ;
  
 --i ;

 while((i >-1) && (dot < 2))
 {if(cToN(string[i]) < 0 ) 
     {if(cToN(string[i])== -10)
           {startEnd.push(i+1) ;
            break ;
           }
      else if(cToN(string[i])== -5)
            ++dot ;
      else 
         startEnd.push(i) ;       
     }

 }

 if(dot == 2)
    return -1 ;
if(i == -1)
  startEnd.push(++i) ;  

startEnd.push(index-1) ;
dot = 0 ;

if(cToN(string[index+1]) == -10)
   return -1 ;
else if(cToN(string[index+1]) == -5)
   {dot = 1 ;
    startEnd.push(index+1) ; 
   }
else
   startEnd.push(index+1) ; 

   i = index+2 ;

while((i < length) && dot < 2)
    {if(cToN(string[i]) < 0)
      {if(cToN(string[i]) == -5)
         ++dot ;
       else 
          {startEnd.push(i-1) ;
            break ;
          }  
      }
    }   

if(dot == 2)
    return -1 ;
if(i == length)
    startEnd.push(length-1) ;

return startEnd ;

}

function stringSplice(string , start , deleteCount = 0 , insert = "")
  {let leftPart = string.slice(0 , start) ;
   let rightPart = string.slice(start + deleteCount ) ;
   return leftPart + insert + rightPart ;
  }

function cal1(string = str )
{ let indices = indexOfAll('/' , string)
  
    for(let index of indices)
    { let startEnd = startEndIndices(index , string ) ;
      let leftOp = string.slice(startEnd[0] , startEnd[1]+1) ;
      let rightOp = string.slice(startEnd[2] , startEnd[3]+1) ;
       
      let res = "" ;
     if( (leftOp / rightOp) > 0 ) 
        res = ( "+" + (leftOp / rightOp).toString() );
     else 
       res =  (leftOp/rightOp).toString() ;
      
       string = stringSplice(string  , startEnd[0] , startEnd[3]-startEnd[0]+1 , res ) ;

    }     

    indices = indexOfAll('*' , string)
  
    for(let index of indices)
    { let startEnd = startEndIndices(index , string ) ;
      let leftOp = string.slice(startEnd[0] , startEnd[1]+1) ;
      let rightOp = string.slice(startEnd[2] , startEnd[3]+1) ;
       
      let res = "" ;
     if( (leftOp * rightOp) > 0 ) 
        res = ( "+" + (leftOp * rightOp).toString() );
     else 
       res =  (leftOp*rightOp).toString() ;
      
       string = stringSplice(string  , startEnd[0] , startEnd[3]-startEnd[0]+1 , res ) ;

    }     

    indices = indexOfAll('+' , string)
  
    for(let index of indices)
    { let startEnd = startEndIndices(index , string ) ;
      let leftOp = string.slice(startEnd[0] , startEnd[1]+1) ;
      let rightOp = string.slice(startEnd[2] , startEnd[3]+1) ;
       
      let res = "" ;
     if( (leftOp + rightOp) > 0 ) 
        res = ( "+" + (leftOp + rightOp).toString() );
     else 
       res =  (leftOp+rightOp).toString() ;
      
       string = stringSplice(string  , startEnd[0] , startEnd[3]-startEnd[0]+1 , res ) ;

    }     

    indices = indexOfAll('-' , string)
  
    for(let index of indices)
    { let startEnd = startEndIndices(index , string ) ;
      let leftOp = string.slice(startEnd[0] , startEnd[1]+1) ;
      let rightOp = string.slice(startEnd[2] , startEnd[3]+1) ;
       
      let res = "-" ;
     if( (leftOp - rightOp) > 0 ) 
        res = ( "+" + (leftOp - rightOp).toString() );
     else 
       res =  (leftOp-rightOp).toString() ;
      
       string = stringSplice(string  , startEnd[0] , startEnd[3]-startEnd[0]+1 , res ) ;

    }     


return string ;


}

let eleq = document.querySelector(".eq")



eleq.addEventListener("click" , (event)=>{
    event.stopPropagation() ;
    str  = cal1(str) ;
    dsp.textContent = str ;
   
   }) ;
   
   
   eleq.addEventListener("mouseenter" , (event)=>{event.stopPropagation() ;
       eleq.style.transform = "scale(1.1)" ;
   }) ;
   eleq.addEventListener("mouseleave" ,  (event)=>{event.stopPropagation() ;
        eleq.style.transform = "scale(1)" ;
   }) ;
   eleq.addEventListener("mousedown" ,  (event)=>{event.stopPropagation() ;
       eleq.style.transform = "scale(0.85)" ;
   }) ;
   eleq.addEventListener("mouseup" ,  (event)=>{event.stopPropagation() ;
       eleq.style.transform = "scale(1)" ;
   }) ;
   
   