import React, { useState } from "react";

export const CajaMouse = () => {
  const [color, setColor] = useState("indigo-600");

  return (
    <div
      className={`my-3 mx-auto w-52 h-28 ${color} rounded-2xl cursor-pointer text-center`}
      onMouseOver={() => setColor("bg-red-600")}
      onMouseOut={() => setColor("bg-indigo-600")}
    >
      Mouse por aqui!!!
    </div>
  );
};