import { TwitterFollowCard } from "./components/TwitterFollowCard";

function App() {
  const users = [
    {
      name: "Miguel Angel Duran",
      userName: "midudev",
      isFollowing: false,
    },

    {
      name: "Franco Costabile",
      userName: "costa_la12",
      isFollowing: true,
    },
    {
      name: "Leonel Messi",
      userName: "leo_messi",
      isFollowing: true,
    },
  ];
  return (
    <div className="flex justify-center bg-neutral-900 min-h-screen w-screen items-center flex-col">
      <div className="shadow rounded-2xl bg-neutral-800 py-3">
        {users.map((user, index) => (
          <TwitterFollowCard
            key={index}
            name={user.name}
            userName={user.userName}
            isFollowing={user.isFollowing}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
