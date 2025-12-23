// Example New Testament questions (expand to 30)
const questions = [
  {
    text: "ኢየሱስ በዮርዳኖስ ወንዝ የተጠመቀው በማን ነበር?",
    options: ["ዮሐንስ", "ጴጥሮስ", "ጳውሎስ", "ማርቆስ"],
    correct: 0
  },
  {
    text: "ኢየሱስ በግብርና ምሳሌ ምን አስተማረ?",
    options: ["እርሻ", "ዘር", "እርሻ እና ዘር", "እርሻ እና በግ"],
    correct: 1
  },
  {
    text:"ጌታችን በስንት ዘመኑ በዮርዳኖስ ተጠመቀ?",
    options:["ሀ.30", "ለ.33", "ሐ.25", "መ.27"],
    correct:1
  },
  {
    text:"በነቢዩ በኢሳይያስ፦ የጌታን መንገድ አዘጋጁ ጥርጊያውንም አቅኑ እያለ በምድረ በዳ የሚጮህ ሰው ድምፅ የተባለለት ይህ ነውና።”የተባለለት ማነው ?",
    options:["ሀ.ያዕቆብ", "ለ.ይሁዳ", "ሐ.ዮሐንስ", "መ.ጴጥሮስ"],
    correct:2
  },
  {
    text:"ወደ መቅደስም ከሚገቡት ምጽዋት ይለምን ዘንድ፥ ሰዎች ተሸክመው መልካም በሚሉአት በመቅደስ ደጅ በየቀኑ ያስቀምጡት የነበሩ ከእናቱ ማኅፀን ጀምሮ አንካሳ የሆነን አንድ ሰው የፈወሱት እነማን ናቸው ?",
    options:["ሀ.ይሁዳ እና ጴጥሮስ ","ለ.ያዕቆብ እና ጴጥሮስ ","ሐ.ባርናባስ እና ጴጥሮስ ","መ.ዮሐንስ እና ጴጥሮስ"],
    correct:3
  },
  {
    text:"ጴጥሮስ፦  መንፈስ ቅዱስን ታታልልና ከመሬቱ ሽያጭ ታስቀር ዘንድ ሰይጣን በልብህ ስለ ምን ሞላ? ያለው ማንን ነው ?",
    options:["ሀ.ሐናንያ", "ለ.ይሁዳ", "ሐ.ገማልያል", "መ.ሳውል"],
    correct:0
  },
  {
    text:"ቅዱስ ዮሐንስ ወንጌላዊው በየትኛው ደሴት ሆኖ ነው ራእይ የፃፈው ?",
    options:["ሀ.ቆጵሮስ", "ለ.ፍጥሞ", "ሐ.ገሊላ", "መ.ኤፌሶን"],
    correct:1
  },
  {
    text:"ለጳውሎስ የጌታ ብርሃን የተገለጠለት ወዴት እየሄደ በነበረበት ጊዜ ነው?",
    options:["ሀ.ቤተልሔም", "ለ.ገሊላ", "ሐ.ደማስቆ", "መ.ኢየሩሳሌም"],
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
