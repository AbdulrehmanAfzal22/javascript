
let sentence = document.getElementById("sentence").innerText;
    let input = document.getElementById("input");
    let result = document.getElementById("result");
    let starttime;
    input.addEventListener("input", function () {
      if (!starttime) starttime = new Date().getTime();
      if (input.value === sentence) {
        let endtime = new Date().getTime();
        let timetaken = (endTime - starttime) / 1000;
        result.innerText = "You finished in " + timetaken + " seconds!";
      }
    });
