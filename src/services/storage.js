export const getChecks = () => {
  const data = localStorage.getItem("checks");

  // Явная проверка на строку "undefined"
  if (data === "undefined" || data === null) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parsing checks data", e);
    return [];
  }
};

export const saveChecks = (checks) => {
  if (!Array.isArray(checks)) {
    console.error("saveChecks expects an array, got:", checks);
    return;
  }
  localStorage.setItem("checks", JSON.stringify(checks));
};
