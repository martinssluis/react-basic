const hobbies = ["Assistir filmes", "Ler Livros", "Jogar Videogames"];

export const Hobbies= ()=> {

    const [hobbyPreferido, ...outrosHobbies] = hobbies;
    const novosHobbies = ["Futebol", "Barzinho"];
    const meusHobbies = [
        ...outrosHobbies,
        ...novosHobbies
    ]

    return(

    <div>

    <p>Estes são meus hobbies:</p>
   <ul className="list-disc pl-10">
    <li className="font-bold">{hobbyPreferido}</li>
    {meusHobbies.map((meuHobby, index) =>(
        <li key={`hobby-${index}`}>{meuHobby}</li>
    ))}
   </ul>

   </div>
    );
};