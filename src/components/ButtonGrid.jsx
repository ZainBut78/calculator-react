const buttons = [
  { label: "C",   value: "AC", type: "action" },
  { label: "%",   value: "%",  type: "action" },
  { label: "/",   value: "/",  type: "operator" },
  { label: "×",   value: "*",  type: "operator" },

  { label: "7", value: "7", type: "number" },
  { label: "8", value: "8", type: "number" },
  { label: "9", value: "9", type: "number" },
  { label: "−", value: "-", type: "operator" },

  { label: "4", value: "4", type: "number" },
  { label: "5", value: "5", type: "number" },
  { label: "6", value: "6", type: "number" },
  { label: "+", value: "+", type: "operator" },

  { label: "1", value: "1", type: "number" },
  { label: "2", value: "2", type: "number" },
  { label: "3", value: "3", type: "number" },
  
  { label: "=", value: "=", type: "equals" },

  { label: "0", value: "0", type: "zero" },
  { label: ".", value: ".", type: "number" },
];

const ButtonGrid = ({ onButtonClick }) => {
   
  const getTextColor = (type, value) => {
    if (value === "=") return "text-white";
    if (type === "operator") return "text-white";
    if (type === "action") return "text-white";
    return "text-white";  
  };

   
  const getBg = (type, value) => {
    if (value === "=") return "bg-pink-500 hover:bg-pink-400";  
    return "hover:bg-white/10 active:bg-white/20";  
  };

  return (
    
    <div className="grid grid-cols-4 border-t border-white/10">

      {buttons.map((btn, index) => {
        
        if (btn.value === "=") {
          return (
            <button
              key={index}
              onClick={() => onButtonClick(btn.value, btn.type)}
              className={`
                row-span-2 col-start-4
                flex items-center justify-center
                text-2xl font-light text-white
                bg-pink-500 hover:bg-pink-400
                border-l border-white/10
                transition-all duration-150
                h-full min-h-[7rem]
              `}
            >
              {btn.label}
            </button>
          );
        }

         
        if (btn.type === "zero") {
          return (
            <button
              key={index}
              onClick={() => onButtonClick(btn.value, btn.type)}
              className={`
                col-span-2
                flex items-center justify-start px-8
                text-2xl font-light text-white
                ${getBg(btn.type, btn.value)}
                border-t border-r border-white/10
                transition-all duration-150
                h-28
              `}
            >
              {btn.label}
            </button>
          );
        }

        
        return (
          <button
            key={index}
            onClick={() => onButtonClick(btn.value, btn.type)}
            className={`
              flex items-center justify-center
              text-2xl font-light
              ${getTextColor(btn.type, btn.value)}
              ${getBg(btn.type, btn.value)}
              border-r border-b border-white/10
              transition-all duration-150
              h-28
              last:border-r-0
            `}
          >
            {btn.label}
          </button>
        );
      })}

    </div>
  );
};

export default ButtonGrid;