import React, {useState} from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

function App(){
  const [selectedExercise, setSelectedExercise]=useState(null);
  const exercises = [
    {name: "Push Ups", type:"repetition"},
    {name: "Sit Ups", type:"repetition"},
    {name: "Plank", type:"duration"},
    {name: "Jump Rope", type:"duration"},
  ];

  const renderExercise = ()=> {
    if (!selectedExercise) return null;

    if (selectedExercise.type === "repetition"){
      return <RepetitionExercise name={selectedExercise.name}/>;
    }
    if (selectedExercise.type === "duration"){
      return <DurationExercise name={selectedExercise.name}/>;
    }
  };
  return (
    <div>
      <h1>Exercise Tracker</h1>
      {!selectedExercise &&
        exercises.map((exercise, index)=>(
          <button
            key={index}
            onClick={()=>setSelectedExercise(exercise)}
          >
            {exercise.name}
          </button>
        ))}
        {renderExercise()}
    </div>
  );
}

export default App;