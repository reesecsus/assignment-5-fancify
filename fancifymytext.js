function makeBigger() {
  document.getElementById("myText").style.fontSize = "24pt";
}

function fancyChange() {
  var textarea = document.getElementById("myText");
  if (document.getElementById("fancyShmancy").checked) {
    textarea.style.fontWeight = "bold";
    textarea.style.color = "blue";
    textarea.style.textDecoration = "underline";
  } else {
    textarea.style.fontWeight = "normal";
    textarea.style.color = "";
    textarea.style.textDecoration = "none";
  }
}

function moo() {
  var textarea = document.getElementById("myText");
  var text = textarea.value.toUpperCase();
  var sentences = text.split(".");
  var mooed = sentences.map(function(sentence) {
    var trimmed = sentence.trimEnd();
    if (trimmed.length === 0) return sentence;
    var words = trimmed.split(" ");
    var lastWordIndex = words.length - 1;
    while (lastWordIndex > 0 && words[lastWordIndex].trim() === "") {
      lastWordIndex--;
    }
    words[lastWordIndex] = words[lastWordIndex] + "-MOO";
    return words.join(" ");
  });
  textarea.value = mooed.join(".");
}