const toggleBtn = document.getElementById("theme-toggle");
const voiceBtn = document.getElementById("ai-voice-btn");
const savedTheme = localStorage.getItem("theme");

const aiExplanationText =
  "تم إنشاء هذا الموقع لمشروع البكالوريا عن طريق مساعدة الذكاء الاصطناعي، واستخدمنا فيه جافا سكريبت و HTML و CSS بس.";

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  if (toggleBtn) {
    toggleBtn.textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
  }
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  if (voiceBtn) {
    voiceBtn.textContent = "استمع للشرح";
    voiceBtn.classList.remove("speaking");
  }
}

applyTheme(savedTheme === "dark");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const currentlyDark = document.body.classList.contains("dark");
    applyTheme(!currentlyDark);
  });
}

if (voiceBtn) {
  voiceBtn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      alert("المتصفح الحالي لا يدعم تشغيل الصوت التلقائي.");
      return;
    }

    if (window.speechSynthesis.speaking) {
      stopSpeech();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(aiExplanationText);
    utterance.lang = "ar-EG";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => {
      voiceBtn.textContent = "إيقاف الصوت";
      voiceBtn.classList.add("speaking");
    };
    utterance.onend = stopSpeech;
    utterance.onerror = stopSpeech;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
}
function triggerFlash(el) {
  if (!el) return;
  el.classList.remove("btn-flash");
  void el.offsetWidth; // إعادة تشغيل الحركة في كل ضغطة
  el.classList.add("btn-flash");
  setTimeout(() => el.classList.remove("btn-flash"), 500);
}

// تأثير اللمعان عند الضغط على زر الوضع الداكن أو زر الصوت
document.addEventListener("click", (e) => {
  const clickedBtn = e.target.closest("#theme-toggle, #ai-voice-btn");
  if (clickedBtn) {
    triggerFlash(clickedBtn);
  }
});

// تأثير دخول من الجنب عند الضغط على رابط فتح ملف الـ PDF
const pdfLink = document.querySelector(".btn-pdf");
if (pdfLink) {
  pdfLink.addEventListener("click", (e) => {
    const href = pdfLink.getAttribute("href");
    if (!href) return;

    e.preventDefault();
    triggerFlash(pdfLink);

    const targetCard = pdfLink.closest(".card") || pdfLink;
    targetCard.classList.remove("pdf-slide-enter");
    void targetCard.offsetWidth;
    targetCard.classList.add("pdf-slide-enter");

    setTimeout(() => {
      window.open(href, "_blank", "noopener,noreferrer");
      targetCard.classList.remove("pdf-slide-enter");
    }, 320);
  });
}