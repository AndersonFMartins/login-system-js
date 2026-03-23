// LOGIN
const loginForm = document.getElementById("loginForm")



if(loginForm){

    loginForm.addEventListener("submit", function(e){
        e.preventDefault()

        const email = document.getElementById("email").value
        const senha = document.getElementById("senha").value

        const sucesso = loginUser(email, senha)

        if(sucesso){
            window.location.href = "dashboard.html"
        }else{
            const message = document.getElementById("message")

            if(sucesso){
            window.location.href = "dashboard.html"
            }else{
            message.textContent = "Email ou senha inválidos"
            message.className = "message error"
            }
        }
    })

}

// CADASTRO
const registerForm = document.getElementById("registerForm")

if(registerForm){

    registerForm.addEventListener("submit", function(e){
        e.preventDefault()

        const nome = document.getElementById("nome").value
        const email = document.getElementById("email").value
        const senha = document.getElementById("senha").value

        registerUser(nome, email, senha)

        const message = document.getElementById("message")

        registerUser(nome, email, senha)

        message.textContent = "Cadastro realizado com sucesso!"
        message.className = "message success"

        setTimeout(() => {
        window.location.href = "index.html"
        }, 1500)

        window.location.href = "index.html"
    })

}

// DASHBOARD
const userName = document.getElementById("userName")

if(userName){

    const user = getLoggedUser()

    if(!user){
        window.location.href = "index.html"
    }else{
        userName.textContent = user.nome
    }

}

// LOGOUT
const logoutBtn = document.getElementById("logout")

if(logoutBtn){

    logoutBtn.addEventListener("click", function(){
        logoutUser()
        window.location.href = "index.html"
    })

}