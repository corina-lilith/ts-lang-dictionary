import '../App.css';
import hobbies from '../data/hobbies.json';
import WordCard from "../components/WordCard";
import WordGrid from "../components/WordGrid";

function Hobbies() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {hobbies.map((hobby) => {
          return (
            <WordCard
              key={hobby.english}
              english={hobby.english}
              polish={hobby.polish}
              image={hobby.image}
            />
          )
        })}
      </WordGrid>
    </main>
  )

}

export default Hobbies;