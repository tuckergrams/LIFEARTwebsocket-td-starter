let ws = new WebSocket("wss://life-server-art.onrender.com:443");

let controlledByTD = document.querySelector(".controlledByTD");

let controlTD = document.querySelector(".controllTD");
controlTD.addEventListener("input", (event) => {
  ws.send(JSON.stringify({ slider1: controlTD.value / 100 }));
});

ws.addEventListener("open", (event) => {
  console.log("websocket opened");
});

ws.addEventListener("message", (message) => {
  if (message.data == "ping") {
    ws.send("pong");
    return;
  }

  let data = JSON.parse(message.data);
  if ("slider1" in data) {
    let val = data["slider1"];
    controlledByTD.value = val * 100;
  }
  console.log(message);
});

ws.addEventListener("error", (error) => {
  console.error("websocket closed");
});

ws.addEventListener("close", (event) => {
  console.log("websocket closed");
});
