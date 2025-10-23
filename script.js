
const form = document.getElementById('form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const passwordConfirm = document.getElementById('password-confirm')

form.addEventListener("submit", (Event) =>{
    Event.preventDefault();
    checkForm()
    
})

username.addEventListener("blur", () =>{
    checkInputUsername()
})

email.addEventListener("blur", () =>{
    checkInputEmail()
})

password.addEventListener("blur", () =>{ 
    checkInputPassword()
})




function checkInputUsername(){
    const usernameValue = username.value;

    if(usernameValue === ""){
        errorInput(username, "Campo vazio!")
    }else{
        const formItem = username.parentElement;
        formItem.className = "form-content"
    }
}

function checkInputEmail(){
    const emailValue = email.value

    if(emailValue === ""){
        errorInput(email, "Campo obrigatório")
    }else{
        const formItem = email.parentElement;
        formItem.className = "form-content"
    }
}

function checkInputPassword(){
    const passwordValue = password.value

    if(passwordValue === ""){
        errorInput(password, "Campo obrigatório")
    }else if(passwordValue.length < 8){
        errorInput(password, "A senha precisa ter no mínimo 8 caracteres")
    }else{
        const formItem = password.parentElement
        formItem.className = "form-content"
    }
}

function checkInputPasswordConfirm(){
    const passwordValue = password.value
    const confirmPasswordValue = passwordConfirm.value

    if(confirmPasswordValue === ""){
        errorInput(passwordConfirm, "Confirme sua senha!")
    }else if(confirmPasswordValue !== passwordValue){
        errorInput(passwordConfirm, "A senha esta errada")
    }else{
        const formItem = passwordConfirm.parentElement
        formItem.className = "form-content"
    }
}

function checkForm(){
    checkInputUsername();
    checkInputEmail()
    checkInputPassword()
    checkInputPasswordConfirm()

    const formItems = form.querySelectorAll(".form-content")
    const isValid = [...formItems].every( (item) =>{
        return item.className === "form-content"
    })
    
    if(isValid){
        alert('Cadastrado!')
    }
}

function errorInput(input, message){
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector('a')

    textMessage.innerText = message;

    formItem.className = "form-content error"
}