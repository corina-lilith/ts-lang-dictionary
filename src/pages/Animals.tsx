import '../App.css';
import animals from '../data/animals.json';
import WordCard from "../components/WordCard";
import WordGrid from "../components/WordGrid";

function Animals() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {animals.map((animal) => {
          return (

            <WordCard
              key={animal.english}
              english={animal.english}
              polish={animal.polish}
              image={animal.image}
            />
          );
        })}
      </WordGrid>
    </main>
  );
}

export default Animals;