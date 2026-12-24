const standings = [
  ["Andrew", 37.5],
  ["Jonathan", 33],
  ["Howard", 32],
  ["Ephraim", 30],
  ["Caleb", 26],
  ["Hannah", 20],
  ["Samuel", 19.5],
  ["Elijah", 18],
  ["Sarah/Lovelyn", 9],
];

export default function December13Summary() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-2">
        2027 Fantasy League Standings
      </h1>

      <h2 className="text-xl text-yellow-400 mb-8">
        December 13 Summary
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-slate-700">
            <tr>
              <th className="border border-slate-600 p-3">Rank</th>
              <th className="border border-slate-600 p-3">Owner</th>
              <th className="border border-slate-600 p-3">Score</th>
            </tr>
          </thead>

          <tbody>
            {standings.map(([owner, score], index) => (
              <tr key={owner}>
                <td className="border border-slate-600 p-3">
                  {index + 1}
                </td>
                <td className="border border-slate-600 p-3">
                  {owner}
                </td>
                <td className="border border-slate-600 p-3">
                  {score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <a
        href="/"
        className="inline-block mt-8 text-blue-400 underline"
      >
        Back to Home
      </a>
    </main>
  );
}