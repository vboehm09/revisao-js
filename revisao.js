const pessoa1 = {
    nome: 'João',
    idade: 16,
    falar: function() {
        console.log("Meu nome é " + this.nome + " e minha idade é " + this.idade);
    }
}
pessoa1.falar(); 

const usuario = {
    nomeUsuario: 'João',
    logar: function() {
        setTimeout(() => {
            console.log("O nome do usuário é " + this.nomeUsuario);            
        }, 1000);
    }
}
usuario.logar(); 

const pessoa = {
    nome: 'Carlos',
    falar() {
        console.log("Meu nome é " + this.nome);
        
    }
};
pessoa.falar();