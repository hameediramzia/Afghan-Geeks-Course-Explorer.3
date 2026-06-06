// Course Data
const courses = [
  {
    id: 1,
    title: "React Basics",
    category: "Frontend",
    Level: "Beginner",
    Available: true
  },
  {
    id: 2,
    title: "Node JS",
    category: "Backend",
    Level: "Intermediate",
    Available: false
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    category: "Frontend",
    Level: "Upper Intermediate",
    Available: false
  },
  {
    id: 4,
    title: "Machine Learning",
    category: "AI",
    Level: "Beginner",
    Available: true
  },
  {
    id: 5,
    title: "UI UX Design",
    category: "Design",
    Level: "Beginner",
    Available: true
  },
  {
    id: 6,
    title: "Python Programming",
    category: "Backend",
    Level: "Beginner",
    Available: true
  },
  {
    id: 7,
    title: "Deep Learning",
    category: "AI",
    Level: "Intermediate",
    Available: false
  },
  {
    id: 8,
    title: "Advanced React",
    category: "Frontend",
    Level: "Intermediate",
    Available: true
  }
];

// DOM Elements
const courseContainer = document.querySelector("#courseContainer");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const availableBtn = document.querySelector("#availableBtn");
const themeBtn = document.querySelector("#themeBtn");
const findAiBtn = document.querySelector("#findAiBtn");
const courseCount = document.querySelector("#CourseCount");

// STATE
let currentCategory = "All";
let availableOnly = false;

// DISPLAY COURSES
function displayCourses(courseArray) {
  courseContainer.innerHTML = "";

  if (courseArray.length === 0) {
    courseContainer.innerHTML = `<h2>No courses found.</h2>`;
    courseCount.textContent = "Showing 0 Courses";
    return;
  }

  courseArray.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    card.innerHTML = `
      <h2>${course.title}</h2>
      <p><strong>Category:</strong> ${course.category}</p>
      <p><strong>Level:</strong> ${course.Level}</p>
      <p><strong>Status:</strong> ${course.Available ? "Available" : "Not Available"}</p>
    `;

    courseContainer.appendChild(card);
  });

  courseCount.textContent = `Showing ${courseArray.length} Courses`;
}

// APPLY FILTERS

function applyFilters() {
  let filteredCourses = [...courses];

  // category filter
  if (currentCategory !== "All") {
    filteredCourses = filteredCourses.filter(
      c => c.category === currentCategory
    );
  }

  // available filter
  if (availableOnly) {
    filteredCourses = filteredCourses.filter(c => c.Available);
  }

  // search filter
  const searchValue = searchInput.value.toLowerCase();
  filteredCourses = filteredCourses.filter(c =>
    c.title.toLowerCase().includes(searchValue)
  );

  displayCourses(filteredCourses);
}

// CATEGORY BUTTONS
filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));
    availableBtn.classList.remove("active");

   button.classList.add("active");

    availableOnly = false;

    currentCategory = button.dataset.category;

    applyFilters();
  });
});

availableBtn.addEventListener("click", () => {

  // remove category active
  filterButtons.forEach(btn => btn.classList.remove("active"));

  availableOnly = !availableOnly;

  if (availableOnly) {
    availableBtn.classList.add("active");
    currentCategory = "All";
  } else {
    availableBtn.classList.remove("active");

    // return to ALL active
    document.querySelector('[data-category="All"]').classList.add("active");
    currentCategory = "All";
  }

  applyFilters();
});

// SEARCH
searchInput.addEventListener("input", applyFilters);

// THEME
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// BONUS: FIND AI COURSE
findAiBtn.addEventListener("click", () => {
  const firstAi = courses.find(c => c.category === "AI");
  alert(`First AI Course: ${firstAi.title}`);
});

// INIT
displayCourses(courses);