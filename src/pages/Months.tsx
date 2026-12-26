import '../App.css';
import months from '../data/months.json';
import MonthCard from "../components/MonthCard";
import WordGrid from "../components/WordGrid";

function Months() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {months.map((month) => {
          return (
            <MonthCard
              key={month.season}
              month={month.month}
              season={month.season}
              image={month.image}

            />
          )
        })}
      </WordGrid>
    </main>
  )

}

export default Months