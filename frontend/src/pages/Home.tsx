import SearchCard from "../components/SearchCard";

function Home() {
  return (
    <>
      <header>
        <h1>SkillSift</h1>
        <p>Find out what skills, technologies, and knowledge are most in demand for your job </p>
      </header>
      <p>
        Enter your chosen job title and location below and click search. SkillSift will search local
        job postings and return to you a complete list - and graphs - of the most in demand skills
        and technologies for your chosen job.{" "}
      </p>
      <SearchCard />
    </>
  );
}

export default Home;
