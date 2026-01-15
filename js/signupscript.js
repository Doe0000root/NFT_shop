const login_form = document.getElementById("login_form");
const login_button = document.getElementById("login_form_submit");
const login_error_msg = document.getElementById("login_error_msg");

function login_button(){
	login_button.addEventListener("click", (e) => {
		const username = login_form.username.value;
		const password = login_form.password.value;

		if(username === null  || password === null){
			return username

		}
		else{
			return 0
		}
	}
}
}