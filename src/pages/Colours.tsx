import '../App.css';
import colours from '../data/colours.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';

function Colours() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {colours.map((colour) => {
          return (
            <WordCard
              key={colour.english}
              english={colour.english}
              polish={colour.polish}
              image={colour.image}
            />
          );
        })}
      </WordGrid>
    </main>
  );
}

export default Colours;