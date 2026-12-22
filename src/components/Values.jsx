import { values } from "../data/values.js";
import ValueCard from "./ValueCard.jsx";
import "./Values.css";

const Values = () => {
  return (
    <div className="values-container">
      <div className="values-grid">
        {values.map((value, index) => (
          <ValueCard
            key={value.id}
            backgroundImage={value.image}
            title={value.title}
            index={index}
          >
            {value.text}
          </ValueCard>
        ))}
      </div>
    </div>
  );
};

export default Values;
