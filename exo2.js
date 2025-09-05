document.getElementById("button").onclick = () => {
  const n = Number(document.getElementById("number").value);
  //console.log(document.getElementById("number").value);
  let res = [];
  for (let i = 0; i <= n; i++) {
    if (i % 2 === '0') res.push(i);
  }
  document.getElementById("result").textContent = res.join(", ");
};
