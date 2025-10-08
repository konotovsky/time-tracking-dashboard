"use strict";

fetch("./data.json")
  .then((response) => response.json())
  .then((data) => {
    const buttons = document.querySelectorAll(".header__btn");
    const cards = document.querySelectorAll(".card");

    let currentView = "weekly";

    function updateCards(view) {
      data.forEach((item) => {
        const card = Array.from(cards).find(
          (c) =>
            c.querySelector(".card__title").textContent.trim() === item.title
        );

        if (card) {
          const current = card.querySelector(".card__current");
          const previous = card.querySelector(".card__previous");

          const currentHours = item.timeframes[view].current;
          const previousHours = item.timeframes[view].previous;

          let label = "";
          switch (view) {
            case "daily":
              label = "Yesterday";
              break;
            case "weekly":
              label = "Last Week";
              break;
            case "monthly":
              label = "Last Month";
              break;
          }

          current.textContent = `${currentHours}hrs`;
          previous.textContent = `${label} - ${previousHours}hrs`;
        }
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.textContent.toLowerCase().trim();

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        currentView = view;
        updateCards(currentView);
      });
    });

    updateCards(currentView);

    buttons.forEach((btn) => {
      if (btn.textContent.toLowerCase().trim() === currentView) {
        btn.classList.add("active");
      }
    });
  })
  .catch((err) => console.error("Error data loading:", err));
