class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf(){
        return this.#cpf
    }

    nomeUp() {
        return this.nome.toUpperCase()
    }
    nomeLow() {
        return this.nome.toLowerCase()
    }

    enderecoUp() {
        return this.endereco.toUpperCase()
    }
    enderecoLow() {
        return this.endereco.toLowerCase()
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco{
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    estadoUp() {
        return this.estado.toUpperCase()
    }
    estadoLow() {
        return this.estado.toLowerCase()
    }
    cidadeUp() {
        return this.cidade.toUpperCase()
    }
    cidadeLow() {
        return this.cidade.toLowerCase()
    }
    ruaUp() {
        return this.rua.toUpperCase()
    }
    ruaLow() {
        return this.rua.toLowerCase()
    }

}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get pegarCnpj() {
        return this.#cnpj
    }

    detalhe() {
        let empresaTxt = "Razão Social: " + this.razaoSocial + "\nNome Fantasia: " + this.nomeFantasia + "\n-----------------------------------"
        for (let c of this.clientes) {
            empresaTxt += "\n\nNome: " + c.nome + "\nEstado: " + c.endereco.estado + " cidade: " + c.endereco.cidade + " número: " + c.endereco.numero
            for (let t of this.telefones) {
            empresaTxt += "\nddd: " + t.ddd + " número: " + t.numero
            }
        }
        return empresaTxt
    }

    enderecoUp() {
        return this.endereco.toUpperCase()
    }
    enderecoLow() {
        return this.endereco.toLowerCase()
    }
    nomeFantasiaUp() {
        return this.nomeFantasia.toUpperCase()
    }
    nomeFantasiaLow() {
        return this.nomeFantasia.toLowerCase()
    }
    razaoSocialUp() {
        return this.razaoSocial.toUpperCase()
    }
    razaoSocialLow() {
        return this.razaoSocial.toLowerCase()
    }
    clientesUp() {
        return this.clientes.toUpperCase()
    }
    clientesLow() {
        return this.clientes.toLowerCase()
    }
}

telEmp1 = new Telefone(12, 998887766)
telEmp2 = new Telefone(35, 998887766)
endEmp = new Endereco("SP", "São josé dos Campos", "Rua Iguape", 123)
empresa1 = new Empresa("123 LTDA", "Web Estoque", 80805238000123, endEmp)
empresa1.telefones.add(telEmp1)
empresa1.telefones.add(telEmp2)

endCl1 = new Endereco("SP", "Taubaté", "Rua Pavão", 88)
cliente1 = new Cliente("Alissa", 77757289068, endCl1)
telCl1 = new Telefone(12, 968719631)
telCl2 = new Telefone(11, 969115822)
cliente1.telefones.add(telCl1)
cliente1.telefones.add(telCl2)

endCl2 = new Endereco("SP", "São josé dos Campos", "Rua Antares", 56)
cliente2 = new Cliente("Breno", 82018131036, endCl2)
telCl3 = new Telefone(12, 966908469)
telCl4 = new Telefone(12, 983049580)
cliente2.telefones.add(telCl3)
cliente2.telefones.add(telCl4)

endCl3 = new Endereco("SP", "Jacareí", "Rua Gardênias", 74)
cliente3 = new Cliente("Cláudia", 88209051083, endCl3)
telCl5 = new Telefone(12, 966908469)
telCl6 = new Telefone(12, 983049580)
cliente3.telefones.add(telCl5)
cliente3.telefones.add(telCl6)

endCl4 = new Endereco("SP", "São josé dos Campos", "Rua Vladmir Herzog", 36)
cliente4 = new Cliente("Daniel", 30037368095, endCl4)
telCl7 = new Telefone(12, 966908469)
telCl8 = new Telefone(12, 983049580)
cliente4.telefones.add(telCl7)
cliente4.telefones.add(telCl8)

endCl5 = new Endereco("SP", "Mogi das Cruzes", "Rua Almas", 112)
cliente5 = new Cliente("Eduarda", 80262712032, endCl5)
telCl9 = new Telefone(12, 966908469)
telCl10 = new Telefone(12, 983049580)
cliente5.telefones.add(telCl9)
cliente5.telefones.add(telCl10)

empresa1.clientes.add(cliente1)
empresa1.clientes.add(cliente2)
empresa1.clientes.add(cliente3)
empresa1.clientes.add(cliente4)
empresa1.clientes.add(cliente5)

console.log(empresa1.detalhe())