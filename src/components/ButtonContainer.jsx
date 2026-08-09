const ButtonContainer = ({jobs,currentIndex, changeJob}) => {
  return (
    <div className="btn-container">
      {jobs.map((job, index) => (
        <button
          type="button"
          key={job.id}
          className={currentIndex===index?'job-btn active-btn':'job-btn'}
          onClick={() => changeJob(index)}
        >
          {job.company}
        </button>
      ))}
    </div>
  );
}

export default ButtonContainer