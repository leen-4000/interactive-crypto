function run() {
  let text = document.getElementById("text").value.toUpperCase();
  let key = document.getElementById("key").value;
  let method = document.getElementById("method").value;

  let thead = document.getElementById("thead");
  let tbody = document.getElementById("tbody");
  let result = "";

  thead.innerHTML = "";
  tbody.innerHTML = "";

  // --- CAESAR ---
  if (method === "caesar") {
    let k = parseInt(key);

    thead.innerHTML = `
      <tr>
        <th>Letter</th>
        <th>P</th>
        <th>P + k</th>
        <th>(mod 26)</th>
        <th>C</th>
      </tr>
    `;

    for (let char of text) {
      if (char >= "A" && char <= "Z") {
        let p = char.charCodeAt(0) - 65;
        let sum = p + k;
        let c = sum % 26;
        let newChar = String.fromCharCode(c + 65);

        result += newChar;

        tbody.innerHTML += `
          <tr>
            <td>${char}</td>
            <td>${p}</td>
            <td>${sum}</td>
            <td>${c}</td>
            <td>${newChar}</td>
          </tr>
        `;
      }
    }
  }

  // --- VIGENERE ---
  if (method === "vigenere") {
    let k = key.toUpperCase();
    let j = 0;

    thead.innerHTML = `
      <tr>
        <th>Text</th>
        <th>Key</th>
        <th>P</th>
        <th>K</th>
        <th>(P+K) mod 26</th>
        <th>C</th>
      </tr>
    `;

    for (let i = 0; i < text.length; i++) {
      let char = text[i];

      if (char >= "A" && char <= "Z") {
        let keyChar = k[j % k.length];

        let p = char.charCodeAt(0) - 65;
        let kVal = keyChar.charCodeAt(0) - 65;
        let c = (p + kVal) % 26;

        let newChar = String.fromCharCode(c + 65);

        result += newChar;

        tbody.innerHTML += `
          <tr>
            <td>${char}</td>
            <td>${keyChar}</td>
            <td>${p}</td>
            <td>${kVal}</td>
            <td>${c}</td>
            <td>${newChar}</td>
          </tr>
        `;

        j++;
      }
    }
  }

  // ---RAIL FENCE ---
  if (method === "rail") {
    let depth = parseInt(key);

    thead.innerHTML = `
      <tr>
        <th>Step</th>
        <th>Pattern</th>
      </tr>
    `;

    let rails = Array.from({ length: depth }, () => []);
    let row = 0,
      dir = 1;

    for (let char of text) {
      rails[row].push(char);

      tbody.innerHTML += `
        <tr>
          <td>${char}</td>
          <td>Row ${row}</td>
        </tr>
      `;

      row += dir;
      if (row === 0 || row === depth - 1) dir *= -1;
    }

    result = rails.flat().join("");
  }

  document.getElementById("result").innerText = result;
}
