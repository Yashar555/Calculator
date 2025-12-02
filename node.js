let input = document.getElementById("Display");

function appendToDisplay(value) {
  input.value += value;
}

function Clear() {
  input.value = "";
}

function beraber() {
  try {
    input.value = eval(input.value);
  } catch {
    input.value = "Error!";
  }
}