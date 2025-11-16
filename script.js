

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card.collapsible");

  cards.forEach(card => {
    const title = card.querySelector("h2");
    
    title.addEventListener("click", (e) => {
      e.preventDefault(); 
      
      
      card.classList.toggle("active");

      document.querySelectorAll('.card.active').forEach(openCard => {
        if (openCard !== card) {
          openCard.classList.remove('active');
         
          if (openCard.id === "skills-card") {
            openCard.querySelectorAll(".skill").forEach(skill => skill.classList.remove("show"));
          }
        }
      });


 
      const isSkillsCard = card.id === "skills-card";
      const skills = card.querySelectorAll(".skill");

      if (isSkillsCard && card.classList.contains("active")) {
        skills.forEach((skill, i) => {
          setTimeout(() => skill.classList.add("show"), 100 + i * 80); 
        });
      } else if (isSkillsCard) {
        
        skills.forEach(skill => skill.classList.remove("show"));
      }
    });
  });
});






