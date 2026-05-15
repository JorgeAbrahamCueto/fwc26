document.addEventListener("DOMContentLoaded", () => {
  const fixtureBody = document.getElementById("fixture-body");
  const groupsContainer = document.getElementById("groups-container");
  const groupFilter = document.getElementById("groupFilter");

  // =======================
  // Grupos oficiales A–L
  // =======================
  const groups = {
    A: ["México", "Sudáfrica", "Corea del Sur", "República Cheka"],
    B: ["Canadá", "Bosnia y Herzegovina", "Catar", "Suiza"],
    C: ["Brasil", "Marruecos", "Haití", "Escocia"],
    D: ["Estados Unidos", "Paraguay", "Australia", "Turquía"],
    E: ["Alemania", "Curazao", "Costa de Marfil", "Ecuador"],
    F: ["Países Bajos", "Japón", "Suecia", "Túnez"],
    G: ["Bélgica", "Egipto", "Irán", "Nueva Zelanda"],
    H: ["España", "Cabo Verde", "Arabia Saudita", "Uruguay"],
    I: ["Francia", "Senegal", "Irak", "Noruega"],
    J: ["Argentina", "Argelia", "Austria", "Jordania"],
    K: ["Portugal", "Congo DR", "Uzbekistán", "Colombia"],
    L: ["Inglaterra", "Croacia", "Ghana", "Panamá"]
  };

  // Llenar filtro
  groupFilter.innerHTML = `<option value="ALL">Todos</option>`;
  Object.keys(groups).forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = "Grupo " + g;
    groupFilter.appendChild(opt);
  });
  groupFilter.value = "ALL";

  // =======================
  // Fixture fase de grupos (72 partidos)
  // =======================
  let matches = [
    // Grupo A
    { id: 1, date: "11/06/2026", time: "12:00", group: "A", home: "México", away: "Sudáfrica", gh: null, ga: null },
    { id: 2, date: "11/06/2026", time: "16:00", group: "A", home: "Corea del Sur", away: "República Cheka", gh: null, ga: null },
    { id: 3, date: "16/06/2026", time: "12:00", group: "A", home: "México", away: "Corea del Sur", gh: null, ga: null },
    { id: 4, date: "16/06/2026", time: "16:00", group: "A", home: "Sudáfrica", away: "República Cheka", gh: null, ga: null },
    { id: 5, date: "21/06/2026", time: "12:00", group: "A", home: "México", away: "República Cheka", gh: null, ga: null },
    { id: 6, date: "21/06/2026", time: "16:00", group: "A", home: "Sudáfrica", away: "Corea del Sur", gh: null, ga: null },

    // Grupo B
    { id: 7, date: "11/06/2026", time: "18:00", group: "B", home: "Canadá", away: "Bosnia y Herzegovina", gh: null, ga: null },
    { id: 8, date: "11/06/2026", time: "21:00", group: "B", home: "Catar", away: "Suiza", gh: null, ga: null },
    { id: 9, date: "16/06/2026", time: "18:00", group: "B", home: "Canadá", away: "Catar", gh: null, ga: null },
    { id: 10, date: "16/06/2026", time: "21:00", group: "B", home: "Bosnia y Herzegovina", away: "Suiza", gh: null, ga: null },
    { id: 11, date: "21/06/2026", time: "18:00", group: "B", home: "Canadá", away: "Suiza", gh: null, ga: null },
    { id: 12, date: "21/06/2026", time: "21:00", group: "B", home: "Bosnia y Herzegovina", away: "Catar", gh: null, ga: null },

    // Grupo C
    { id: 13, date: "12/06/2026", time: "12:00", group: "C", home: "Brasil", away: "Marruecos", gh: null, ga: null },
    { id: 14, date: "12/06/2026", time: "16:00", group: "C", home: "Haití", away: "Escocia", gh: null, ga: null },
    { id: 15, date: "17/06/2026", time: "12:00", group: "C", home: "Brasil", away: "Haití", gh: null, ga: null },
    { id: 16, date: "17/06/2026", time: "16:00", group: "C", home: "Marruecos", away: "Escocia", gh: null, ga: null },
    { id: 17, date: "22/06/2026", time: "12:00", group: "C", home: "Brasil", away: "Escocia", gh: null, ga: null },
    { id: 18, date: "22/06/2026", time: "16:00", group: "C", home: "Marruecos", away: "Haití", gh: null, ga: null },

    // Grupo D
    { id: 19, date: "12/06/2026", time: "18:00", group: "D", home: "Estados Unidos", away: "Paraguay", gh: null, ga: null },
    { id: 20, date: "12/06/2026", time: "21:00", group: "D", home: "Australia", away: "Turquía", gh: null, ga: null },
    { id: 21, date: "17/06/2026", time: "18:00", group: "D", home: "Estados Unidos", away: "Australia", gh: null, ga: null },
    { id: 22, date: "17/06/2026", time: "21:00", group: "D", home: "Paraguay", away: "Turquía", gh: null, ga: null },
    { id: 23, date: "22/06/2026", time: "18:00", group: "D", home: "Estados Unidos", away: "Turquía", gh: null, ga: null },
    { id: 24, date: "22/06/2026", time: "21:00", group: "D", home: "Paraguay", away: "Australia", gh: null, ga: null },

    // Grupo E
    { id: 25, date: "13/06/2026", time: "12:00", group: "E", home: "Alemania", away: "Curazao", gh: null, ga: null },
    { id: 26, date: "13/06/2026", time: "16:00", group: "E", home: "Costa de Marfil", away: "Ecuador", gh: null, ga: null },
    { id: 27, date: "18/06/2026", time: "12:00", group: "E", home: "Alemania", away: "Costa de Marfil", gh: null, ga: null },
    { id: 28, date: "18/06/2026", time: "16:00", group: "E", home: "Curazao", away: "Ecuador", gh: null, ga: null },
    { id: 29, date: "23/06/2026", time: "12:00", group: "E", home: "Alemania", away: "Ecuador", gh: null, ga: null },
    { id: 30, date: "23/06/2026", time: "16:00", group: "E", home: "Curazao", away: "Costa de Marfil", gh: null, ga: null },

    // Grupo F
    { id: 31, date: "13/06/2026", time: "18:00", group: "F", home: "Países Bajos", away: "Japón", gh: null, ga: null },
    { id: 32, date: "13/06/2026", time: "21:00", group: "F", home: "Suecia", away: "Túnez", gh: null, ga: null },
    { id: 33, date: "18/06/2026", time: "18:00", group: "F", home: "Países Bajos", away: "Suecia", gh: null, ga: null },
    { id: 34, date: "18/06/2026", time: "21:00", group: "F", home: "Japón", away: "Túnez", gh: null, ga: null },
    { id: 35, date: "23/06/2026", time: "18:00", group: "F", home: "Países Bajos", away: "Túnez", gh: null, ga: null },
    { id: 36, date: "23/06/2026", time: "21:00", group: "F", home: "Japón", away: "Suecia", gh: null, ga: null },

    // Grupo G
    { id: 37, date: "14/06/2026", time: "12:00", group: "G", home: "Bélgica", away: "Egipto", gh: null, ga: null },
    { id: 38, date: "14/06/2026", time: "16:00", group: "G", home: "Irán", away: "Nueva Zelanda", gh: null, ga: null },
    { id: 39, date: "19/06/2026", time: "12:00", group: "G", home: "Bélgica", away: "Irán", gh: null, ga: null },
    { id: 40, date: "19/06/2026", time: "16:00", group: "G", home: "Egipto", away: "Nueva Zelanda", gh: null, ga: null },
    { id: 41, date: "24/06/2026", time: "12:00", group: "G", home: "Bélgica", away: "Nueva Zelanda", gh: null, ga: null },
    { id: 42, date: "24/06/2026", time: "16:00", group: "G", home: "Egipto", away: "Irán", gh: null, ga: null },

    // Grupo H
    { id: 43, date: "14/06/2026", time: "18:00", group: "H", home: "España", away: "Cabo Verde", gh: null, ga: null },
    { id: 44, date: "14/06/2026", time: "21:00", group: "H", home: "Arabia Saudita", away: "Uruguay", gh: null, ga: null },
    { id: 45, date: "19/06/2026", time: "18:00", group: "H", home: "España", away: "Arabia Saudita", gh: null, ga: null },
    { id: 46, date: "19/06/2026", time: "21:00", group: "H", home: "Cabo Verde", away: "Uruguay", gh: null, ga: null },
    { id: 47, date: "24/06/2026", time: "18:00", group: "H", home: "España", away: "Uruguay", gh: null, ga: null },
    { id: 48, date: "24/06/2026", time: "21:00", group: "H", home: "Cabo Verde", away: "Arabia Saudita", gh: null, ga: null },

    // Grupo I
    { id: 49, date: "15/06/2026", time: "12:00", group: "I", home: "Francia", away: "Senegal", gh: null, ga: null },
    { id: 50, date: "15/06/2026", time: "16:00", group: "I", home: "Irak", away: "Noruega", gh: null, ga: null },
    { id: 51, date: "20/06/2026", time: "12:00", group: "I", home: "Francia", away: "Irak", gh: null, ga: null },
    { id: 52, date: "20/06/2026", time: "16:00", group: "I", home: "Senegal", away: "Noruega", gh: null, ga: null },
    { id: 53, date: "25/06/2026", time: "12:00", group: "I", home: "Francia", away: "Noruega", gh: null, ga: null },
    { id: 54, date: "25/06/2026", time: "16:00", group: "I", home: "Senegal", away: "Irak", gh: null, ga: null },

    // Grupo J
    { id: 55, date: "15/06/2026", time: "18:00", group: "J", home: "Argentina", away: "Argelia", gh: null, ga: null },
    { id: 56, date: "15/06/2026", time: "21:00", group: "J", home: "Austria", away: "Jordania", gh: null, ga: null },
    { id: 57, date: "20/06/2026", time: "18:00", group: "J", home: "Argentina", away: "Austria", gh: null, ga: null },
    { id: 58, date: "20/06/2026", time: "21:00", group: "J", home: "Argelia", away: "Jordania", gh: null, ga: null },
    { id: 59, date: "25/06/2026", time: "18:00", group: "J", home: "Argentina", away: "Jordania", gh: null, ga: null },
    { id: 60, date: "25/06/2026", time: "21:00", group: "J", home: "Argelia", away: "Austria", gh: null, ga: null },

    // Grupo K
    { id: 61, date: "16/06/2026", time: "12:00", group: "K", home: "Portugal", away: "Congo DR", gh: null, ga: null },
    { id: 62, date: "16/06/2026", time: "16:00", group: "K", home: "Uzbekistán", away: "Colombia", gh: null, ga: null },
    { id: 63, date: "21/06/2026", time: "12:00", group: "K", home: "Portugal", away: "Uzbekistán", gh: null, ga: null },
    { id: 64, date: "21/06/2026", time: "16:00", group: "K", home: "Congo DR", away: "Colombia", gh: null, ga: null },
    { id: 65, date: "26/06/2026", time: "12:00", group: "K", home: "Portugal", away: "Colombia", gh: null, ga: null },
    { id: 66, date: "26/06/2026", time: "16:00", group: "K", home: "Congo DR", away: "Uzbekistán", gh: null, ga: null },

    // Grupo L
    { id: 67, date: "16/06/2026", time: "18:00", group: "L", home: "Inglaterra", away: "Croacia", gh: null, ga: null },
    { id: 68, date: "16/06/2026", time: "21:00", group: "L", home: "Ghana", away: "Panamá", gh: null, ga: null },
    { id: 69, date: "21/06/2026", time: "18:00", group: "L", home: "Inglaterra", away: "Ghana", gh: null, ga: null },
    { id: 70, date: "21/06/2026", time: "21:00", group: "L", home: "Croacia", away: "Panamá", gh: null, ga: null },
    { id: 71, date: "26/06/2026", time: "18:00", group: "L", home: "Inglaterra", away: "Panamá", gh: null, ga: null },
    { id: 72, date: "26/06/2026", time: "21:00", group: "L", home: "Croacia", away: "Ghana", gh: null, ga: null }
  ];

  // =======================
  // Render del fixture
  // =======================
  function renderFixture() {
    fixtureBody.innerHTML = "";

    const selected = groupFilter.value;

    matches
      .filter(m => selected === "ALL" || m.group === selected)
      .forEach(match => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${match.date}</td>
          <td>${match.time}</td>
          <td>${match.group}</td>
          <td>${match.home}</td>
          <td><input type="number" min="0" data-id="${match.id}" data-side="home" value="${match.gh ?? ""}"></td>
          <td><input type="number" min="0" data-id="${match.id}" data-side="away" value="${match.ga ?? ""}"></td>
          <td>${match.away}</td>
        `;

        fixtureBody.appendChild(tr);
      });

    fixtureBody.querySelectorAll("input").forEach(input => {
      input.addEventListener("input", onScoreChange);
    });
  }

  // =======================
  // Cambios de resultado
  // =======================
  function onScoreChange(e) {
    const id = Number(e.target.dataset.id);
    const side = e.target.dataset.side;
    const value = e.target.value === "" ? null : Number(e.target.value);

    const match = matches.find(m => m.id === id);
    if (!match) return;

    if (side === "home") match.gh = value;
    if (side === "away") match.ga = value;

    updateStandings();
  }

  // =======================
  // Cálculo de tablas
  // =======================
  function calculateStandings() {
    const standings = {};

    Object.keys(groups).forEach(groupKey => {
      standings[groupKey] = {};
      groups[groupKey].forEach(team => {
        standings[groupKey][team] = {
          team,
          pts: 0,
          gf: 0,
          ga: 0,
          gd: 0,
          pj: 0
        };
      });
    });

    matches.forEach(m => {
      if (m.gh == null || m.ga == null) return;

      const table = standings[m.group];
      const home = table[m.home];
      const away = table[m.away];

      home.pj++;
      away.pj++;
      home.gf += m.gh;
      home.ga += m.ga;
      away.gf += m.ga;
      away.ga += m.gh;
      home.gd = home.gf - home.ga;
      away.gd = away.gf - away.ga;

      if (m.gh > m.ga) home.pts += 3;
      else if (m.gh < m.ga) away.pts += 3;
      else { home.pts++; away.pts++; }
    });

    return standings;
  }

  // =======================
  // Render de tablas de grupos
  // =======================
  function renderStandings(standings) {
    groupsContainer.innerHTML = "";

    const selected = groupFilter.value;
    const keys = selected === "ALL" ? Object.keys(standings) : [selected];

    keys.forEach(groupKey => {
      const teams = Object.values(standings[groupKey]);

      teams.sort((a, b) =>
        b.pts - a.pts ||
        b.gd - a.gd ||
        b.gf - a.gf
      );

      const table = document.createElement("table");
      table.className = "group-table";

      const headerClass = "header-" + groupKey;

      table.innerHTML = `
        <thead>
          <tr class="group-header ${headerClass}">
            <th colspan="7">Grupo ${groupKey}</th>
          </tr>
          <tr>
            <th>Pos</th>
            <th class="team-name">Equipo</th>
            <th>PJ</th>
            <th>Pts</th>
            <th>GF</th>
            <th>GC</th>
            <th>DG</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = table.querySelector("tbody");

      teams.forEach((t, idx) => {
        const row = document.createElement("tr");
        row.className = idx < 2 ? "top2" : "";

        row.innerHTML = `
          <td>${idx + 1}</td>
          <td class="team-name">${t.team}</td>
          <td>${t.pj}</td>
          <td>${t.pts}</td>
          <td>${t.gf}</td>
          <td>${t.ga}</td>
          <td>${t.gd}</td>
        `;

        tbody.appendChild(row);
      });

      groupsContainer.appendChild(table);
    });
  }

  function updateStandings() {
    const standings = calculateStandings();
    renderStandings(standings);
  }

  // =======================
  // Inicial
  // =======================
  groupFilter.addEventListener("change", () => {
    renderFixture();
    updateStandings();
  });

  renderFixture();
  updateStandings();
});
