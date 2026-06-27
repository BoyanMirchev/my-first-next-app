export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">
        Потребител № {id}
      </h1>
    </main>
  );
}