const PokemonCard = ({nome, hp, tipo}) => (
    <div>
        <div>
            <h1>{nome}</h1> <h1>{hp}</h1>
        </div>
        <h2>Imagem</h2>
        <h1>{tipo}</h1>
    </div>
)

export { PokemonCard }