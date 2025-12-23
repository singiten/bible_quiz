// Example questions (you can expand to 30)
const questions = [
  {
    text: "ከአዳም በኋላ የመጀመሪያው ልጅ ማን ነበር?",
    options: ["ካይን", "አቤል", "ሴት", "ኖኅ"],
    correct: 0
  },
  {
    text: "ኖኅ በምድር ላይ ሲኖር እግዚአብሔር ምን አደረገ?",
    options: ["በረድ", "ውሃ ጥፋት", "እሳት", "ምግብ አልባ"],
    correct: 1
  },
  {
    text:"የሙሴና የአሮን እህት ስሟ ማነው ?",
    options:["ሀ.ማርታ", "ለ.ማርያም", "ሐ.ዲቦራ", "መ.ሩት"],
    correct:1
  },
  {
    text:"ያዕቆብ ስለ ራሔል በአጎቱ ቤት ያገለገለው ለስንት አመት ነው?",
    options:["ሀ.7", "ለ.14",  "ሐ.21", "መ.28"],
    correct:2
  },
  {
    text:"ከሚከተሉት ወንዞች ውስጥ ከኤደን በመውጣት ገነትን ያጠጣ የነበረው የትኛው ነው?",
    options:["ሀ.ዮርዳኖስ",  "ለ.ኤፌሶን",  "ሐ.አባና", "መ.ፋርፈ"],
    correct:1
  },
  {
    text:"ከዐበይት ነብያት የማይመደበው ነቢይ የትኛው ነው?",
    options:["ሀ.ኤርምያስ", "ለ.ሚኪያስ",  "ሐ.ኢሳይያስ",  "መ.ዳንኤል"],
    correct:1
  },
  {
    text:"የኦርዮን ሚስት ስሟ ማነው ?",
    options:["ሀ.ሩት", "ለ.አስቴር",  "ሐ.ሜልኮል", "መ.ቤርሳቤህ"],
    correct:3
  },
  {
    text:"ኢያሱና ህዝበ እስራኤል በጩኸት ያፈረሱት የማንን ከተማ ቅጥር ነበር ?",
    options:["ሀ.ባቢሎን", "ለ.ኢያሪኮ",  "ሐ.አንጾኪያ", "መ.እስክንድርያ"],
    correct:1
  },
  {
    text:"በአባቱ በንጉሥ ዳዊት ያመፀው ልጅ ማነው ?",
    options:["ሀ.መቃቢስ", "ለ.ይሁዳ", "ሐ.አቤሴሎም", "መ.ሰሎሞን"],
    correct:2
  },
  {
    text:"ከሚከተሉት ነገስታት መከከል ሠለስቱ ደቂቅን በእሳት ውስጥ እንዲጣሉ ያደረገው ማነው ?",
    options:["ሀ.አክዓብ", "ለ.ናቡከደነፆር", "ሐ.ዳርዮስ", "መ.ኢዮሣፍጥ"],
    correct:1
  },
  {
    text:"በኦሪት ዘዳግም በሞዓብ ሸለቆ የተቀበረው ማነው?",
    options:["ሀ.ሙሴ", "ለ.ኢያሱ", "ሐ.አሮን","መ.ፈርኦን"],
    correct:0
  },
  {
    text:"ያዕቆብ ወልደ ይስሐቅ ስንት ልጆች ነበሩት ?",
    options:["ሀ.11", "ለ.12",  "ሐ.13", "መ.14"],
    correct:2
  }
  
  // Add more up to 30
];

// Generate grid of 30 numbers
const gridContainer = document.querySelector(".grid-container");
for (let i = 1; i <= 30; i++) {
  const div = document.createElement("div");
  div.className = "grid-item";
  div.textContent = i;
  div.addEventListener("click", () => showQuestion(i - 1));
  gridContainer.appendChild(div);
}

// Show question
function showQuestion(index) {
  const qBox = document.getElementById("question-box");
  const qText = document.getElementById("question-text");
  const optionsDiv = document.getElementById("options");
  const feedback = document.getElementById("feedback");

  if (questions[index]) {
    qBox.classList.remove("hidden");
    qText.textContent = questions[index].text;
    optionsDiv.innerHTML = "";
    feedback.textContent = "";

    questions[index].options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (i === questions[index].correct) {
          feedback.textContent = "ትክክል ነው!";
          feedback.style.color = "green";
        } else {
          feedback.textContent = "እንደገና ሞክር!";
          feedback.style.color = "red";
        }
      });
      optionsDiv.appendChild(btn);
    });
  } else {
    qBox.classList.remove("hidden");
    qText.textContent = "ይህ ጥያቄ ገና አልተጨመረም።";
    optionsDiv.innerHTML = "";
    feedback.textContent = "";
  }
}
