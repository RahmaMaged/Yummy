const navBtn = document.getElementById("nav-btn");
const navBtnIcon = document.getElementById("nav-btn-icon");
// const navList = document.getElementById("navList");
const sideNav = document.getElementById("sideNav");

navBtn.addEventListener("click", function () {
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
});

/////////////////////////////////////////////////////////////////////////////////////////////

const row = document.getElementById("row");
var mealList = [];

function displayMeals() {
  var cartona = ``;
  for (var i = 0; i < mealList.length; i++) {
    cartona += ` <div class="col-md-3">
          <div id="meal" class="meal-image" onclick="getMealDetails('${mealList[i].strMeal}')">
            <img src="${mealList[i].strMealThumb}" alt="" class="w-100 d-block"
    />
            <div class="overlay text-center d-flex justify-content-center align-items-center">
              <h1>${mealList[i].strMeal}</h1>
            </div>
          </div>

          
        </div>`;
  }

  row.innerHTML = cartona;
}

async function getMeals() {
  document.getElementById("loading").classList.replace("d-none", "d-flex");
  var result = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  var data = await result.json();
  mealList = data.meals;
  displayMeals();
  document.getElementById("loading").classList.replace("d-flex", "d-none");
  console.log(mealList);
}

getMeals();

/////////////////////////////////////////////////////////////////////////////////////////////

const searchBoxes = document.getElementById("searchBoxes");
const search = document.getElementById("search");
const searchByName = document.getElementById("searchByName");
const searchByFirstLetter = document.getElementById("searchByFirstLetter");

search.addEventListener("click", function () {
  searchBoxes.classList.replace("d-none", "d-flex");
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
  row.innerHTML = ``;
});

async function getMealsByName(meal) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`
    );
    var data = await result.json();
    mealList = data.meals;
    if (mealList === null) {
      row.innerHTML = ``;
      document.getElementById("loading").classList.replace("d-flex", "d-none");
    }
    displayMeals();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}

searchByName.addEventListener("input", function () {
  var meal = searchByName.value;

  getMealsByName(meal);
});

async function getMealsByFirstLetter(meal) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${meal}`
    );
    var data = await result.json();
    mealList = data.meals;
    if (mealList === null) {
      row.innerHTML = ``;
      document.getElementById("loading").classList.replace("d-flex", "d-none");
    }
    displayMeals();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}

searchByFirstLetter.addEventListener("input", function () {
  var meal = searchByFirstLetter.value;

  getMealsByFirstLetter(meal);
});

/////////////////////////////////////////////////////////////////////////////////////////////

async function getMealDetails(name) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
    );
    var data = await result.json();
    mealList = data.meals;
    if (mealList === null) {
      row.innerHTML = ``;
      document.getElementById("loading").classList.replace("d-flex", "d-none");
    }
    const meal = mealList[0];
    displayMeal(meal);
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}

function displayMeal(meal) {
  searchBoxes.classList.add("d-none");
  var cartona = ``;

  var recipeList = ``;
  for (var i = 1; i <= 20; i++) {
    var ingredient = meal[`strIngredient${i}`];
    var measure = meal[`strMeasure${i}`];

    if (ingredient) {
      recipeList += `
        <li class="item m-2 p-2 my-1">${measure} ${ingredient}</li>
      `;
    }
  }

  cartona += `<div class="col-md-4 text-white ">
          <img src="${meal.strMealThumb}" alt="" class="w-100 d-block"/>
          <h1>${meal.strMeal}</h1>
        </div>
        <div class="col-md-8 text-white">
          <h3 class="fs-1">Instructions</h3>
          <p>${meal.strInstructions}</p>
          <p class="fs-3 fw-bold">Area: ${meal.strArea}</p>
          <p class="fs-3 fw-bold">Category: ${meal.strCategory}</p>
          <p class="fs-3 fw-bold">Recipes:</p>
          <ul class="list-unstyled d-flex flex-wrap g-3">
              ${recipeList}
          </ul>
          <p class="fs-3 fw-bold">Tags:</p>
          <ul class="list-unstyled d-flex g-3">
            <li><button class="bg-success mx-1 btn rounded-2" onclick="window.open('${meal.strSource}', '_blank')">Source</button></li>
            <li><button class="bg-danger mx-1 btn rounded-2" onclick="window.open('${meal.strYoutube}', '_blank')">Youtube</button></li>
          </ul>
        </div>`;

  row.innerHTML = cartona;
}

/////////////////////////////////////////////////////////////////////////////////////////////

const categories = document.getElementById("categories");

async function getCategories() {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    var data = await result.json();
    categoriesList = data.categories;
    displayCategories();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}

function displayCategories() {
  searchBoxes.classList.add("d-none");
  var cartona = ``;
  for (var i = 0; i < categoriesList.length; i++) {
    cartona += ` <div class="col-md-3">
          <div id="meal" class="meal-image" onclick="getMealsByCategory('${categoriesList[i].strCategory}')">
            <img src="${categoriesList[i].strCategoryThumb}" alt="" class="w-100 d-block"
    />
            <div class="overlay text-center d-flex flex-column justify-content-center align-items-center">
              <h1>${categoriesList[i].strCategory}</h1>
              <p class="categoryDescription">${categoriesList[i].strCategoryDescription}</p>
            </div>
          </div>

          
        </div>`;
  }

  row.innerHTML = cartona;
}

categories.addEventListener("click", function () {
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
  getCategories();
});

async function getMealsByCategory(category) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    var data = await result.json();
    mealList = data.meals;
    displayMeals();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}

/////////////////////////////////////////////////////////////////////////////////////////////

const area = document.getElementById("area");

async function getAreas() {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    var data = await result.json();
    areasList = data.meals;
    displayAreas();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
  } catch {
    console.log("No meal");
  }
}

function displayAreas() {
  searchBoxes.classList.add("d-none");
  var cartona = ``;
  for (var i = 0; i < areasList.length; i++) {
    cartona += `<div class="col-md-3 text-center text-white">
  <div class="area-item" onclick="getMealsByArea('${areasList[i].strArea}')">
    <i class="fa-solid fa-landmark-flag"></i>
    <h1>${areasList[i].strArea}</h1>
  </div>
</div>`;
  }

  row.innerHTML = cartona;
}

area.addEventListener("click", function () {
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
  getAreas();
});

async function getMealsByArea(area) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );
    var data = await result.json();
    mealList = data.meals;
    displayMeals();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}
/////////////////////////////////////////////////////////////////////////////////////////////

const ingredients = document.getElementById("ingredients");

async function getIngredients() {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    var data = await result.json();
    ingredientsList = data.meals;
    displayIngredients();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
  } catch {
    console.log("No meal");
  }
}

function displayIngredients() {
  searchBoxes.classList.add("d-none");
  var cartona = ``;
  for (var i = 0; i < ingredientsList.length; i++) {
    if (ingredientsList[i].strDescription === null) {
      continue;
    }
    cartona += ` <div class="col-md-3 text-center text-white">
  <div class="ingredientCard p-3 text-center text-white" onclick="getMealsByIngredient('${ingredientsList[i].strIngredient}')">
    <i class="fa-solid fa-drumstick-bite"></i>
    <h1>${ingredientsList[i].strIngredient}</h1>
    <p class="ingredientsDescription">${ingredientsList[i].strDescription}</p>
  </div>
</div>`;
  }

  row.innerHTML = cartona;
}

ingredients.addEventListener("click", function () {
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
  getIngredients();
});

async function getMealsByIngredient(ingredient) {
  try {
    document.getElementById("loading").classList.replace("d-none", "d-flex");
    var result = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );
    var data = await result.json();
    mealList = data.meals;
    displayMeals();
    document.getElementById("loading").classList.replace("d-flex", "d-none");
    console.log(mealList);
  } catch {
    console.log("No meal");
  }
}
/////////////////////////////////////////////////////////////////////////////////////////////

const contactUs = document.getElementById("contactUs");

function displayContactUsPage() {
  var cartona = `
    <div class="col-md-6">
  <input
    type="text"
    id="userName"
    name="userName"
    placeholder="Enter Your Name"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>Special characters and numbers not allowed</p>
  </div>
</div>
<div class="col-md-6">
  <input
    type="email"
    id="userEmail"
    name="userEmail"
    placeholder="Enter Your Email"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>Email not valid</p>
  </div>
</div>
<div class="col-md-6">
  <input
    type="tel"
    id="userPhone"
    name="userPhone"
    placeholder="Enter Your Phone"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>Enter valid Phone Number</p>
  </div>
</div>
<div class="col-md-6">
  <input
    type="number"
    id="userAge"
    name="userAge"
    placeholder="Enter Your Age"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>Enter valid age</p>
  </div>
</div>
<div class="col-md-6">
  <input
    type="password"
    id="userPassword"
    name="userPassword"
    placeholder="Enter Your Password"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>
      Enter valid password *Minimum eight characters, at least one letter and
      one number:*
    </p>
  </div>
</div>
<div class="col-md-6">
  <input
    type="password"
    id="repassword"
    name="repassword"
    placeholder="Repassword"
    class="form-control p-1 rounded-2 bg-white"
  />
  <div class="message alert alert-danger w-100 my-2 d-none">
    <p>Enter valid repassword</p>
  </div>
</div>
<button id="submitBtn" class="btn btn-danger border-danger text-white mx-auto ">Submit</button>
`;
  row.innerHTML = cartona;
}

contactUs.addEventListener("click", function () {
  sideNav.classList.toggle("open");
  navBtnIcon.classList.toggle("fa-xmark");
  navBtnIcon.classList.toggle("fa-bars");
  displayContactUsPage();

  const userName = document.getElementById("userName");
  const userEmail = document.getElementById("userEmail");
  const userPhone = document.getElementById("userPhone");
  const userAge = document.getElementById("userAge");
  const userPassword = document.getElementById("userPassword");
  const repassword = document.getElementById("repassword");
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;

  var validName;
  var validEmail;
  var validPhone;
  var validAge;
  var validPassword;
  var validRepassword;

  userName.addEventListener("input", () => {
    validateUserName();
    validateForm();
  });
  userEmail.addEventListener("input", () => {
    validateUserEmail();
    validateForm();
  });
  userPhone.addEventListener("input", () => {
    validateUserPhone();
    validateForm();
  });
  userAge.addEventListener("input", () => {
    validateUserAge();
    validateForm();
  });
  userPassword.addEventListener("input", () => {
    validatePassword();
    validateForm();
  });
  repassword.addEventListener("input", () => {
    validateRepassword();
    validateForm();
  });
});

function validateUserName() {
  const userNameMsg = userName.nextElementSibling;
  var nameValue = userName.value.trim();

  const regex = /^[A-Za-z\s]+$/;

  validName = regex.test(nameValue);

  if (!validName) {
    userName.classList.add("is-invalid");
    userName.classList.remove("is-valid");
    userNameMsg.classList.remove("d-none");
  } else {
    userName.classList.add("is-valid");
    userName.classList.remove("is-invalid");
    userNameMsg.classList.add("d-none");
  }
}

function validateUserEmail() {
  const userEmailMsg = userEmail.nextElementSibling;

  var emailValue = userEmail.value.trim();

  var emailPattern = /^\w{3,20}@(yahoo|gmail|hotmail)\.(com|net)$/;

  validEmail = emailPattern.test(emailValue);

  if (!validEmail) {
    userEmail.classList.add("is-invalid");
    userEmail.classList.remove("is-valid");
    userEmailMsg.classList.remove("d-none");
  } else {
    userEmail.classList.add("is-valid");
    userEmail.classList.remove("is-invalid");
    userEmailMsg.classList.add("d-none");
  }
}

function validateUserPhone() {
  const userPhoneMsg = userPhone.nextElementSibling;
  var phoneValue = userPhone.value;

  validPhone = phoneValue.length >= 10;

  if (!validPhone) {
    userPhone.classList.add("is-invalid");
    userPhone.classList.remove("is-valid");
    userPhoneMsg.classList.remove("d-none");
  } else {
    userPhone.classList.add("is-valid");
    userPhone.classList.remove("is-invalid");
    userPhoneMsg.classList.add("d-none");
  }
}

function validateUserAge() {
  const userAgeMsg = userAge.nextElementSibling;
  var ageValue = userAge.value;

  validAge = ageValue > 0;

  if (!validAge) {
    userAge.classList.add("is-invalid");
    userAge.classList.remove("is-valid");
    userAgeMsg.classList.remove("d-none");
  } else {
    userAge.classList.add("is-valid");
    userAge.classList.remove("is-invalid");
    userAgeMsg.classList.add("d-none");
  }
}

function validatePassword() {
  const userPasswordMsg = userPassword.nextElementSibling;

  var passwordValue = userPassword.value.trim();

  const regex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

  validPassword = regex.test(passwordValue);

  if (!validPassword) {
    userPassword.classList.add("is-invalid");
    userPassword.classList.remove("is-valid");
    userPasswordMsg.classList.remove("d-none");
  } else {
    userPassword.classList.add("is-valid");
    userPassword.classList.remove("is-invalid");
    userPasswordMsg.classList.add("d-none");
  }
}

function validateRepassword() {
  const repasswordMsg = repassword.nextElementSibling;
  const passwordValue = userPassword.value.trim();
  const repasswordValue = repassword.value.trim();

  validRepassword = repasswordValue === passwordValue && repasswordValue !== "";

  if (!validRepassword) {
    repassword.classList.add("is-invalid");
    repassword.classList.remove("is-valid");
    repasswordMsg.classList.remove("d-none");
  } else {
    repassword.classList.add("is-valid");
    repassword.classList.remove("is-invalid");
    repasswordMsg.classList.add("d-none");
  }
}

function validateForm() {
  if (
    validName &&
    validEmail &&
    validPhone &&
    validAge &&
    validPassword &&
    validRepassword
  ) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}
