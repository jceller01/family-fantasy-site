// December 13, 2026 snapshot from the league's Dec 13 Summary worksheet.
const data = {
  "standings": [
    {
      "owner": "Andrew",
      "REB": 9.0,
      "AST": 5.0,
      "STL": 9.0,
      "BLK": 6.5,
      "PTS": 8.0,
      "Total": 37.5
    },
    {
      "owner": "Jonathan",
      "REB": 6.0,
      "AST": 9.0,
      "STL": 6.0,
      "BLK": 5.0,
      "PTS": 7.0,
      "Total": 33.0
    },
    {
      "owner": "Howard",
      "REB": 7.0,
      "AST": 6.0,
      "STL": 6.0,
      "BLK": 8.0,
      "PTS": 5.0,
      "Total": 32.0
    },
    {
      "owner": "Ephraim",
      "REB": 3.0,
      "AST": 7.5,
      "STL": 8.0,
      "BLK": 2.5,
      "PTS": 9.0,
      "Total": 30.0
    },
    {
      "owner": "Caleb",
      "REB": 8.0,
      "AST": 3.5,
      "STL": 2.0,
      "BLK": 6.5,
      "PTS": 6.0,
      "Total": 26.0
    },
    {
      "owner": "Hannah",
      "REB": 4.0,
      "AST": 7.5,
      "STL": 4.0,
      "BLK": 2.5,
      "PTS": 2.0,
      "Total": 20.0
    },
    {
      "owner": "Samuel",
      "REB": 1.5,
      "AST": 2.0,
      "STL": 6.0,
      "BLK": 9.0,
      "PTS": 1.0,
      "Total": 19.5
    },
    {
      "owner": "Elijah",
      "REB": 5.0,
      "AST": 3.5,
      "STL": 3.0,
      "BLK": 2.5,
      "PTS": 4.0,
      "Total": 18.0
    },
    {
      "owner": "Sar/Lov",
      "REB": 1.5,
      "AST": 1.0,
      "STL": 1.0,
      "BLK": 2.5,
      "PTS": 3.0,
      "Total": 9.0
    }
  ],
  "totals": [
    {
      "owner": "Andrew",
      "REB": 67.0,
      "AST": 30.0,
      "STL": 15.0,
      "BLK": 7.0,
      "PTS": 175.0
    },
    {
      "owner": "Caleb",
      "REB": 60.0,
      "AST": 24.0,
      "STL": 9.0,
      "BLK": 7.0,
      "PTS": 150.0
    },
    {
      "owner": "Elijah",
      "REB": 52.0,
      "AST": 24.0,
      "STL": 10.0,
      "BLK": 5.0,
      "PTS": 131.0
    },
    {
      "owner": "Ephraim",
      "REB": 47.0,
      "AST": 36.0,
      "STL": 13.0,
      "BLK": 5.0,
      "PTS": 182.0
    },
    {
      "owner": "Hannah",
      "REB": 49.0,
      "AST": 36.0,
      "STL": 11.0,
      "BLK": 5.0,
      "PTS": 121.0
    },
    {
      "owner": "Howard",
      "REB": 56.0,
      "AST": 35.0,
      "STL": 12.0,
      "BLK": 8.0,
      "PTS": 148.0
    },
    {
      "owner": "Jonathan",
      "REB": 55.0,
      "AST": 48.0,
      "STL": 12.0,
      "BLK": 6.0,
      "PTS": 174.0
    },
    {
      "owner": "Samuel",
      "REB": 46.0,
      "AST": 23.0,
      "STL": 12.0,
      "BLK": 15.0,
      "PTS": 73.0
    },
    {
      "owner": "Sar/Lov",
      "REB": 46.0,
      "AST": 22.0,
      "STL": 8.0,
      "BLK": 5.0,
      "PTS": 124.0
    }
  ],
  "categories": {
    "Rebounds": [
      {
        "owner": "Andrew",
        "score": 9.0,
        "players": [
          {
            "name": "Nolan Winter",
            "school": "Wisconsin",
            "value": 18.0
          },
          {
            "name": "Pharrel Payne",
            "school": "Maryland",
            "value": 17.0
          },
          {
            "name": "Quentin Coleman",
            "school": "Illinois",
            "value": 12.0
          },
          {
            "name": "Roddy Gayle",
            "school": "Michigan",
            "value": 12.0
          },
          {
            "name": "Jacob Cofie",
            "school": "USC",
            "value": 8.0
          }
        ],
        "total": 67.0
      },
      {
        "owner": "Caleb",
        "score": 8.0,
        "players": [
          {
            "name": "Aiden Sherrell",
            "school": "Indiana",
            "value": 21.0
          },
          {
            "name": "Jordan Scott",
            "school": "Michigan St",
            "value": 13.0
          },
          {
            "name": "Amare Bynum",
            "school": "Ohio St",
            "value": 10.0
          },
          {
            "name": "Lathan Sommerville",
            "school": "Washington",
            "value": 10.0
          },
          {
            "name": "Stefan Vaaks",
            "school": "Illinois",
            "value": 6.0
          }
        ],
        "total": 60.0
      },
      {
        "owner": "Howard",
        "score": 7.0,
        "players": [
          {
            "name": "J.P. Estrella",
            "school": "Michigan",
            "value": 18.0
          },
          {
            "name": "Malique Ewin",
            "school": "Oregon",
            "value": 13.0
          },
          {
            "name": "Pryce Sandfort",
            "school": "Nebraska",
            "value": 12.0
          },
          {
            "name": "Jake West",
            "school": "Northwestern",
            "value": 7.0
          },
          {
            "name": "Cooper Koch",
            "school": "Iowa",
            "value": 6.0
          }
        ],
        "total": 56.0
      },
      {
        "owner": "Jonathan",
        "score": 6.0,
        "players": [
          {
            "name": "Trey McKenney",
            "school": "Michigan",
            "value": 15.0
          },
          {
            "name": "Trent Perry",
            "school": "UCLA",
            "value": 12.0
          },
          {
            "name": "Ivan Juric",
            "school": "Penn St.",
            "value": 12.0
          },
          {
            "name": "Justin Pippen",
            "school": "Ohio St",
            "value": 8.0
          },
          {
            "name": "Nikola Dzepina",
            "school": "Washington",
            "value": 8.0
          }
        ],
        "total": 55.0
      },
      {
        "owner": "Elijah",
        "score": 5.0,
        "players": [
          {
            "name": "LeJuan Watts",
            "school": "Washington",
            "value": 15.0
          },
          {
            "name": "Jack Karasinski",
            "school": "Northwestern",
            "value": 13.0
          },
          {
            "name": "Elliot Cadeau",
            "school": "Michigan",
            "value": 10.0
          },
          {
            "name": "Damon Wilkinson",
            "school": "Nebraska",
            "value": 9.0
          },
          {
            "name": "Christian Gurdak",
            "school": "Rutgers",
            "value": 5.0
          }
        ],
        "total": 52.0
      },
      {
        "owner": "Hannah",
        "score": 4.0,
        "players": [
          {
            "name": "Andrija Jelavic",
            "school": "Ohio St",
            "value": 16.0
          },
          {
            "name": "Isaac Asuma",
            "school": "Minnesota",
            "value": 9.0
          },
          {
            "name": "Lino Mark",
            "school": "Rutgers",
            "value": 9.0
          },
          {
            "name": "Austin Rapp",
            "school": "Wisconsin",
            "value": 8.0
          },
          {
            "name": "Jaylen Petty",
            "school": "UCLA",
            "value": 7.0
          }
        ],
        "total": 49.0
      },
      {
        "owner": "Ephraim",
        "score": 3.0,
        "players": [
          {
            "name": "Jaylen Crocker-Johnson",
            "school": "Minnesota",
            "value": 14.0
          },
          {
            "name": "Xavier Booker",
            "school": "UCLA",
            "value": 10.0
          },
          {
            "name": "Alijah Arenas",
            "school": "USC",
            "value": 8.0
          },
          {
            "name": "David Mirkovic",
            "school": "Illinois",
            "value": 8.0
          },
          {
            "name": "Braden Frager",
            "school": "Nebraska",
            "value": 7.0
          }
        ],
        "total": 47.0
      },
      {
        "owner": "Samuel",
        "score": 1.5,
        "players": [
          {
            "name": "Tomislav Ivisic",
            "school": "Illinois",
            "value": 11.0
          },
          {
            "name": "C.J. Cox",
            "school": "Purdue",
            "value": 10.0
          },
          {
            "name": "Eric Dailey",
            "school": "UCLA",
            "value": 9.0
          },
          {
            "name": "Cam Ward",
            "school": "Michigan St",
            "value": 8.0
          },
          {
            "name": "Joe Philon",
            "school": "UCLA",
            "value": 8.0
          }
        ],
        "total": 46.0
      },
      {
        "owner": "Sar/Lov",
        "score": 1.5,
        "players": [
          {
            "name": "Samet Yigitoglu",
            "school": "Indiana",
            "value": 16.0
          },
          {
            "name": "Ryan Beasley",
            "school": "Washington",
            "value": 8.0
          },
          {
            "name": "Andrej Stojakovic",
            "school": "Illinois",
            "value": 8.0
          },
          {
            "name": "Eian Elmer",
            "school": "Wisconsin",
            "value": 8.0
          },
          {
            "name": "Coen Carr",
            "school": "Michigan St",
            "value": 6.0
          }
        ],
        "total": 46.0
      }
    ],
    "Assists": [
      {
        "owner": "Jonathan",
        "score": 9.0,
        "players": [
          {
            "name": "Trent Perry",
            "school": "UCLA",
            "value": 14.0
          },
          {
            "name": "Kyan Evans",
            "school": "Minnesota",
            "value": 13.0
          },
          {
            "name": "Justin Pippen",
            "school": "Ohio St",
            "value": 9.0
          },
          {
            "name": "Nikola Dzepina",
            "school": "Washington",
            "value": 8.0
          },
          {
            "name": "Okku Federiko",
            "school": "Northwestern",
            "value": 4.0
          }
        ],
        "total": 48.0
      },
      {
        "owner": "Ephraim",
        "score": 7.5,
        "players": [
          {
            "name": "Jeremy Fears",
            "school": "Michigan St",
            "value": 16.0
          },
          {
            "name": "Alijah Arenas",
            "school": "USC",
            "value": 6.0
          },
          {
            "name": "David Mirkovic",
            "school": "Illinois",
            "value": 6.0
          },
          {
            "name": "Antione West",
            "school": "Purdue",
            "value": 4.0
          },
          {
            "name": "Trevin Jirak",
            "school": "Iowa",
            "value": 4.0
          }
        ],
        "total": 36.0
      },
      {
        "owner": "Hannah",
        "score": 7.5,
        "players": [
          {
            "name": "Jaylen Petty",
            "school": "UCLA",
            "value": 8.0
          },
          {
            "name": "Ethan Brown",
            "school": "Illinois",
            "value": 8.0
          },
          {
            "name": "Owen Foxwell",
            "school": "Wisconsin",
            "value": 7.0
          },
          {
            "name": "Lino Mark",
            "school": "Rutgers",
            "value": 7.0
          },
          {
            "name": "Isaac Asuma",
            "school": "Minnesota",
            "value": 6.0
          }
        ],
        "total": 36.0
      },
      {
        "owner": "Howard",
        "score": 6.0,
        "players": [
          {
            "name": "Jake West",
            "school": "Northwestern",
            "value": 13.0
          },
          {
            "name": "Pryce Sandfort",
            "school": "Nebraska",
            "value": 7.0
          },
          {
            "name": "Bobby Durkin",
            "school": "Minnesota",
            "value": 6.0
          },
          {
            "name": "Tayshawn Comer",
            "school": "Washington",
            "value": 5.0
          },
          {
            "name": "Malique Ewin",
            "school": "Oregon",
            "value": 4.0
          }
        ],
        "total": 35.0
      },
      {
        "owner": "Andrew",
        "score": 5.0,
        "players": [
          {
            "name": "John Mobley",
            "school": "Ohio St",
            "value": 14.0
          },
          {
            "name": "Cale Jacobsen",
            "school": "Nebraska",
            "value": 6.0
          },
          {
            "name": "Quentin Coleman",
            "school": "Illinois",
            "value": 5.0
          },
          {
            "name": "Pharrel Payne",
            "school": "Maryland",
            "value": 3.0
          },
          {
            "name": "Jacob Cofie",
            "school": "USC",
            "value": 2.0
          }
        ],
        "total": 30.0
      },
      {
        "owner": "Caleb",
        "score": 3.5,
        "players": [
          {
            "name": "Rodney Rice",
            "school": "USC",
            "value": 8.0
          },
          {
            "name": "Stefan Vaaks",
            "school": "Illinois",
            "value": 6.0
          },
          {
            "name": "Jordan Scott",
            "school": "Michigan St",
            "value": 4.0
          },
          {
            "name": "Aiden Sherrell",
            "school": "Indiana",
            "value": 4.0
          },
          {
            "name": "Markus Burton",
            "school": "Indiana",
            "value": 2.0
          }
        ],
        "total": 24.0
      },
      {
        "owner": "Elijah",
        "score": 3.5,
        "players": [
          {
            "name": "Elliot Cadeau",
            "school": "Michigan",
            "value": 10.0
          },
          {
            "name": "LeJuan Watts",
            "school": "Washington",
            "value": 5.0
          },
          {
            "name": "Jack Karasinski",
            "school": "Northwestern",
            "value": 3.0
          },
          {
            "name": "Darius Ratliff",
            "school": "USC",
            "value": 3.0
          },
          {
            "name": "Brant Byers",
            "school": "Penn St.",
            "value": 3.0
          }
        ],
        "total": 24.0
      },
      {
        "owner": "Samuel",
        "score": 2.0,
        "players": [
          {
            "name": "Tomislav Ivisic",
            "school": "Illinois",
            "value": 9.0
          },
          {
            "name": "C.J. Cox",
            "school": "Purdue",
            "value": 7.0
          },
          {
            "name": "Daniel Jacobsen",
            "school": "Purdue",
            "value": 3.0
          },
          {
            "name": "Eric Dailey",
            "school": "UCLA",
            "value": 2.0
          },
          {
            "name": "Cam Ward",
            "school": "Michigan St",
            "value": 2.0
          }
        ],
        "total": 23.0
      },
      {
        "owner": "Sar/Lov",
        "score": 1.0,
        "players": [
          {
            "name": "Ryan Beasley",
            "school": "Washington",
            "value": 6.0
          },
          {
            "name": "Fred Payne",
            "school": "Oregon",
            "value": 5.0
          },
          {
            "name": "Andrej Stojakovic",
            "school": "Illinois",
            "value": 5.0
          },
          {
            "name": "Samet Yigitoglu",
            "school": "Indiana",
            "value": 3.0
          },
          {
            "name": "Roko Prkacin",
            "school": "Penn St.",
            "value": 3.0
          }
        ],
        "total": 22.0
      }
    ],
    "Steals": [
      {
        "owner": "Andrew",
        "score": 9.0,
        "players": [
          {
            "name": "Quentin Coleman",
            "school": "Illinois",
            "value": 6.0
          },
          {
            "name": "Roddy Gayle",
            "school": "Michigan",
            "value": 5.0
          },
          {
            "name": "Cale Jacobsen",
            "school": "Nebraska",
            "value": 2.0
          },
          {
            "name": "John Mobley",
            "school": "Ohio St",
            "value": 1.0
          },
          {
            "name": "Nolan Winter",
            "school": "Wisconsin",
            "value": 1.0
          }
        ],
        "total": 15.0
      },
      {
        "owner": "Ephraim",
        "score": 8.0,
        "players": [
          {
            "name": "Jeremy Fears",
            "school": "Michigan St",
            "value": 4.0
          },
          {
            "name": "Braden Frager",
            "school": "Nebraska",
            "value": 3.0
          },
          {
            "name": "Jaylen Crocker-Johnson",
            "school": "Minnesota",
            "value": 2.0
          },
          {
            "name": "Alijah Arenas",
            "school": "USC",
            "value": 2.0
          },
          {
            "name": "David Mirkovic",
            "school": "Illinois",
            "value": 2.0
          }
        ],
        "total": 13.0
      },
      {
        "owner": "Howard",
        "score": 6.0,
        "players": [
          {
            "name": "Isaia Howard",
            "school": "Iowa",
            "value": 4.0
          },
          {
            "name": "Jake West",
            "school": "Northwestern",
            "value": 3.0
          },
          {
            "name": "Malique Ewin",
            "school": "Oregon",
            "value": 3.0
          },
          {
            "name": "J.P. Estrella",
            "school": "Michigan",
            "value": 1.0
          },
          {
            "name": "Tayshawn Comer",
            "school": "Washington",
            "value": 1.0
          }
        ],
        "total": 12.0
      },
      {
        "owner": "Jonathan",
        "score": 6.0,
        "players": [
          {
            "name": "Trent Perry",
            "school": "UCLA",
            "value": 3.0
          },
          {
            "name": "Angelo Ciaravino",
            "school": "Northwestern",
            "value": 3.0
          },
          {
            "name": "Kyan Evans",
            "school": "Minnesota",
            "value": 2.0
          },
          {
            "name": "Ivan Juric",
            "school": "Penn St.",
            "value": 2.0
          },
          {
            "name": "Justin Pippen",
            "school": "Ohio St",
            "value": 2.0
          }
        ],
        "total": 12.0
      },
      {
        "owner": "Samuel",
        "score": 6.0,
        "players": [
          {
            "name": "Tomislav Ivisic",
            "school": "Illinois",
            "value": 4.0
          },
          {
            "name": "Cam Ward",
            "school": "Michigan St",
            "value": 3.0
          },
          {
            "name": "Joe Philon",
            "school": "UCLA",
            "value": 3.0
          },
          {
            "name": "Adonis Ratliff",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "C.J. Cox",
            "school": "Purdue",
            "value": 1.0
          }
        ],
        "total": 12.0
      },
      {
        "owner": "Hannah",
        "score": 4.0,
        "players": [
          {
            "name": "Lino Mark",
            "school": "Rutgers",
            "value": 4.0
          },
          {
            "name": "Isaac Asuma",
            "school": "Minnesota",
            "value": 2.0
          },
          {
            "name": "Andrija Jelavic",
            "school": "Ohio St",
            "value": 2.0
          },
          {
            "name": "Ethan Brown",
            "school": "Illinois",
            "value": 2.0
          },
          {
            "name": "Austin Rapp",
            "school": "Wisconsin",
            "value": 1.0
          }
        ],
        "total": 11.0
      },
      {
        "owner": "Elijah",
        "score": 3.0,
        "players": [
          {
            "name": "Elliot Cadeau",
            "school": "Michigan",
            "value": 4.0
          },
          {
            "name": "Darius Ratliff",
            "school": "USC",
            "value": 3.0
          },
          {
            "name": "Christian Gurdak",
            "school": "Rutgers",
            "value": 2.0
          },
          {
            "name": "LeJuan Watts",
            "school": "Washington",
            "value": 1.0
          },
          {
            "name": "Damon Wilkinson",
            "school": "Nebraska",
            "value": 0.0
          }
        ],
        "total": 10.0
      },
      {
        "owner": "Caleb",
        "score": 2.0,
        "players": [
          {
            "name": "Markus Burton",
            "school": "Indiana",
            "value": 3.0
          },
          {
            "name": "Jordan Scott",
            "school": "Michigan St",
            "value": 3.0
          },
          {
            "name": "Stefan Vaaks",
            "school": "Illinois",
            "value": 1.0
          },
          {
            "name": "Rodney Rice",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "Aiden Sherrell",
            "school": "Indiana",
            "value": 1.0
          }
        ],
        "total": 9.0
      },
      {
        "owner": "Sar/Lov",
        "score": 1.0,
        "players": [
          {
            "name": "Ryan Beasley",
            "school": "Washington",
            "value": 5.0
          },
          {
            "name": "Fred Payne",
            "school": "Oregon",
            "value": 2.0
          },
          {
            "name": "Andrej Stojakovic",
            "school": "Illinois",
            "value": 1.0
          },
          {
            "name": "Samet Yigitoglu",
            "school": "Indiana",
            "value": 0.0
          },
          {
            "name": "Eian Elmer",
            "school": "Wisconsin",
            "value": 0.0
          }
        ],
        "total": 8.0
      }
    ],
    "Blocks": [
      {
        "owner": "Samuel",
        "score": 9.0,
        "players": [
          {
            "name": "Daniel Jacobsen",
            "school": "Purdue",
            "value": 6.0
          },
          {
            "name": "Tomislav Ivisic",
            "school": "Illinois",
            "value": 5.0
          },
          {
            "name": "Cam Ward",
            "school": "Michigan St",
            "value": 2.0
          },
          {
            "name": "Adonis Ratliff",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "Joe Philon",
            "school": "UCLA",
            "value": 1.0
          }
        ],
        "total": 15.0
      },
      {
        "owner": "Howard",
        "score": 8.0,
        "players": [
          {
            "name": "J.P. Estrella",
            "school": "Michigan",
            "value": 2.0
          },
          {
            "name": "Malique Ewin",
            "school": "Oregon",
            "value": 2.0
          },
          {
            "name": "Tayshawn Comer",
            "school": "Washington",
            "value": 2.0
          },
          {
            "name": "Pryce Sandfort",
            "school": "Nebraska",
            "value": 1.0
          },
          {
            "name": "Cooper Koch",
            "school": "Iowa",
            "value": 1.0
          }
        ],
        "total": 8.0
      },
      {
        "owner": "Andrew",
        "score": 6.5,
        "players": [
          {
            "name": "Pharrel Payne",
            "school": "Maryland",
            "value": 3.0
          },
          {
            "name": "Jacob Cofie",
            "school": "USC",
            "value": 2.0
          },
          {
            "name": "Roddy Gayle",
            "school": "Michigan",
            "value": 2.0
          },
          {
            "name": "John Mobley",
            "school": "Ohio St",
            "value": 0.0
          },
          {
            "name": "Quentin Coleman",
            "school": "Illinois",
            "value": 0.0
          }
        ],
        "total": 7.0
      },
      {
        "owner": "Caleb",
        "score": 6.5,
        "players": [
          {
            "name": "Jordan Scott",
            "school": "Michigan St",
            "value": 3.0
          },
          {
            "name": "Amare Bynum",
            "school": "Ohio St",
            "value": 1.0
          },
          {
            "name": "Rodney Rice",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "Aiden Sherrell",
            "school": "Indiana",
            "value": 1.0
          },
          {
            "name": "Lathan Sommerville",
            "school": "Washington",
            "value": 1.0
          }
        ],
        "total": 7.0
      },
      {
        "owner": "Jonathan",
        "score": 5.0,
        "players": [
          {
            "name": "Okku Federiko",
            "school": "Northwestern",
            "value": 2.0
          },
          {
            "name": "Justin Pippen",
            "school": "Ohio St",
            "value": 2.0
          },
          {
            "name": "Nikola Dzepina",
            "school": "Washington",
            "value": 2.0
          },
          {
            "name": "Trey McKenney",
            "school": "Michigan",
            "value": 0.0
          },
          {
            "name": "Trent Perry",
            "school": "UCLA",
            "value": 0.0
          }
        ],
        "total": 6.0
      },
      {
        "owner": "Elijah",
        "score": 2.5,
        "players": [
          {
            "name": "LeJuan Watts",
            "school": "Washington",
            "value": 1.0
          },
          {
            "name": "Elliot Cadeau",
            "school": "Michigan",
            "value": 1.0
          },
          {
            "name": "Christian Gurdak",
            "school": "Rutgers",
            "value": 1.0
          },
          {
            "name": "Darius Ratliff",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "Brant Byers",
            "school": "Penn St.",
            "value": 1.0
          }
        ],
        "total": 5.0
      },
      {
        "owner": "Ephraim",
        "score": 2.5,
        "players": [
          {
            "name": "Xavier Booker",
            "school": "UCLA",
            "value": 2.0
          },
          {
            "name": "Jeremy Fears",
            "school": "Michigan St",
            "value": 1.0
          },
          {
            "name": "Alijah Arenas",
            "school": "USC",
            "value": 1.0
          },
          {
            "name": "Trevin Jirak",
            "school": "Iowa",
            "value": 1.0
          },
          {
            "name": "Braden Frager",
            "school": "Nebraska",
            "value": 0.0
          }
        ],
        "total": 5.0
      },
      {
        "owner": "Hannah",
        "score": 2.5,
        "players": [
          {
            "name": "Andrija Jelavic",
            "school": "Ohio St",
            "value": 2.0
          },
          {
            "name": "Nikola Kusturica",
            "school": "UCLA",
            "value": 2.0
          },
          {
            "name": "Isaac Asuma",
            "school": "Minnesota",
            "value": 1.0
          },
          {
            "name": "Jaylen Petty",
            "school": "UCLA",
            "value": 0.0
          },
          {
            "name": "Owen Foxwell",
            "school": "Wisconsin",
            "value": 0.0
          }
        ],
        "total": 5.0
      },
      {
        "owner": "Sar/Lov",
        "score": 2.5,
        "players": [
          {
            "name": "Samet Yigitoglu",
            "school": "Indiana",
            "value": 2.0
          },
          {
            "name": "Coen Carr",
            "school": "Michigan St",
            "value": 2.0
          },
          {
            "name": "Eian Elmer",
            "school": "Wisconsin",
            "value": 1.0
          },
          {
            "name": "Ryan Beasley",
            "school": "Washington",
            "value": 0.0
          },
          {
            "name": "Fred Payne",
            "school": "Oregon",
            "value": 0.0
          }
        ],
        "total": 5.0
      }
    ],
    "Points": [
      {
        "owner": "Ephraim",
        "score": 9.0,
        "players": [
          {
            "name": "Braden Frager",
            "school": "Nebraska",
            "value": 39.0
          },
          {
            "name": "Jaylen Crocker-Johnson",
            "school": "Minnesota",
            "value": 39.0
          },
          {
            "name": "Jeremy Fears",
            "school": "Michigan St",
            "value": 36.0
          },
          {
            "name": "Alijah Arenas",
            "school": "USC",
            "value": 36.0
          },
          {
            "name": "Antione West",
            "school": "Purdue",
            "value": 32.0
          }
        ],
        "total": 182.0
      },
      {
        "owner": "Andrew",
        "score": 8.0,
        "players": [
          {
            "name": "John Mobley",
            "school": "Ohio St",
            "value": 62.0
          },
          {
            "name": "Pharrel Payne",
            "school": "Maryland",
            "value": 35.0
          },
          {
            "name": "Quentin Coleman",
            "school": "Illinois",
            "value": 34.0
          },
          {
            "name": "Nolan Winter",
            "school": "Wisconsin",
            "value": 29.0
          },
          {
            "name": "Josh Reed",
            "school": "Penn St.",
            "value": 15.0
          }
        ],
        "total": 175.0
      },
      {
        "owner": "Jonathan",
        "score": 7.0,
        "players": [
          {
            "name": "Trey McKenney",
            "school": "Michigan",
            "value": 50.0
          },
          {
            "name": "Trent Perry",
            "school": "UCLA",
            "value": 45.0
          },
          {
            "name": "Kyan Evans",
            "school": "Minnesota",
            "value": 31.0
          },
          {
            "name": "Ivan Juric",
            "school": "Penn St.",
            "value": 30.0
          },
          {
            "name": "Angelo Ciaravino",
            "school": "Northwestern",
            "value": 18.0
          }
        ],
        "total": 174.0
      },
      {
        "owner": "Caleb",
        "score": 6.0,
        "players": [
          {
            "name": "Stefan Vaaks",
            "school": "Illinois",
            "value": 42.0
          },
          {
            "name": "Amare Bynum",
            "school": "Ohio St",
            "value": 36.0
          },
          {
            "name": "Rodney Rice",
            "school": "USC",
            "value": 28.0
          },
          {
            "name": "Markus Burton",
            "school": "Indiana",
            "value": 26.0
          },
          {
            "name": "Jordan Scott",
            "school": "Michigan St",
            "value": 18.0
          }
        ],
        "total": 150.0
      },
      {
        "owner": "Howard",
        "score": 5.0,
        "players": [
          {
            "name": "Jake West",
            "school": "Northwestern",
            "value": 37.0
          },
          {
            "name": "J.P. Estrella",
            "school": "Michigan",
            "value": 31.0
          },
          {
            "name": "Pryce Sandfort",
            "school": "Nebraska",
            "value": 31.0
          },
          {
            "name": "Malique Ewin",
            "school": "Oregon",
            "value": 30.0
          },
          {
            "name": "Cooper Koch",
            "school": "Iowa",
            "value": 19.0
          }
        ],
        "total": 148.0
      },
      {
        "owner": "Elijah",
        "score": 4.0,
        "players": [
          {
            "name": "LeJuan Watts",
            "school": "Washington",
            "value": 54.0
          },
          {
            "name": "Elliot Cadeau",
            "school": "Michigan",
            "value": 40.0
          },
          {
            "name": "Christian Gurdak",
            "school": "Rutgers",
            "value": 14.0
          },
          {
            "name": "Damon Wilkinson",
            "school": "Nebraska",
            "value": 13.0
          },
          {
            "name": "Jack Karasinski",
            "school": "Northwestern",
            "value": 10.0
          }
        ],
        "total": 131.0
      },
      {
        "owner": "Sar/Lov",
        "score": 3.0,
        "players": [
          {
            "name": "Ryan Beasley",
            "school": "Washington",
            "value": 32.0
          },
          {
            "name": "Samet Yigitoglu",
            "school": "Indiana",
            "value": 31.0
          },
          {
            "name": "Fred Payne",
            "school": "Oregon",
            "value": 24.0
          },
          {
            "name": "Andrej Stojakovic",
            "school": "Illinois",
            "value": 20.0
          },
          {
            "name": "Eian Elmer",
            "school": "Wisconsin",
            "value": 17.0
          }
        ],
        "total": 124.0
      },
      {
        "owner": "Hannah",
        "score": 2.0,
        "players": [
          {
            "name": "Jaylen Petty",
            "school": "UCLA",
            "value": 32.0
          },
          {
            "name": "Owen Foxwell",
            "school": "Wisconsin",
            "value": 26.0
          },
          {
            "name": "Isaac Asuma",
            "school": "Minnesota",
            "value": 23.0
          },
          {
            "name": "Lino Mark",
            "school": "Rutgers",
            "value": 23.0
          },
          {
            "name": "Andrija Jelavic",
            "school": "Ohio St",
            "value": 17.0
          }
        ],
        "total": 121.0
      },
      {
        "owner": "Samuel",
        "score": 1.0,
        "players": [
          {
            "name": "Daniel Jacobsen",
            "school": "Purdue",
            "value": 18.0
          },
          {
            "name": "Tomislav Ivisic",
            "school": "Illinois",
            "value": 18.0
          },
          {
            "name": "Eric Dailey",
            "school": "UCLA",
            "value": 17.0
          },
          {
            "name": "Cam Ward",
            "school": "Michigan St",
            "value": 10.0
          },
          {
            "name": "Adonis Ratliff",
            "school": "USC",
            "value": 10.0
          }
        ],
        "total": 73.0
      }
    ]
  }
} as { standings: Array<{owner:string;REB:number;AST:number;STL:number;BLK:number;PTS:number;Total:number}>; totals:Array<{owner:string;REB:number;AST:number;STL:number;BLK:number;PTS:number}>;categories:Record<string,Array<{owner:string;score:number;total:number;players:Array<{name:string;school:string;value:number}>}>> };
const stats = ["REB", "AST", "STL", "BLK", "PTS"] as const;
const labels: Record<string, string> = {Rebounds:"REB",Assists:"AST",Steals:"STL",Blocks:"BLK",Points:"PTS"};
const display = (value: number) => Number.isInteger(value) ? String(value) : String(value);
export default function December13Summary() {
  return (
    <main className="min-h-screen bg-slate-900 text-white px-4 py-8 md:px-10">
      <div className="max-w-5xl mx-auto">
        <a href="/" className="text-sky-300 underline">Home</a>
        <h1 className="text-3xl md:text-4xl font-bold mt-4">December 13 Summary</h1>
        <p className="text-slate-300 mt-2 mb-6">2027 Fantasy League • Snapshot through December 13</p>
        <nav className="flex flex-wrap gap-3 mb-8 text-sky-300 underline">
          <a href="#standings">Standings</a><a href="#totals">Top-five totals</a>
          {Object.keys(data.categories).map(name => <a key={name} href={`#${name.toLowerCase()}`}>{name}</a>)}
        </nav>
        <section id="standings" className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">Overall Standings</h2>
          <div className="overflow-x-auto rounded-lg border border-slate-600">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-700"><tr>{["Rank","Owner",...stats,"Total"].map(h=><th key={h} className="p-3 whitespace-nowrap">{h}</th>)}</tr></thead>
              <tbody>{data.standings.map((r,i)=><tr key={r.owner} className="border-t border-slate-700 even:bg-slate-800"><td className="p-3">{i+1}</td><td className="p-3 font-semibold whitespace-nowrap">{r.owner}</td>{stats.map(k=><td key={k} className="p-3">{display(r[k])}</td>)}<td className="p-3 font-bold">{display(r.Total)}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
        <section id="totals" className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">Top-five Player Totals</h2>
          <div className="overflow-x-auto rounded-lg border border-slate-600">
            <table className="w-full text-left text-sm md:text-base"><thead className="bg-slate-700"><tr>{["Owner",...stats].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead>
              <tbody>{data.totals.map(r=><tr key={r.owner} className="border-t border-slate-700 even:bg-slate-800"><td className="p-3 font-semibold whitespace-nowrap">{r.owner}</td>{stats.map(k=><td key={k} className="p-3">{display(r[k])}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
        {Object.entries(data.categories).map(([category, groups]) => (
          <section key={category} id={category.toLowerCase()} className="mb-14">
            <h2 className="text-2xl font-bold text-yellow-400 mb-3">{category}</h2>
            <div className="space-y-6">{groups.map(group=>(
              <div key={group.owner} className="rounded-lg border border-slate-600 overflow-hidden">
                <div className="bg-slate-700 p-3 font-bold">{group.owner} <span className="text-yellow-300 font-normal">• Category score: {display(group.score)} • Top-five total: {display(group.total)}</span></div>
                <div className="overflow-x-auto"><table className="w-full text-left text-sm md:text-base"><thead className="bg-slate-800"><tr>{["Player","School",labels[category]].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead>
                  <tbody>{group.players.map((p,i)=><tr key={i} className="border-t border-slate-700"><td className="p-3">{p.name}</td><td className="p-3">{p.school}</td><td className="p-3">{display(p.value)}</td></tr>)}</tbody>
                </table></div>
              </div>
            ))}</div>
          </section>
        ))}
        <p className="text-slate-400 text-sm">Scoring: top five players per owner in each category; 9 points for best through 1 for ninth. Ties share the average score. Games and minutes are not scored.</p>
        <a href="/" className="inline-block mt-5 text-sky-300 underline">Back to homepage</a>
      </div>
    </main>
  );
}
