const rosters = {
  Andrew: [
    [3, "Quentin Coleman", "FR", "G", "Illinois"],
    [16, "Nolan Winter", "SR", "F", "Wisconsin"],
    [21, "Jacob Cofie", "JR", "F", "USC"],
    [34, "John Mobley", "JR", "G", "Ohio St"],
    [39, "Pharrel Payne", "SR", "F-C", "Maryland"],
    [52, "Josh Reed", "SR", "G-F", "Penn St."],
    [57, "Cale Jacobsen", "SR", "G", "Nebraska"],
    [70, "Roddy Gayle", "SR", "G", "Michigan"],
  ],

  Caleb: [
    [4, "Jordan Scott", "SO", "F", "Michigan St"],
    [15, "Aiden Sherrell", "JR", "F", "Indiana"],
    [22, "Rodney Rice", "SR", "G", "USC"],
    [33, "Amare Bynum", "SO", "F", "Ohio St"],
    [40, "Markus Burton", "SR", "G", "Indiana"],
    [51, "Stefan Vaaks", "SO", "G", "Illinois"],
    [58, "Tyrone Riley", "JR", "G", "Oregon"],
    [69, "Lathan Sommerville", "JR", "C", "Washington"],
  ],

  Elijah: [
    [6, "Darius Ratliff", "FR", "C", "USC"],
    [13, "Elliot Cadeau", "SR", "G", "Michigan"],
    [24, "Christian Gurdak", "FR", "C", "Rutgers"],
    [31, "LeJuan Watts", "SR", "G-F", "Washington"],
    [42, "Damon Wilkinson", "JR", "F", "Nebraska"],
    [49, "DJ Wagner", "SR", "G", "Maryland"],
    [60, "Brant Byers", "JR", "G-F", "Penn St."],
    [67, "Jack Karasinski", "SR", "F", "Northwestern"],
  ],

  Ephraim: [
    [1, "Jeremy Fears", "SR", "G", "Michigan St"],
    [18, "Trevin Jirak", "SO", "C", "Iowa"],
    [19, "Alijah Arenas", "SO", "G", "USC"],
    [36, "Braden Frager", "SO", "F", "Nebraska"],
    [37, "Jaylen Crocker-Johnson", "SR", "F", "Minnesota"],
    [54, "Xavier Booker", "SR", "F-C", "UCLA"],
    [55, "David Mirkovic", "SO", "F", "Illinois"],
    [72, "Antione West", "SO", "G", "Purdue"],
  ],

  Hannah: [
    [9, "Isaac Asuma", "JR", "G", "Minnesota"],
    [10, "Nikola Kusturica", "FR", "G-F", "UCLA"],
    [27, "Ethan Brown", "FR", "G", "Illinois"],
    [28, "Owen Foxwell", "SR", "G", "Wisconsin"],
    [45, "Jaylen Petty", "SO", "G", "UCLA"],
    [46, "Lino Mark", "SO", "G", "Rutgers"],
    [63, "Andrija Jelavic", "SO", "F", "Ohio St"],
    [64, "Austin Rapp", "JR", "F", "Wisconsin"],
  ],

  Howard: [
    [8, "Pryce Sandfort", "JR", "F", "Nebraska"],
    [11, "Jake West", "SO", "G", "Northwestern"],
    [26, "J.P. Estrella", "SR", "F", "Michigan"],
    [29, "Malique Ewin", "SR", "F", "Oregon"],
    [44, "Isaia Howard", "JR", "G", "Iowa"],
    [47, "Tayshawn Comer", "SR", "G", "Washington"],
    [62, "Cooper Koch", "SO", "F", "Iowa"],
    [65, "Bobby Durkin", "SR", "F", "Minnesota"],
  ],

  Jonathan: [
    [7, "Kyan Evans", "SR", "G", "Minnesota"],
    [12, "Ivan Juric", "SO", "F", "Penn St."],
    [25, "Nikola Dzepina", "SO", "F", "Washington"],
    [30, "Trent Perry", "JR", "G", "UCLA"],
    [43, "Justin Pippen", "JR", "G", "Ohio St"],
    [48, "Angelo Ciaravino", "JR", "G", "Northwestern"],
    [61, "Trey McKenney", "SO", "G", "Michigan"],
    [66, "Okku Federiko", "JR", "F", "Northwestern"],
  ],

  Samuel: [
    [2, "Daniel Jacobsen", "JR", "C", "Purdue"],
    [17, "Tomislav Ivisic", "JR", "C", "Illinois"],
    [20, "Adonis Ratliff", "FR", "F", "USC"],
    [35, "Joe Philon", "FR", "G-F", "UCLA"],
    [38, "Eric Dailey", "SR", "G-F", "UCLA"],
    [53, "Cam Ward", "SO", "F", "Michigan St"],
    [56, "Taylor Bol Bowen", "SR", "F", "Oregon"],
    [71, "C.J. Cox", "JR", "G", "Purdue"],
  ],

  "Sarah / Lovelyn": [
    [5, "Moustapha Thiam", "JR", "C", "Michigan"],
    [14, "Andrej Stojakovic", "SR", "G", "Illinois"],
    [23, "Ryan Beasley", "SR", "G", "Washington"],
    [32, "Coen Carr", "SR", "F", "Michigan St"],
    [41, "Roko Prkacin", "SR", "F", "Penn St."],
    [50, "Fred Payne", "SR", "G", "Oregon"],
    [59, "Samet Yigitoglu", "JR", "C", "Indiana"],
    [68, "Eian Elmer", "SR", "F-G", "Wisconsin"],
  ]
};

export default function Rosters() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        2027 Fantasy League Rosters
      </h1>

      {Object.entries(rosters).map(([owner, players]) => (
        <section key={owner} className="mb-10">
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">
            {owner}
          </h2>

          <table className="w-full border-collapse border border-slate-600">
            <thead>
              <tr className="bg-slate-800">
                <th className="border p-2">Pick</th>
                <th className="border p-2">Player</th>
                <th className="border p-2">Yr</th>
                <th className="border p-2">Pos</th>
                <th className="border p-2">School</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p[0]}>
                  <td className="border p-2">{p[0]}</td>
                  <td className="border p-2">{p[1]}</td>
                  <td className="border p-2">{p[2]}</td>
                  <td className="border p-2">{p[3]}</td>
                  <td className="border p-2">{p[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </main>
  );
}