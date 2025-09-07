const cities = {
  KY: "Київ",
  LV: "Львів",
  ODS: "Одеса",
  KHV: "Харків",
  DNP: "Дніпро",
};

const gander = {
  M: "Чоловіча",
  F: "Жіноча",
};

const form = document.querySelector(".registrationForm");
const result = document.querySelector(".form-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstName = form.firstName.value;
  const lastName = form.lastName.value;
  const city = form.city.value;
  const gender = form.gender.value;
  const address = form.address.value;

  const languages = [];
  for (let i = 0; i < form.languages.length; i++) {
    if (form.languages[i].checked) {
      languages.push(form.languages[i].value);
    }
  }

  result.style.display = "block";
  result.innerHTML = `
    <h3>Ваші дані</h3>
    <p><strong>Ім'я:</strong> ${firstName}</p>
    <p><strong>Прізвище:</strong> ${lastName}</p>
    <p><strong>Місто:</strong> ${cities[city]}</p>
    <p><strong>Стать:</strong> ${gander[gender]}</p>
    <p><strong>Адреса:</strong> ${address}</p>
    <p><strong>Мови:</strong> ${languages.join(", ")}</p>
  `;
});
