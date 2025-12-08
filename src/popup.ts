const body = document.body;
const data: { [key: string]: number } = await chrome.storage.local.get(null);

if (Object.keys(data).length === 0) body.append(`<h2>No data recorded</h2>`);

const table = document.getElementById("table-body");
const sortedSites = Object.entries(data).sort((a, b) => b[1] - a[1]);
console.log("sortedSites", sortedSites);

sortedSites.forEach((siteData) => {

  let HH: number | string = Math.floor(siteData[1] / 3600000);
  let MM: number | string = Math.floor(siteData[1] / 60000) - HH * 60;
  if (String(MM).length === 1) MM = "0" + MM;
  if (String(HH).length === 1) HH = "0" + HH
  else if (HH >= 60 ) HH = `${Math.floor(HH/60)}:${HH - 60}`
	
  const tableRow = document.createElement("tr");
  tableRow.className = "border-b border-gray-100 flex justify-between";
  tableRow.innerHTML = `<td>${siteData[0]}</td><td>${HH}:${MM}</td>`;
  table!.appendChild(tableRow);
});
