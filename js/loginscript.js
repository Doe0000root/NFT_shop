const login_form = document.getElementById("login_form");
const login_button = document.getElementById("login_form_submit");
const login_error_msg = document.getElementById("login_error_msg");
const user = 'admin';
const password =  '12345';
login_button.addEventListener("click", (e) => {
    e.preventDefault();
    const username = login_form.username.value;
    const password = login_form.password.value;
    function check(){
        if(username === user && password === password){
            alert("Redirecting...");
            location.reload();
            document.location.href = 'index.html';
        }
        else{
            login_error_msg.style.opacity = 1;
        }
    }
    check();
})
