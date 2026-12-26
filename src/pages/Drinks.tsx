import '../App.css';
import drinks from '../data/drinks.json';
import WordCard from "../components/WordCard";
import WordGrid from "../components/WordGrid";

function Drinks() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {drinks.map((drink) => {
          return (
            <WordCard
              key={drink.english}
              english={drink.english}
              polish={drink.polish}
              image={drink.image}
            />
          );
        })}
      </WordGrid>
    </main>
  )


}

export default Drinks