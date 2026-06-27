
import UserCard from "./UserCard";
import Counter from "./Counter";
import NameForm from "./NameForm";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <UserCard
      name="Боян"
      age={22}
      />

      <UserCard
      name="Иван"
      age={30}
      />

      <UserCard
      name="Петър"
      age={33}
      />

      <Counter />
      <NameForm />
    </main>


  );
}