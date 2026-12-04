export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">
        Eller Family Fantasy League
      </h1>

      <p className="text-lg mb-8">
        Welcome to the official family fantasy league website.
      </p>

      <div className="bg-slate-800 p-4 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-3">
          Current Standings
        </h2>

        <ol className="list-decimal pl-5">
          <li>Jonathan's Juggernauts (8-2)</li>
          <li>Steve's Squad (7-3)</li>
          <li>Dustin's Destroyers (6-4)</li>
        </ol>
      </div>

      <div className="bg-slate-800 p-4 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3">
          Hall of Champions
        </h2>

        <ul>
          <li>2026 - Jonathan's Juggernauts</li>
          <li>2025 - Steve's Squad</li>
          <li>2024 - Dustin's Destroyers</li>
        </ul>
      </div>
    </main>
  );
}
