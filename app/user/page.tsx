type User = {
    id: number;
    name: string;
    age: number;
};

async function getUsers(): Promise<User[]> {
  return [
    {
      id: 1,
      name: "Боян",
      age: 22,
    },
    {
      id: 2,
      name: "Иван",
      age: 30,
    },
    {
      id: 3,
      name: "Петър",
      age: 33,
    },
  ];
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen p-8">
      <h1 className="mb-6 text-4xl font-bold">
        Потребители
      </h1>

      {users.map((user) => (
        <div
          key={user.id}
          className="mb-4 rounded border p-4"
        >
          <h2 className="text-2xl font-bold">
            {user.name}
          </h2>

          <p>
            Възраст: {user.age}
          </p>
        </div>
      ))}
    </main>
  );
}