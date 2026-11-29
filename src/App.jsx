import React, { useState, useCallback, useMemo, memo } from "react";
import "./App.css";

const RegularComponent = memo(({ name }) => {
  console.log("RegularComponent перерисован");

  return <div>Привет, {name}!</div>;
});

const LogButton = memo(({ onClick }) => {
  console.log("LogButton перерисован");

  return <button onClick={onClick}>Добавить лог</button>;
});

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Иван");
  const [logs, setLogs] = useState([]);

  const handleAddLog = useCallback(() => {
    const newLog = `Лог создан в ${new Date().toLocaleTimeString()}`;
    setLogs(prev => [...prev, newLog]);
  }, []);

  const formattedLogs = useMemo(() => {
    console.log("Выполняется тяжелое вычисление formattedLogs...");
    
    return logs.map((log, index) => ({
      id: index,
      text: `[#${index + 1}] ${log}`,
      isEven: (index + 1) % 2 === 0
    }));
  }, [logs]); 

  const logCount = useMemo(() => {
    return logs.length;
  }, [logs]);

  return (
    <div style={{ padding: "30px" }}>

      <h2>Счетчик: {count}</h2>

      <button onClick={() => setCount(prev => prev + 1)}>
        Увеличить
      </button>

      <button onClick={() => setName(prev =>
        prev === "Иван" ? "Мария" : "Иван"
      )}>
        Сменить имя
      </button>

      <hr />

      <h3>React.memo</h3>
      <RegularComponent name={name} />

      <hr />

      <h3>useCallback</h3>
      <LogButton onClick={handleAddLog} />

      <h3>История логов (всего: {logCount}):</h3>

      <ul>
        {formattedLogs.map((item) => (
          <li 
            key={item.id} 
            style={{ color: item.isEven ? 'blue' : 'black' }}
          >
            {item.text}
          </li>
        ))}
      </ul>
      
      <p style={{ fontSize: '12px', color: 'gray' }}>
        Откройте консоль. При нажатии "Увеличить" или "Сменить имя" 
        сообщение "Выполняется тяжелое вычисление..." НЕ должно появляться.
      </p>
    </div>
  );
}

export default App;