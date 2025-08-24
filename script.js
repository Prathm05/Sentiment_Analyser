// 🎭 Sentiment Analyser for Kids
// Made simple & fun — detects feelings from words

// When the "Check" button is clicked:
document.getElementById("checkBtn").addEventListener("click", function () {
  
  // Grab what the kid typed in (make it lowercase for easier matching)
  const kidText = document.getElementById("textInput").value.toLowerCase();

  // Where we will show the result
  const feelingBox = document.getElementById("result");

  // 🟢 Word banks for each feeling
  const happyWords = [ "happy","love","fun","awesome","excited","good","great","yay",
    "smile","cool","fantastic","amazing","joy","wonderful","glad","cheerful","best","enjoy","nice"];

  const sadWords =  ["sad","cry","cried","crying","lost","lonely","upset","bad",
    "hurt","broken","tired","bored","sorry","miss","pain","gloomy","down","unhappy","weak","hopeless" ];

  const angryWords =  ["angry","mad","furious","hate","annoyed","rage","grrr","fight",
    "mean","unfair","yell","shout","aggressive","irritated"];


  const scaredWords = [ "scared","afraid","fear","worried","nervous","shy","terrified",
    "anxious","spooky","dark","danger","unsafe","uneasy","horror","creep","nightmare","trembling","shaking" ];

  // Default mood (if no words are matched)
  let finalFeeling = "Neutral 😐 — Just sounds normal.";
  let moodStyle = "neutral";

  // check if any word from a list is in the text
  function checkWords(wordList, message, style) {
    for (let word of wordList) {
      if (kidText.includes(word)) {
        finalFeeling = message;
        moodStyle = style;
        return true; // stop checking once found
      }
    }
    return false;
  }

  // Run through each group of feelings
  checkWords(happyWords, "Happy 😀 — Yay, sounds like sunshine!", "happy") ||
  checkWords(sadWords, "Sad 😢 — Aww, sounds like a rainy day.", "sad") ||
  checkWords(angryWords, "Angry 😡 — Whoa, that’s fiery!", "angry") ||
  checkWords(scaredWords, "Scared 😨 — Yikes, that’s spooky!", "scared");

  // 🎯 Show the final result  
  feelingBox.innerText = finalFeeling;
  feelingBox.className = moodStyle;
});
