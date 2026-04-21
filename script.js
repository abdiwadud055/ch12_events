<!DOCTYPE html>
<html>
<head>
  <title>Events Example</title>
</head>
<body>

  <button id="myButton">Click Me</button>

  <br><br>

  <input type="text" id="textInput" placeholder="Type something..." />

  <p id="output"></p>

  <script>
    // 1. Click event
    let button = document.getElementById("myButton");

    button.addEventListener("click", function () {
      console.log("Button clicked!");
      alert("You clicked the button!");
    });

    // 2. Input event
    let input = document.getElementById("textInput");
    let output = document.getElementById("output");

    input.addEventListener("input", function () {
      output.textContent = input.value;
    });

    // 3. Mouse over event (bonus)
    button.addEventListener("mouseover", function () {
      console.log("Mouse is over the button");
    });
  </script>

</body>
</html>



What this example shows
Click event → runs when button is clicked
Input event → runs when typing in textbox
Mouseover event → runs when hovering over button
addEventListener() → listens for user actions