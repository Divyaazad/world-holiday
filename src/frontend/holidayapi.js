export async function fetchHolidays(countryCode, year) {
  const url = `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`;

  console.log("Fetching holidays from:", url);

  try {
    const response = await fetch(url);

    console.log("Response status:", response.status);

    if (!response.ok) {
      throw new Error(
        `Holiday API failed with status ${response.status}`
      );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid holiday data received from API.");
    }

    const normalizedData = data.map((holiday) => ({
      ...holiday,

      subdivisionCodes: Array.isArray(
        holiday.counties
      )
        ? holiday.counties
        : [],

      countryCode:
        holiday.countryCode || countryCode,

      global:
        holiday.global === true,
    }));

    console.log(
      "Normalized holiday data:",
      normalizedData
    );

    return normalizedData;
  } catch (error) {
    console.error(
      "Holiday API Error:",
      error
    );

    throw error;
  }
}