import { useId } from "react";
import { useAnecdoteActions } from "../store";

const Filter = () => {
  const id = useId();
  const { setFilter } = useAnecdoteActions();

  const handleChange = (event) => {
    setFilter(event.target.value);
  };

  const style = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "20px 0",
  };

  return (
    <div style={style}>
      <label htmlFor={id}>filter</label>
      <input
        id={id}
        name="filter"
        onChange={handleChange}
        data-testid="filter"
      />
    </div>
  );
};

export default Filter;
