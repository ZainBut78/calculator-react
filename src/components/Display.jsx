const Display = ({ firstNum, operator, display }) => {
  return (
    
    <div className="text-right px-6 pt-8 pb-6">

       
      <p className="text-gray-500 text-sm mb-2 h-5 tracking-widest">
        {firstNum && operator ? `${firstNum} ${operator}` : ""}
      </p>

      
      <p className={`text-white font-thin tracking-wider ${
        display.length > 9 ? "text-3xl" : "text-6xl"
      }`}>
        {display}
      </p>

    </div>
  );
};

export default Display;