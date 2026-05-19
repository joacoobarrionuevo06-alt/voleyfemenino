let Equipos = [];

fetch("Datos/Equipos.json")
  .then((response) => response.json())
  .then((data) => {
    Equipos = data;
    console.log(Equipos);

    // 🔹 Ordenamos automáticamente
    Equipos.sort((a, b) => b.Puntos - a.Puntos);

    const _tbody = document.querySelector("tbody");
    _tbody.innerHTML = "";

    Equipos.forEach((o) => {
      o.SETG = parseInt(o.SETG);
      o.SETP = parseInt(o.SETP);

      o.DIFSET = o.SETG - o.SETP;

      o.PTSGAN = o.SETG * 25;
      o.PTSPERD = o.SETP * 25;
      o.DIFPTS = o.PTSGAN - o.PTSPERD;
      _tbody.innerHTML += ` 
            <tr>
                <td>${o.imagen ? `<img src="${o.imagen}" alt="${o.Equipo}" class="img-equipo">` : ""}</td>
                <td>${o.Equipo}</td>
                <td><div class="progress-bar" style="width:${o.Puntos}%">${o.Puntos} Puntos</div></td>
                <td>${o.PJ}</td>
                <td>${o.PG}</td>
                <td>${o.PP}</td> 
                <td>${o.SETG}</td>
                <td>${o.SETP}</td>
                <td>${o.DIFSET}</td>
                <td>${o.PTSGAN}</td>
                <td>${o.PTSPERD}</td>
                <td>${o.DIFPTS}</td>
            </tr>`;
    });

    let totalEquipos = Equipos.length;
    let acumPuntos = 0;

    let mayorPG = 0;
    let equipoMayorPG = "";

    let menorPP = 99;
    let equipoMenorPP = "";

    let mayorPuntos = 0;
    let equipoMayorPuntos = "";

    let menosPuntos = 99;
    let equipoMenosPuntos = "";

    let mayorSETG = 0;
    let equipoMayorSETG = "";

    let mayorSETP = 0;
    let equipoMayorSETP = "";

    let mayorPTSGAN = 0;
    let equipoMayorPTSGAN = "";

    let mayorPTSPERD = 0;
    let equipoMayorPTSPERD = "";

    let mayorDIFPTS = -9999;
    let equipoMayorDIFPTS = "";

    Equipos.forEach((o) => {
      let PG = parseInt(o.PG);
      let PP = parseInt(o.PP);
      let Puntos = parseInt(o.Puntos);
      acumPuntos += Puntos;

      if (o.PTSGAN > mayorPTSGAN) {
        mayorPTSGAN = o.PTSGAN;
        equipoMayorPTSGAN = o.Equipo;
      }

      if (o.PTSPERD > mayorPTSPERD) {
        mayorPTSPERD = o.PTSPERD;
        equipoMayorPTSPERD = o.Equipo;
      }

      if (o.DIFPTS > mayorDIFPTS) {
        mayorDIFPTS = o.DIFPTS;
        equipoMayorDIFPTS = o.Equipo;
      }

      if (parseInt(o.SETG) > mayorSETG) {
        mayorSETG = parseInt(o.SETG);
        equipoMayorSETG = o.Equipo;
      }

      if (parseInt(o.SETP) > mayorSETP) {
        mayorSETP = parseInt(o.SETP);
        equipoMayorSETP = o.Equipo;
      }

      if (Puntos > mayorPuntos) {
        mayorPuntos = Puntos;
        equipoMayorPuntos = o.Equipo;
      }

      if (Puntos < menosPuntos) {
        menosPuntos = Puntos;
        equipoMenosPuntos = o.Equipo;
      }

      if (PG > mayorPG) {
        mayorPG = PG;
        equipoMayorPG = o.Equipo;
      }

      if (PP < menorPP) {
        menorPP = PP;
        equipoMenorPP = o.Equipo;
      }
    });

    let promedioPuntos = (acumPuntos / totalEquipos).toFixed(2);

    let equiposSuperaronMedia = 0;
    Equipos.forEach((o) => {
      let puntos = parseInt(o.Puntos);
      if (puntos > promedioPuntos) {
        equiposSuperaronMedia++;
      }
    });

    const _pEstadistica = document.getElementById("pEstadistica");
    _pEstadistica.innerHTML = `
  <div class="stat-bar">
    <span>📊 Cantidad de Equipos:</span>
    <div class="bar" style="width:${totalEquipos * 10}px; background-color: #534c5cff;">${totalEquipos}</div>
  </div>
  <div class="stat-bar">
    <span>🏆 Equipo con mas puntos:</span>
  <div class="bar" style="width:${mayorPuntos * 5}px; background-color: #0c1bf7ff;">${equipoMayorPuntos} (${mayorPuntos})
  </div>
  <div class="stat-bar">
    <span>⚠️ Equipo con menos puntos:</span>
  <div class="bar" style="width:${menosPuntos * 5}px; background-color: #fa0101ff;">${equipoMenosPuntos} (${menosPuntos})
  </div>
  <div class="stat-bar">
  <span>🔥 Equipos que superaron la media de Puntos:</span>
    <div class="bar" style="width:${equiposSuperaronMedia * 30}px; background-color: #9c27b0;">${equiposSuperaronMedia}</div>
  </div>
   <div class="stat-bar">
  <span>💪 Equipo con mas Sets Ganados:</span>
    <div class="bar" style="width:${mayorSETG * 23}px; background-color: #0ed807ff;">${equipoMayorSETG} (${mayorSETG})</div>
  </div>
   <div class="stat-bar">
  <span>📉 Equipos con menos Sets Ganados:</span>
    <div class="bar" style="width:${mayorSETP * 25}px; background-color: #d37203ff;">${equipoMayorSETP} (${mayorSETP}) </div>
  </div>
  <div class="stat-bar">
    <span>🏅 Equipo con Mayor PartidosG:</span>
    <div class="bar" style="width:${mayorPG * 25}px; background-color: #673ab7;">${equipoMayorPG} (${mayorPG})</div>
  </div>
  <div class="stat-bar">
    <span>❌ Equipo con Menos PartidosP:</span>
    <div class="bar" style="width:${menorPP * 30}px; background-color: #009688;">${equipoMenorPP} (${menorPP})</div>
  </div>
  <div class="stat-bar">
  <span>🔥 Equipo con más puntos a favor:</span>
  <div class="bar" style="width:${mayorPTSGAN / 2}px; background-color: #d76becff;">${equipoMayorPTSGAN} (${mayorPTSGAN})
  </div>
</div>

<div class="stat-bar">
  <span>🥶 Equipo con más puntos perdidos:</span>
  <div class="bar" style="width:${mayorPTSPERD / 2}px; background-color: #03a9f4;">${equipoMayorPTSPERD} (${mayorPTSPERD})
  </div>
</div>

<div class="stat-bar">
  <span>⚡ Equipo con Mayor diferencia de puntos:</span>
  <div class="bar" style="width:${mayorDIFPTS / 2}px; background-color: #4caf50;">${equipoMayorDIFPTS} (${mayorDIFPTS})
  </div>
</div>
  `;
  });
