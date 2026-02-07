import { useState } from "react";

export const TwitterFollowCard = ({ userName, name }) => {
  const addArroba = (userName) => `@${userName}`; // Funcnion que agrega el arroba al userName

  const [isFollowing, setIsFollowing] = useState(false);
  const [isHover, setIsHover] = useState(false);

  return (
    <article className="text-white mx-20 my-3 flex items-center justify-between w-72 md:w-96">
      <header className="flex items-center gap-2">
        <img
          src={`https://unavatar.io/${userName}`}
          alt="Avatar de Twiter"
          className="w-12 h-12 rounded-full"
        />
        <div className="flex flex-col">
          <strong>{name}</strong>
          <span className="text-neutral-300">{addArroba(userName)}</span>
        </div>
      </header>
      <aside>
        {isFollowing ? (
          <button
            className="bg-black border border-white rounded-2xl text-blue-400 px-5 py-1 font-bold cursor-pointer hover:border-red-800 hover:text-red-800 hover:bg-red-950/50 transition-all"
            onClick={() => setIsFollowing(false)}
            onMouseOver={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
          >
            {isHover ? "Dejar de seguir" : "Siguiendo"}
          </button>
        ) : (
          <button
            className="bg-white rounded-2xl text-black px-5 py-1 font-bold cursor-pointer"
            onClick={() => setIsFollowing(true)}
          >
            Seguir
          </button>
        )}
      </aside>
    </article>
  );
};
