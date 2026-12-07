export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">
        Eller Family Fantasy League
      </h1>

      <p className="mb-6">
        Welcome to the official family fantasy league website.
      </p>

      <a
        href="/rosters"
        className="text-blue-400 underline text-xl"
      >
        View 2027 Rosters
      </a>
    </main>
  );
}
