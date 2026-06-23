/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === State ===

// 1. Function to create a random freelancer object
function generateRandomFreelancer() {
  const randomIndexName = Math.floor(Math.random() * NAMES.length);
  const randomName = NAMES[randomIndexName];

  const randomIndexOcc = Math.floor(Math.random() * OCCUPATIONS.length);
  const randomOccupation = OCCUPATIONS[randomIndexOcc];

  // Classic min-max random integer formula
  const randomRate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return {
    name: randomName,
    occupation: randomOccupation,
    rate: randomRate,
  };
}

// 2. Initial array of starter freelancers
const freelancers = [
  { name: "Alice", occupation: "Writer", rate: 30 },
  { name: "Bob", occupation: "Teacher", rate: 50 },
  { name: "Carol", occupation: "Programmer", rate: 70 },
];

// 3. Simple for-loop function to calculate the average price
function calculateAverageRate() {
  if (freelancers.length === 0) {
    return 0;
  }

  let totalSum = 0;
  for (let i = 0; i < freelancers.length; i++) {
    totalSum = totalSum + freelancers[i].rate;
  }

  const average = totalSum / freelancers.length;
  return average.toFixed(2); // Rounds to 2 decimal places
}

// === Components ===

// 5. Function to build a table row for one freelancer
function FreelancerRow(freelancer) {
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  nameCell.textContent = freelancer.name;

  const occupationCell = document.createElement("td");
  occupationCell.textContent = freelancer.occupation;

  const rateCell = document.createElement("td");
  rateCell.textContent = "$" + freelancer.rate;

  row.appendChild(nameCell);
  row.appendChild(occupationCell);
  row.appendChild(rateCell);

  return row;
}

// 6. Function to build the table structure
function FreelancerTable() {
  const table = document.createElement("table");

  // Explicitly creating table headers instead of dense innerHTML templates
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  const thName = document.createElement("th");
  thName.textContent = "Name";
  const thOcc = document.createElement("th");
  thOcc.textContent = "Occupation";
  const thRate = document.createElement("th");
  thRate.textContent = "Hourly Rate";

  headerRow.appendChild(thName);
  headerRow.appendChild(thOcc);
  headerRow.appendChild(thRate);
  thead.appendChild(headerRow);

  const tbody = document.createElement("tbody");
  tbody.id = "FreelancerRows";

  // Using a regular for-loop to append each row
  for (let i = 0; i < freelancers.length; i++) {
    const rowElement = FreelancerRow(freelancers[i]);
    tbody.appendChild(rowElement);
  }

  table.appendChild(thead);
  table.appendChild(tbody);

  return table;
}

// 7. Function to handle the average text header
function AverageRateHeader() {
  const header = document.createElement("h2");
  header.id = "AverageRateHeader";
  header.textContent =
    "The average hourly rate is $" + calculateAverageRate() + ".";
  return header;
}

// === Render ===

// 8. Mount the items to the primary #app div container
function render() {
  const appContainer = document.querySelector("#app");
  appContainer.innerHTML = ""; // Clear existing layout completely

  const title = document.createElement("h1");
  title.textContent = "Freelancer Forum";
  appContainer.appendChild(title);

  // Append component results
  const currentHeader = AverageRateHeader();
  const currentTable = FreelancerTable();

  appContainer.appendChild(currentHeader);
  appContainer.appendChild(currentTable);
}

// Initial page load mount
render();

// === Interval Logic ===
// Set up standard window interval to push a new freelancer every 3 seconds
const addFreelancerInterval = setInterval(function () {
  if (freelancers.length >= NUM_FREELANCERS) {
    clearInterval(addFreelancerInterval);
    return;
  }

  const nextFreelancer = generateRandomFreelancer();
  freelancers.push(nextFreelancer);

  // Directly locate elements to push updates cleanly without refreshing everything
  const tableBody = document.querySelector("#FreelancerRows");
  if (tableBody) {
    const newRow = FreelancerRow(nextFreelancer);
    tableBody.appendChild(newRow);
  }

  const headerText = document.querySelector("#AverageRateHeader");
  if (headerText) {
    headerText.textContent =
      "The average hourly rate is $" + calculateAverageRate() + ".";
  }
}, 3000);
