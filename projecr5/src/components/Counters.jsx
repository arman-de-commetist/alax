import React, { useState, useEffect } from "react";

export default function Counters() {
  const [success, setSuccess] = useState(() => Number(localStorage.getItem("success")) || 0);
  const [error, setError] = useState(() => Number(localStorage.getItem("error")) || 0);

  useEffect(() => {
    localStorage.setItem("success", success);
    localStorage.setItem("error", error);
  }, [success, error]);

  return (
    <div>
      <h2>📊 Счётчики</h2>
      <p>Успехи: {success}</p>
      <p>Ошибки: {error}</p>
      <button onClick={() => setSuccess(success + 1)}>+ Успех</button>
      <button onClick={() => setError(error + 1)}>+ Ошибка</button>
      <button onClick={() => { setSuccess(0); setError(0); }}>Сбросить</button>
    </div>
  );
}
