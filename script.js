function calc() {
  let file = document.getElementById("file").files[0];

  let price = 4; // 🔥 السعر مخفي هنا

  if(!file){
    document.getElementById("result").innerHTML = "Please upload file";
    document.getElementById("result").style.color = "red";
    return;
  }

  let reader = new FileReader();

  reader.onload = function(e) {
    let text = e.target.result;
    let lines = text.split('\n');
    let weight = null;

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].toLowerCase();
      
      if (line.includes('filament') && line.includes('g')) {
        let match = line.match(/([0-9.]+)\s*g/);
        if (match) {
          weight = parseFloat(match[1]);
          break;
        }

        let altMatch = line.match(/([\d\.]+)/);
        if (altMatch) {
          weight = parseFloat(altMatch[1]);
          break;
        }
      }
    }

    if (weight === null) {
      for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.includes('Filament used:')) {
          let matchMeters = line.match(/([\d\.]+)m/);
          if (matchMeters) {
            let length = parseFloat(matchMeters[1]);
            weight = length * 2.98;
            break;
          }
        }
      }
    }

    if(weight !== null && !isNaN(weight)) {
      
      let roundedWeight = Math.round(weight); 
      let total = roundedWeight * price;
      
      document.getElementById("result").style.color = "green";
      document.getElementById("result").innerHTML =
        "Weight: " + roundedWeight + " g <br> Total Price: " + total.toFixed(2) + " SAR";
    } else {
      document.getElementById("result").style.color = "red";
      document.getElementById("result").innerHTML = "Filament data not found in this file";
    }
  }

  reader.readAsText(file.slice(0, 150000));
}