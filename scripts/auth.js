// Salvar usuário (cadastro)
function registerUser(nome, email, senha){

    const user = {
        nome,
        email,
        senha
    }

    localStorage.setItem("user", JSON.stringify(user))
}

// Fazer login
function loginUser(email, senha){

    const user = JSON.parse(localStorage.getItem("user"))

    if(user && user.email === email && user.senha === senha){

        localStorage.setItem("loggedUser", JSON.stringify(user))
        return true
    }

    return false
}

// Pegar usuário logado
function getLoggedUser(){
    return JSON.parse(localStorage.getItem("loggedUser"))
}

// Logout
function logoutUser(){
    localStorage.removeItem("loggedUser")
}