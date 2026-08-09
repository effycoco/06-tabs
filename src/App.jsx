import { useEffect, useState } from "react";
import Loading from "./components/Loading";
import JobInfo from "./components/JobInfo";
import ButtonContainer from "./components/ButtonContainer";

const url = 'https://www.course-api.com/react-tabs-project';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [jobs, setJobs] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  function changeJob(i) {
    setCurrentIndex(i);
  }
  async function getData() {
    setIsLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      setJobs(data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false)
      
    }
  }
  useEffect(() => {
    getData();
  }, [])
  if (isLoading) return <Loading /> ;
  return (
    <section className="jobs-center">
      <ButtonContainer
        jobs={jobs}
        currentIndex={currentIndex}
        changeJob={changeJob}
      />
      <JobInfo {...jobs[currentIndex]} />
    </section>
  );
};
export default App;
