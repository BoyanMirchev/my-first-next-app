type UserCardProps = {
  name: string;
  age: number;
};

export default function UserCard(props: UserCardProps) {
  return (
    <div className="mt-4 rounded border p-4">
      <h2 className="text-2xl font-bold">
        {props.name}
      </h2>

      <p>
        Възраст: {props.age}
      </p>
    </div>
  );
}