let uname=document.querySelector('#uname');
        let pass=document.querySelector('#pass');
        let login=document.querySelector('#login');
        login.addEventListener('submit',(event) => {
            event.preventDefault();
            if(  uname.value === "deepak" && pass.value ==="123" )
            {
                alert("login successfull");
            }
            else{
                alert("login unsuccessfull");
            }
            login.submit();
        })