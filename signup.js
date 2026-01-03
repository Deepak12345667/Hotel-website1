let signup=document.querySelector('button');
            let name=document.querySelector('#username');
            let address=document.querySelector('#address');
            let phone=document.querySelector('#phone');
            let information=document.querySelector('#information');
            let creatpass=document.querySelector('#creatpass');
            let confirmpass=document.querySelector('#confirmpass'); 
            
            signup.addEventListener('click',()=>{  
                if(nam.value==''){
                    information.innerHTML="please fill the all box";     
                     information.style.color='red';           
                }else if(address.value==''){
                    information.innerHTML="please fill the all box"; 
                    information.style.color='red';                 
                }else if(phone.value==''){
                    information.innerHTML="please fill the all box";  
                    information.style.color='red';                
                }else if(creatpass.value==''){
                    information.innerHTML="please fill the all box"; 
                    information.style.color='red';                 
                }else if(confirmpass.value==''){
                    information.innerHTML="please fill the all box"; 
                    information.style.color='red';                 
                }else if(adhar.value==''){
                    information.innerHTML="please fill the all box"; 
                    information.style.color='red';                 
                }else if(creatpass.value !== confirmpass.value)  
                {
                    information.innerHTML="password unmatched";    
                    information.style.color='red';      
                }else if(nam.value=='' && address.value=='' && phone.value=='' && adhar.value=='' && creatpass.value=='' && confirmpass.value=='' )
                {
               information.innerHTML="please fill  boxes"; 
               information.style.color='red';
                }        
                else{
                    alert("signup success");
                }                                          
            });