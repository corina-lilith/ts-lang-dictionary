import '../App.css';
import weather from '../data/weather.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';

function Weather() {
  return (
    <main className="contrainer mt-5">
      <WordGrid>
        {weather.map((weather) => {
          return (
            <WordCard
              key={weather.english}
              english={weather.english}
              polish={weather.polish}
              image={weather.image}
            />
          );
        })}
      </WordGrid>
    </main>
  );
}


export default Weather;