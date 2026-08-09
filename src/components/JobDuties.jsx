import { v4 as uuidv4 } from 'uuid';
import { FaAngleDoubleRight } from "react-icons/fa";
const JobDuties = ({ duties }) => {
  const dutiesWithId = duties.map(duty => ({
    id: uuidv4(),
    text: duty
  }));
  return (
    <div>
      {dutiesWithId.map((duty) => (
        <div key={duty.id} className="job-desc">
          <FaAngleDoubleRight className="job-icon" />
          <p>{duty.text}</p>
        </div>
      ))}
    </div>
  )
}

export default JobDuties