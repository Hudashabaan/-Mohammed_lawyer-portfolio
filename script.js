// script.js (منطق الطي والحركات)

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card.collapsible");

  cards.forEach(card => {
    const title = card.querySelector("h2");
    
    title.addEventListener("click", (e) => {
      e.preventDefault(); 
      
      // تبديل فئة 'active' للبطاقة الحالية
      card.classList.toggle("active");

      // إغلاق البطاقات الأخرى المفتوحة (لتحسين تجربة المستخدم)
      document.querySelectorAll('.card.active').forEach(openCard => {
        if (openCard !== card) {
          openCard.classList.remove('active');
          // إخفاء المهارات إذا كانت البطاقة التي تم إغلاقها هي بطاقة المهارات
          if (openCard.id === "skills-card") {
            openCard.querySelectorAll(".skill").forEach(skill => skill.classList.remove("show"));
          }
        }
      });


      // تفعيل تأثير ظهور المهارات المتسلسل
      const isSkillsCard = card.id === "skills-card";
      const skills = card.querySelectorAll(".skill");

      if (isSkillsCard && card.classList.contains("active")) {
        skills.forEach((skill, i) => {
          // تأخير بسيط ثم تفعيل الظهور لكل مهارة (تأثير تسلسلي)
          setTimeout(() => skill.classList.add("show"), 100 + i * 80); 
        });
      } else if (isSkillsCard) {
        // إزالة فئة 'show' عند إغلاق البطاقة
        skills.forEach(skill => skill.classList.remove("show"));
      }
    });
  });
});





