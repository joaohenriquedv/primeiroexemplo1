const usuarios=[
{
nome:"João",
email:"joao@email.com",
status:"Ativo"
},

{
nome:"Maria",
email:"maria@email.com",
status:"Pendente"
},

{
nome:"Carlos",
email:"carlos@email.com",
status:"Bloqueado"
}
]

function listarUsuarios(){

usuarios.forEach((usuario)=>{

console.log("Nome: "+usuario.nome)

console.log("Email: "+usuario.email)

console.log("Status: "+usuario.status)

console.log("------------------")

})

}

function adicionarUsuario(nome,email,status){

usuarios.push({

nome:nome,
email:email,
status:status

})

}

function buscarUsuario(nome){

const usuarioEncontrado=usuarios.find((usuario)=>{

return usuario.nome===nome

})

if(usuarioEncontrado){

console.log("Usuario encontrado")

console.log(usuarioEncontrado)

}else{

console.log("Usuario não encontrado")

}

}

function removerUsuario(nome){

const novaLista=usuarios.filter((usuario)=>{

return usuario.nome!==nome

})

console.log(novaLista)

}

adicionarUsuario("Ana","ana@email.com","Ativo")

listarUsuarios()

buscarUsuario("Maria")

removerUsuario("Carlos")