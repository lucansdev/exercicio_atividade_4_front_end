lista_nomes = ["lucas","bruna","helena","fred","amora"]

lista_nomes.unshift("nila")
lista_nomes.push("joão")

lista_nomes.pop()

console.log(lista_nomes)

novo_array = [2,4,6,8]

array_novo_map = novo_array.map(num => num * 2)

novo_array_filter = [1,3,5,7,9]

array_novo_filter = novo_array_filter.filter(num => num > 5)