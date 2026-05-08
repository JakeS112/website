// ===== Render Workouts =====
function renderWorkouts() {
  const player = players[selectedPlayerIndex];
  workoutsContainer.innerHTML = "";

  player.workouts.forEach((workout) => {
    const workoutDiv = document.createElement("div");
    workoutDiv.className = "workout-card";

    const title = document.createElement("h4");
    title.textContent = workout.name;
    workoutDiv.appendChild(title);

    // Show lifts
    const liftsDiv = document.createElement("div");
    workout.lifts.forEach((lift) => {
      const p = document.createElement("p");
      p.textContent = `${lift.exercise} — ${lift.sets}x${lift.reps}`;
      liftsDiv.appendChild(p);
    });

    workoutDiv.appendChild(liftsDiv);

    // Inputs
    const exerciseInput = document.createElement("input");
    exerciseInput.placeholder = "Exercise Name";

    const setsInput = document.createElement("input");
    setsInput.type = "number";
    setsInput.placeholder = "Sets";

    const repsInput = document.createElement("input");
    repsInput.type = "number";
    repsInput.placeholder = "Reps";

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add Lift";

    addBtn.addEventListener("click", () => {
      const exercise = exerciseInput.value.trim();
      const sets = Number(setsInput.value);
      const reps = Number(repsInput.value);

      if (!exercise || !sets || !reps) return;

      workout.lifts.push({ exercise, sets, reps });

      savePlayers();
      renderWorkouts(); // only refresh modal
    });

    workoutDiv.appendChild(exerciseInput);
    workoutDiv.appendChild(setsInput);
    workoutDiv.appendChild(repsInput);
    workoutDiv.appendChild(addBtn);

    workoutsContainer.appendChild(workoutDiv);
  });
}