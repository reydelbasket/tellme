const galleryData = {
  id: "root",
  title: "Let me help you.",
  description: "Touch a picture to tell me your story.",
  items: [
    {
      id: "cat-1",
      title: "New Symptoms",
      caption: "New symptoms can be scary. Let's explore them together.",
      image: "images/symptom.jpg",
      children: [
        {
          id: "sub-1",
          title: "Pain",
          caption: "Where does it hurt?.",
          image: "images/cat-1/sub-1/cover.svg",
          items: [
            { id: "img-1", title: "Arms", image: "images/cat-1/sub-1/01.svg" },
            { id: "img-2", title: "Legs", image: "images/cat-1/sub-1/02.svg" },
            { id: "img-3", title: "Back", image: "images/cat-1/sub-1/03.svg" },
            { id: "img-4", title: "Head", image: "images/cat-1/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "Nausea",
          caption: "My tummy is upset.",
          image: "images/cat-1/sub-2/cover.svg",
          items: [
            { id: "img-5", title: "Image 01", image: "images/cat-1/sub-2/01.svg" },
            { id: "img-6", title: "Image 02", image: "images/cat-1/sub-2/02.svg" },
            { id: "img-7", title: "Image 03", image: "images/cat-1/sub-2/03.svg" },
            { id: "img-8", title: "Image 04", image: "images/cat-1/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "Dizziness",
          caption: "I feel dizzy.",
          image: "images/cat-1/sub-3/cover.svg",
          items: [
            { id: "img-9", title: "Image 01", image: "images/cat-1/sub-3/01.svg" },
            { id: "img-10", title: "Image 02", image: "images/cat-1/sub-3/02.svg" },
            { id: "img-11", title: "Image 03", image: "images/cat-1/sub-3/03.svg" },
            { id: "img-12", title: "Image 04", image: "images/cat-1/sub-3/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "Fatigue",
          caption: "I feel fatigued.",
          image: "images/cat-1/sub-4/cover.svg",
          items: [
            { id: "img-13", title: "Image 01", image: "images/cat-1/sub-4/01.svg" },
            { id: "img-14", title: "Image 02", image: "images/cat-1/sub-4/02.svg" },
            { id: "img-15", title: "Image 03", image: "images/cat-1/sub-4/03.svg" },
            { id: "img-16", title: "Image 04", image: "images/cat-1/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Anxiety",
          caption: "I feel anxious.",
          image: "images/cat-1/sub-5/cover.svg",
          items: [
            { id: "img-17", title: "Image 01", image: "images/cat-1/sub-5/01.svg" },
            { id: "img-18", title: "Image 02", image: "images/cat-1/sub-5/02.svg" },
            { id: "img-19", title: "Image 03", image: "images/cat-1/sub-5/03.svg" },
            { id: "img-20", title: "Image 04", image: "images/cat-1/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Depression",
          caption: "I feel depressed.",
          image: "images/cat-1/sub-6/cover.svg",
          items: [
            { id: "img-21", title: "Image 01", image: "images/cat-1/sub-6/01.svg" },
            { id: "img-22", title: "Image 02", image: "images/cat-1/sub-6/02.svg" },
            { id: "img-23", title: "Image 03", image: "images/cat-1/sub-6/03.svg" },
            { id: "img-24", title: "Image 04", image: "images/cat-1/sub-6/04.svg" }
          ]
        }
      ]
    },
    {
      id: "cat-2",
      title: "Medicine",
      caption: "More...",
      image: "images/medicine.png",
      children: [
        {
          id: "sub-1",
          title: "Feeling Better",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-1/cover.svg",
          items: [
            { id: "img-25", title: "Image 01", image: "images/cat-2/sub-1/01.svg" },
            { id: "img-26", title: "Image 02", image: "images/cat-2/sub-1/02.svg" },
            { id: "img-27", title: "Image 03", image: "images/cat-2/sub-1/03.svg" },
            { id: "img-28", title: "Image 04", image: "images/cat-2/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "Feeling Worse",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-2/cover.svg",
          items: [
            { id: "img-29", title: "Image 01", image: "images/cat-2/sub-2/01.svg" },
            { id: "img-30", title: "Image 02", image: "images/cat-2/sub-2/02.svg" },
            { id: "img-31", title: "Image 03", image: "images/cat-2/sub-2/03.svg" },
            { id: "img-32", title: "Image 04", image: "images/cat-2/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "Feeling the Same",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-3/cover.svg",
          items: [
            { id: "img-33", title: "Image 01", image: "images/cat-2/sub-3/01.svg" },
            { id: "img-34", title: "Image 02", image: "images/cat-2/sub-3/02.svg" },
            { id: "img-35", title: "Image 03", image: "images/cat-2/sub-3/03.svg" },
            { id: "img-36", title: "Image 04", image: "images/cat-2/sub-3/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "Scene 4",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-4/cover.svg",
          items: [
            { id: "img-37", title: "Image 01", image: "images/cat-2/sub-4/01.svg" },
            { id: "img-38", title: "Image 02", image: "images/cat-2/sub-4/02.svg" },
            { id: "img-39", title: "Image 03", image: "images/cat-2/sub-4/03.svg" },
            { id: "img-40", title: "Image 04", image: "images/cat-2/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Scene 5",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-5/cover.svg",
          items: [
            { id: "img-41", title: "Image 01", image: "images/cat-2/sub-5/01.svg" },
            { id: "img-42", title: "Image 02", image: "images/cat-2/sub-5/02.svg" },
            { id: "img-43", title: "Image 03", image: "images/cat-2/sub-5/03.svg" },
            { id: "img-44", title: "Image 04", image: "images/cat-2/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Scene 6",
          caption: "A compact narrative set",
          image: "images/cat-2/sub-6/cover.svg",
          items: [
            { id: "img-45", title: "Image 01", image: "images/cat-2/sub-6/01.svg" },
            { id: "img-46", title: "Image 02", image: "images/cat-2/sub-6/02.svg" },
            { id: "img-47", title: "Image 03", image: "images/cat-2/sub-6/03.svg" },
            { id: "img-48", title: "Image 04", image: "images/cat-2/sub-6/04.svg" }
          ]
        }
      ]
    },
    {
      id: "cat-3",
      title: "My Diet",
      caption: "Discuss your diet with me.",
      image: "images/diet.png",
      children: [
        {
          id: "sub-1",
          title: "What I Like",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-1/cover.svg",
          items: [
            { id: "img-49", title: "Image 01", image: "images/cat-3/sub-1/01.svg" },
            { id: "img-50", title: "Image 02", image: "images/cat-3/sub-1/02.svg" },
            { id: "img-51", title: "Image 03", image: "images/cat-3/sub-1/03.svg" },
            { id: "img-52", title: "Image 04", image: "images/cat-3/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "What I Don't Like",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-2/cover.svg",
          items: [
            { id: "img-53", title: "Image 01", image: "images/cat-3/sub-2/01.svg" },
            { id: "img-54", title: "Image 02", image: "images/cat-3/sub-2/02.svg" },
            { id: "img-55", title: "Image 03", image: "images/cat-3/sub-2/03.svg" },
            { id: "img-56", title: "Image 04", image: "images/cat-3/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "What I Eat",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-3/cover.svg",
          items: [
            { id: "img-57", title: "Image 01", image: "images/cat-3/sub-3/01.svg" },
            { id: "img-58", title: "Image 02", image: "images/cat-3/sub-3/02.svg" },
            { id: "img-59", title: "Image 03", image: "images/cat-3/sub-3/03.svg" },
            { id: "img-60", title: "Image 04", image: "images/cat-3/sub-3/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "What I Avoid",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-4/cover.svg",
          items: [
            { id: "img-61", title: "Image 01", image: "images/cat-3/sub-4/01.svg" },
            { id: "img-62", title: "Image 02", image: "images/cat-3/sub-4/02.svg" },
            { id: "img-63", title: "Image 03", image: "images/cat-3/sub-4/03.svg" },
            { id: "img-64", title: "Image 04", image: "images/cat-3/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Supplements",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-5/cover.svg",
          items: [
            { id: "img-65", title: "Image 01", image: "images/cat-3/sub-5/01.svg" },
            { id: "img-66", title: "Image 02", image: "images/cat-3/sub-5/02.svg" },
            { id: "img-67", title: "Image 03", image: "images/cat-3/sub-5/03.svg" },
            { id: "img-68", title: "Image 04", image: "images/cat-3/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Beverages",
          caption: "A compact narrative set",
          image: "images/cat-3/sub-6/cover.svg",
          items: [
            { id: "img-69", title: "Image 01", image: "images/cat-3/sub-6/01.svg" },
            { id: "img-70", title: "Image 02", image: "images/cat-3/sub-6/02.svg" },
            { id: "img-71", title: "Image 03", image: "images/cat-3/sub-6/03.svg" },
            { id: "img-72", title: "Image 04", image: "images/cat-3/sub-6/04.svg" }
          ]
        }
      ]
    },
    {
      id: "cat-4",
      title: "Pain Levels",
      caption: "More...",
      image: "images/pain.png",
      children: [
        {
          id: "sub-1",
          title: "Scene 1",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-1/cover.svg",
          items: [
            { id: "img-73", title: "Image 01", image: "images/cat-4/sub-1/01.svg" },
            { id: "img-74", title: "Image 02", image: "images/cat-4/sub-1/02.svg" },
            { id: "img-75", title: "Image 03", image: "images/cat-4/sub-1/03.svg" },
            { id: "img-76", title: "Image 04", image: "images/cat-4/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "Scene 2",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-2/cover.svg",
          items: [
            { id: "img-77", title: "Image 01", image: "images/cat-4/sub-2/01.svg" },
            { id: "img-78", title: "Image 02", image: "images/cat-4/sub-2/02.svg" },
            { id: "img-79", title: "Image 03", image: "images/cat-4/sub-2/03.svg" },
            { id: "img-80", title: "Image 04", image: "images/cat-4/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "Scene 3",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-3/cover.svg",
          items: [
            { id: "img-81", title: "Image 01", image: "images/cat-4/sub-3/01.svg" },
            { id: "img-82", title: "Image 02", image: "images/cat-4/sub-3/02.svg" },
            { id: "img-83", title: "Image 03", image: "images/cat-4/sub-3/03.svg" },
            { id: "img-84", title: "Image 04", image: "images/cat-4/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "Scene 4",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-4/cover.svg",
          items: [
            { id: "img-85", title: "Image 01", image: "images/cat-4/sub-4/01.svg" },
            { id: "img-86", title: "Image 02", image: "images/cat-4/sub-4/02.svg" },
            { id: "img-87", title: "Image 03", image: "images/cat-4/sub-4/03.svg" },
            { id: "img-88", title: "Image 04", image: "images/cat-4/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Scene 5",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-5/cover.svg",
          items: [
            { id: "img-89", title: "Image 01", image: "images/cat-4/sub-5/01.svg" },
            { id: "img-90", title: "Image 02", image: "images/cat-4/sub-5/02.svg" },
            { id: "img-91", title: "Image 03", image: "images/cat-4/sub-5/03.svg" },
            { id: "img-92", title: "Image 04", image: "images/cat-4/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Scene 6",
          caption: "A compact narrative set",
          image: "images/cat-4/sub-6/cover.svg",
          items: [
            { id: "img-93", title: "Image 01", image: "images/cat-4/sub-6/01.svg" },
            { id: "img-94", title: "Image 02", image: "images/cat-4/sub-6/02.svg" },
            { id: "img-95", title: "Image 03", image: "images/cat-4/sub-6/03.svg" },
            { id: "img-96", title: "Image 04", image: "images/cat-4/sub-6/04.svg" }
          ]
        }
      ]
    },
    {
      id: "cat-5",
      title: "Going Home",
      caption: "When it's time to go home, let's talk about it.",
      image: "images/going-home.jpeg",
      children: [
        {
          id: "sub-1",
          title: "Scene 1",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-1/cover.svg",
          items: [
            { id: "img-97", title: "Image 01", image: "images/cat-5/sub-1/01.svg" },
            { id: "img-98", title: "Image 02", image: "images/cat-5/sub-1/02.svg" },
            { id: "img-99", title: "Image 03", image: "images/cat-5/sub-1/03.svg" },
            { id: "img-100", title: "Image 04", image: "images/cat-5/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "Scene 2",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-2/cover.svg",
          items: [
            { id: "img-101", title: "Image 01", image: "images/cat-5/sub-2/01.svg" },
            { id: "img-102", title: "Image 02", image: "images/cat-5/sub-2/02.svg" },
            { id: "img-103", title: "Image 03", image: "images/cat-5/sub-2/03.svg" },
            { id: "img-104", title: "Image 04", image: "images/cat-5/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "Scene 3",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-3/cover.svg",
          items: [
            { id: "img-105", title: "Image 01", image: "images/cat-5/sub-3/01.svg" },
            { id: "img-106", title: "Image 02", image: "images/cat-5/sub-3/02.svg" },
            { id: "img-107", title: "Image 03", image: "images/cat-5/sub-3/03.svg" },
            { id: "img-108", title: "Image 04", image: "images/cat-5/sub-3/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "Scene 4",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-4/cover.svg",
          items: [
            { id: "img-109", title: "Image 01", image: "images/cat-5/sub-4/01.svg" },
            { id: "img-110", title: "Image 02", image: "images/cat-5/sub-4/02.svg" },
            { id: "img-111", title: "Image 03", image: "images/cat-5/sub-4/03.svg" },
            { id: "img-112", title: "Image 04", image: "images/cat-5/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Scene 5",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-5/cover.svg",
          items: [
            { id: "img-113", title: "Image 01", image: "images/cat-5/sub-5/01.svg" },
            { id: "img-114", title: "Image 02", image: "images/cat-5/sub-5/02.svg" },
            { id: "img-115", title: "Image 03", image: "images/cat-5/sub-5/03.svg" },
            { id: "img-116", title: "Image 04", image: "images/cat-5/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Scene 6",
          caption: "A compact narrative set",
          image: "images/cat-5/sub-6/cover.svg",
          items: [
            { id: "img-117", title: "Image 01", image: "images/cat-5/sub-6/01.svg" },
            { id: "img-118", title: "Image 02", image: "images/cat-5/sub-6/02.svg" },
            { id: "img-119", title: "Image 03", image: "images/cat-5/sub-6/03.svg" },
            { id: "img-120", title: "Image 04", image: "images/cat-5/sub-6/04.svg" }
          ]
        }
      ]
    },
    {
      id: "cat-6",
      title: "Is the Doctor coming?",
      caption: "When the doctor is expected, let's discuss it.",
      image: "images/doctor.jpg",
      children: [
        {
          id: "sub-1",
          title: "Scene 1",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-1/cover.svg",
          items: [
            { id: "img-121", title: "Image 01", image: "images/cat-6/sub-1/01.svg" },
            { id: "img-122", title: "Image 02", image: "images/cat-6/sub-1/02.svg" },
            { id: "img-123", title: "Image 03", image: "images/cat-6/sub-1/03.svg" },
            { id: "img-124", title: "Image 04", image: "images/cat-6/sub-1/04.svg" }
          ]
        },
        {
          id: "sub-2",
          title: "Scene 2",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-2/cover.svg",
          items: [
            { id: "img-125", title: "Image 01", image: "images/cat-6/sub-2/01.svg" },
            { id: "img-126", title: "Image 02", image: "images/cat-6/sub-2/02.svg" },
            { id: "img-127", title: "Image 03", image: "images/cat-6/sub-2/03.svg" },
            { id: "img-128", title: "Image 04", image: "images/cat-6/sub-2/04.svg" }
          ]
        },
        {
          id: "sub-3",
          title: "Scene 3",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-3/cover.svg",
          items: [
            { id: "img-129", title: "Image 01", image: "images/cat-6/sub-3/01.svg" },
            { id: "img-130", title: "Image 02", image: "images/cat-6/sub-3/02.svg" },
            { id: "img-131", title: "Image 03", image: "images/cat-6/sub-3/03.svg" },
            { id: "img-132", title: "Image 04", image: "images/cat-6/sub-3/04.svg" }
          ]
        },
        {
          id: "sub-4",
          title: "Scene 4",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-4/cover.svg",
          items: [
            { id: "img-133", title: "Image 01", image: "images/cat-6/sub-4/01.svg" },
            { id: "img-134", title: "Image 02", image: "images/cat-6/sub-4/02.svg" },
            { id: "img-135", title: "Image 03", image: "images/cat-6/sub-4/03.svg" },
            { id: "img-136", title: "Image 04", image: "images/cat-6/sub-4/04.svg" }
          ]
        },
        {
          id: "sub-5",
          title: "Scene 5",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-5/cover.svg",
          items: [
            { id: "img-137", title: "Image 01", image: "images/cat-6/sub-5/01.svg" },
            { id: "img-138", title: "Image 02", image: "images/cat-6/sub-5/02.svg" },
            { id: "img-139", title: "Image 03", image: "images/cat-6/sub-5/03.svg" },
            { id: "img-140", title: "Image 04", image: "images/cat-6/sub-5/04.svg" }
          ]
        },
        {
          id: "sub-6",
          title: "Scene 6",
          caption: "A compact narrative set",
          image: "images/cat-6/sub-6/cover.svg",
          items: [
            { id: "img-141", title: "Image 01", image: "images/cat-6/sub-6/01.svg" },
            { id: "img-142", title: "Image 02", image: "images/cat-6/sub-6/02.svg" },
            { id: "img-143", title: "Image 03", image: "images/cat-6/sub-6/03.svg" },
            { id: "img-144", title: "Image 04", image: "images/cat-6/sub-6/04.svg" }
          ]
        }
      ]
    }
  ]
};

const state = {
  stack: [galleryData]
};

function getCurrentNode() {
  return state.stack[state.stack.length - 1];
}

function render() {
  const node = getCurrentNode();
  const grid = document.getElementById("galleryGrid");
  const viewTitle = document.getElementById("viewTitle");
  const viewDescription = document.getElementById("viewDescription");
  const backButton = document.getElementById("backButton");

  viewTitle.textContent = node.title;
  viewDescription.textContent = node.description;
  backButton.hidden = state.stack.length === 1;

  grid.innerHTML = "";

  node.items.forEach((item) => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <div class="card__content">
        <h2>${item.title}</h2>
        <p>${item.caption || "Open to continue"}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      if (item.children && item.children.length) {
        state.stack.push({ ...item, items: item.children, description: item.caption || "Choose a scene to open." });
        render();
        return;
      }

      if (item.items && item.items.length) {
        state.stack.push({ ...item, title: item.title, description: item.caption || "Browse the available images.", items: item.items });
        render();
      }
    });

    grid.appendChild(card);
  });
}

backButton.addEventListener("click", () => {
  if (state.stack.length > 1) {
    state.stack.pop();
    render();
  }
});

render();
