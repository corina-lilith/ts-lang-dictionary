import '../App.css';
import time from '../data/timeHome.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';

function Time() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {time.map((time) => {
          return (
            <WordCard
              key={time.english}
              english={time.english}
              polish={time.polish}
              image={time.image}

            />
          );
        })}
      </WordGrid>
    </main>
  )

}

export default Time;