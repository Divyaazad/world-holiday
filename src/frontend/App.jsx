import { useEffect, useMemo, useState } from "react";
import { fetchHolidays } from "./holidayapi";
import countries from "./country";
import "./App.css";

function App() {

  // STATE


  const [selectedCountry, setSelectedCountry] = useState(null);
  const [holidays, setHolidays] = useState([]);

  const [selectedSubdivision, setSelectedSubdivision] =
    useState("all");

  const [selectedMonth, setSelectedMonth] =
    useState("all");

  const [year, setYear] = useState(2026);

  const [search, setSearch] = useState("");

  const [holidaySearch, setHolidaySearch] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [view, setView] = useState("list");

  // LOAD HOLIDAYS


  const loadHolidays = async (country, selectedYear) => {
    try {
      setLoading(true);
      setError("");
      setHolidays([]);
      setSelectedSubdivision("all");

      const data = await fetchHolidays(
        country.code,
        selectedYear
      );

      console.log("API DATA:", data);

      setHolidays(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to load holiday information."
      );
    } finally {
      setLoading(false);
    }
  };


  // COUNTRY SELECT


  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setHolidaySearch("");
    setSelectedMonth("all");

    loadHolidays(country, year);
  };

  // YEAR CHANGE


  const handleYearChange = (newYear) => {
    setYear(newYear);

    if (selectedCountry) {
      loadHolidays(selectedCountry, newYear);
    }
  };


  // COUNTRY SEARCH
 

  const filteredCountries = countries.filter(
    (country) =>
      country.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

 
  // SUBDIVISIONS


  const availableSubdivisions = useMemo(() => {
    const subdivisions = holidays.flatMap(
      (holiday) =>
        Array.isArray(holiday.subdivisionCodes)
          ? holiday.subdivisionCodes
          : []
    );

    return [...new Set(subdivisions)].sort();
  }, [holidays]);

  
  // FILTER HOLIDAYS


  const filteredHolidays = useMemo(() => {
    return holidays.filter((holiday) => {
      // MONTH FILTER
      if (selectedMonth !== "all") {
        const holidayMonth =
          new Date(holiday.date).getMonth() + 1;

        if (
          holidayMonth !== Number(selectedMonth)
        ) {
          return false;
        }
      }

      // STATE FILTER
      if (selectedSubdivision !== "all") {
        const subdivisions =
          holiday.subdivisionCodes || [];

        // National holiday applies everywhere
        if (holiday.global === true) {
          return true;
        }

        return subdivisions.includes(
          selectedSubdivision
        );
      }

      // HOLIDAY SEARCH
      if (holidaySearch.trim() !== "") {
        const searchText =
          holidaySearch.toLowerCase();

        const name =
          holiday.name?.toLowerCase() || "";

        const localName =
          holiday.localName?.toLowerCase() || "";

        if (
          !name.includes(searchText) &&
          !localName.includes(searchText)
        ) {
          return false;
        }
      }

      return true;
    });
  }, [
    holidays,
    selectedMonth,
    selectedSubdivision,
    holidaySearch,
  ]);

  // TOTAL / NATIONAL / REGIONAL


  const totalHolidays =
    filteredHolidays.length;

  const nationalHolidays =
    filteredHolidays.filter(
      (holiday) => holiday.global === true
    ).length;

  const regionalHolidays =
    filteredHolidays.filter(
      (holiday) => holiday.global !== true
    ).length;


  // NEXT HOLIDAY


  const nextHoliday = useMemo(() => {
    const today = new Date();

    const upcoming = holidays
      .filter((holiday) => {
        const holidayDate = new Date(
          holiday.date
        );

        return holidayDate >= today;
      })
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      );

    return upcoming[0] || null;
  }, [holidays]);

 
  // DAYS UNTIL NEXT HOLIDAY


  const daysUntilNextHoliday = useMemo(() => {
    if (!nextHoliday) return null;

    const today = new Date();

    const holidayDate = new Date(
      nextHoliday.date
    );

    const difference =
      holidayDate.getTime() -
      today.getTime();

    return Math.max(
      0,
      Math.ceil(
        difference /
          (1000 * 60 * 60 * 24)
      )
    );
  }, [nextHoliday]);


  // MONTH NAME


  const getMonthName = (date) => {
    return new Date(date).toLocaleDateString(
      "en-US",
      {
        month: "short",
      }
    );
  };

  
  // DATE
 

  const getDay = (date) => {
    return new Date(date).getDate();
  };

 
  // FORMAT DATE


  const formatFullDate = (date) => {
    return new Date(date).toLocaleDateString(
      "en-US",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };


  // GET HOLIDAY TYPE
 

  const getHolidayType = (holiday) => {
    if (
      holiday.types &&
      holiday.types.length > 0
    ) {
      return holiday.types.join(", ");
    }

    return holiday.global
      ? "National Holiday"
      : "Regional Holiday";
  };


  // SUBDIVISION DISPLAY


  const getSubdivisionName = (code) => {
    if (!code) return "All regions";
    return code;
  };


  // RESET FILTERS

  const resetFilters = () => {
    setSelectedSubdivision("all");
    setSelectedMonth("all");
    setHolidaySearch("");
  };

  
  // RENDER
 

  return (
    <div className="app">

      <nav className="navbar">

        <div className="brand">

          <div className="brand-icon">
            🌍
          </div>

          <div>
            <h2>HolidayHub</h2>

            <span>
              Global Holiday Explorer
            </span>
          </div>

        </div>

        <div className="nav-right">

          <span className="nav-status">
            ● Live Holiday Data
          </span>

        </div>

      </nav>

      <section className="hero">

        <div className="hero-content">

          <div className="hero-badge">
            ✨ EXPLORE THE WORLD
          </div>

          <h1>
            Discover holidays
            <br />

            <span>
              around the world.
            </span>
          </h1>

          <p>
            Find national and regional holidays
            for any country, state or province.
          </p>

        </div>


        <div className="hero-globe">

          <div className="globe">
            🌎
          </div>

          <div className="orbit orbit-one"></div>

          <div className="orbit orbit-two"></div>

        </div>

      </section>
  

      <main className="main-container">

        <section className="explorer-card">

          <div className="explorer-title">

            <div className="explorer-icon">
              🌍
            </div>

            <div>

              <h2>
                Where are you exploring?
              </h2>

              <p>
                Select a country to discover
                its holidays.
              </p>

            </div>

          </div>


          {/* COUNTRY SEARCH */}

          <div className="country-search">

            <span>🔎</span>

            <input
              type="text"
              placeholder="Search for a country..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>


          {/* COUNTRY LIST */}

          <div className="country-list">

            {filteredCountries
              .slice(0, 8)
              .map((country) => (

                <button
                  key={country.code}
                  className={
                    selectedCountry?.code ===
                    country.code
                      ? "country-pill active"
                      : "country-pill"
                  }
                  onClick={() =>
                    handleCountrySelect(
                      country
                    )
                  }
                >

                  <span className="country-flag">
                    {country.flag}
                  </span>

                  <span>
                    {country.name}
                  </span>

                  {selectedCountry?.code ===
                    country.code && (
                    <span className="check">
                      ✓
                    </span>
                  )}

                </button>

              ))}

          </div>

        </section>

        {selectedCountry && (

          <>

            <section className="filter-panel">

              <div className="selected-country">

                <div className="big-flag">
                  {selectedCountry.flag}
                </div>

                <div>

                  <span>
                    SELECTED COUNTRY
                  </span>

                  <h2>
                    {selectedCountry.name}
                  </h2>

                  <small>
                    Country Code:{" "}
                    <strong>
                      {selectedCountry.code}
                    </strong>
                  </small>

                </div>

              </div>


              <div className="filters">

                {/* YEAR */}

                <div className="filter-group">

                  <label>
                    YEAR
                  </label>

                  <select
                    value={year}
                    onChange={(e) =>
                      handleYearChange(
                        Number(
                          e.target.value
                        )
                      )
                    }
                  >

                    <option value="2025">
                      2025
                    </option>

                    <option value="2026">
                      2026
                    </option>

                    <option value="2027">
                      2027
                    </option>

                  </select>

                </div>


                {/* STATE */}

                <div className="filter-group">

                  <label>
                    STATE / PROVINCE
                  </label>

                  <select
                    value={
                      selectedSubdivision
                    }
                    onChange={(e) =>
                      setSelectedSubdivision(
                        e.target.value
                      )
                    }
                  >

                    <option value="all">
                      All States / Provinces
                    </option>

                    {availableSubdivisions.map(
                      (code) => (

                        <option
                          key={code}
                          value={code}
                        >
                          {getSubdivisionName(
                            code
                          )}
                        </option>

                      )
                    )}

                  </select>

                </div>


                {/* MONTH */}

                <div className="filter-group">

                  <label>
                    MONTH
                  </label>

                  <select
                    value={selectedMonth}
                    onChange={(e) =>
                      setSelectedMonth(
                        e.target.value
                      )
                    }
                  >

                    <option value="all">
                      All Months
                    </option>

                    <option value="1">
                      January
                    </option>

                    <option value="2">
                      February
                    </option>

                    <option value="3">
                      March
                    </option>

                    <option value="4">
                      April
                    </option>

                    <option value="5">
                      May
                    </option>

                    <option value="6">
                      June
                    </option>

                    <option value="7">
                      July
                    </option>

                    <option value="8">
                      August
                    </option>

                    <option value="9">
                      September
                    </option>

                    <option value="10">
                      October
                    </option>

                    <option value="11">
                      November
                    </option>

                    <option value="12">
                      December
                    </option>

                  </select>

                </div>

              </div>

            </section>


            {/*DASHBOARD STATS*/}

            {!loading && !error && (

              <section className="stats-grid">

                <div className="stat-card purple">

                  <div className="stat-icon">
                    🎉
                  </div>

                  <div>

                    <span>
                      TOTAL HOLIDAYS
                    </span>

                    <strong>
                      {totalHolidays}
                    </strong>

                  </div>

                </div>


                <div className="stat-card blue">

                  <div className="stat-icon">
                    🌎
                  </div>

                  <div>

                    <span>
                      NATIONAL
                    </span>

                    <strong>
                      {nationalHolidays}
                    </strong>

                  </div>

                </div>


                <div className="stat-card orange">

                  <div className="stat-icon">
                    📍
                  </div>

                  <div>

                    <span>
                      REGIONAL
                    </span>

                    <strong>
                      {regionalHolidays}
                    </strong>

                  </div>

                </div>


                <div className="stat-card green">

                  <div className="stat-icon">
                    ⏳
                  </div>

                  <div>

                    <span>
                      NEXT HOLIDAY
                    </span>

                    <strong>

                      {daysUntilNextHoliday !==
                      null
                        ? `${daysUntilNextHoliday}d`
                        : "--"}

                    </strong>

                  </div>

                </div>

              </section>

            )}


            {!loading &&
              !error &&
              nextHoliday && (

                <section className="next-holiday">

                  <div className="next-content">

                    <span className="section-label">
                      ✨ NEXT HOLIDAY
                    </span>

                    <h2>
                      {nextHoliday.name}
                    </h2>

                    <p>
                      {formatFullDate(
                        nextHoliday.date
                      )}
                    </p>

                    <div className="next-meta">

                      <span>
                        {selectedCountry.flag}{" "}
                        {selectedCountry.name}
                      </span>

                      <span>
                        {nextHoliday.global
                          ? "🌎 National"
                          : "📍 Regional"}
                      </span>

                    </div>

                  </div>


                  <div className="countdown">

                    <span>
                      IN
                    </span>

                    <strong>
                      {daysUntilNextHoliday}
                    </strong>

                    <span>
                      DAYS
                    </span>

                  </div>

                </section>

              )}

            <section className="holiday-section">

              <div className="holiday-section-header">

                <div>

                  <span className="section-label">
                    HOLIDAY CALENDAR
                  </span>

                  <h2>
                    Upcoming Holidays
                  </h2>

                  <p>
                    {selectedSubdivision ===
                    "all"
                      ? `All holidays in ${selectedCountry.name}`
                      : `Holidays for ${selectedSubdivision}`}
                  </p>

                </div>


                <div className="view-buttons">

                  <button
                    className={
                      view === "list"
                        ? "view-btn active"
                        : "view-btn"
                    }
                    onClick={() =>
                      setView("list")
                    }
                  >
                    ☰ List
                  </button>

                  <button
                    className={
                      view === "calendar"
                        ? "view-btn active"
                        : "view-btn"
                    }
                    onClick={() =>
                      setView("calendar")
                    }
                  >
                    ▦ Calendar
                  </button>

                </div>

              </div>


              {/* SEARCH HOLIDAYS */}

              <div className="holiday-search">

                <span>
                  🔎
                </span>

                <input
                  type="text"
                  placeholder="Search holidays..."
                  value={holidaySearch}
                  onChange={(e) =>
                    setHolidaySearch(
                      e.target.value
                    )
                  }
                />

                {(holidaySearch ||
                  selectedMonth !== "all" ||
                  selectedSubdivision !==
                    "all") && (

                  <button
                    onClick={resetFilters}
                    className="clear-btn"
                  >
                    Clear
                  </button>

                )}

              </div>

              {loading && (

                <div className="loading-container">

                  <div className="loading-spinner"></div>

                  <h3>
                    Finding holidays...
                  </h3>

                  <p>
                    Fetching the latest holiday
                    information.
                  </p>

                </div>

              )}

              {!loading && error && (

                <div className="error-container">

                  <div className="error-icon">
                    ⚠️
                  </div>

                  <h3>
                    Unable to load holidays
                  </h3>

                  <p>
                    {error}
                  </p>

                  <button
                    onClick={() =>
                      loadHolidays(
                        selectedCountry,
                        year
                      )
                    }
                  >
                    Try Again
                  </button>

                </div>

              )}

              {!loading &&
                !error &&
                view === "list" && (

                  <div className="holiday-grid">

                    {filteredHolidays.map(
                      (holiday, index) => (

                        <div
                          className="holiday-card"
                          key={`${holiday.date}-${holiday.name}-${index}`}
                        >

                          {/* DATE */}

                          <div className="date-box">

                            <span>
                              {getMonthName(
                                holiday.date
                              ).toUpperCase()}
                            </span>

                            <strong>
                              {getDay(
                                holiday.date
                              )}
                            </strong>

                            <small>
                              {year}
                            </small>

                          </div>


                          {/* CONTENT */}

                          <div className="holiday-content">

                            <div className="holiday-top">

                              <div>

                                <h3>
                                  {holiday.name}
                                </h3>

                                <p>
                                  {holiday.localName ||
                                    holiday.name}
                                </p>

                              </div>


                              <span
                                className={
                                  holiday.global
                                    ? "holiday-badge national"
                                    : "holiday-badge regional"
                                }
                              >

                                {holiday.global
                                  ? "🌎 NATIONAL"
                                  : "📍 REGIONAL"}

                              </span>

                            </div>


                            <div className="holiday-info">

                              <div>

                                <span>
                                  COUNTRY
                                </span>

                                <strong>
                                  {holiday.countryCode ||
                                    selectedCountry.code}
                                </strong>

                              </div>


                              <div>

                                <span>
                                  APPLICABLE
                                </span>

                                <strong>

                                  {holiday.global
                                    ? "All regions"
                                    : selectedSubdivision ===
                                      "all"
                                    ? "Regional"
                                    : selectedSubdivision}

                                </strong>

                              </div>


                              <div>

                                <span>
                                  TYPE
                                </span>

                                <strong>
                                  {getHolidayType(
                                    holiday
                                  )}
                                </strong>

                              </div>

                            </div>

                          </div>

                        </div>

                      )
                    )}

                  </div>

                )}

              {!loading &&
                !error &&
                filteredHolidays.length ===
                  0 && (

                  <div className="empty-container">

                    <div>
                      📅
                    </div>

                    <h3>
                      No holidays found
                    </h3>

                    <p>
                      Try changing your
                      country, state, month
                      or search.
                    </p>

                  </div>

                )}

            </section>

          </>

        )}

      {!selectedCountry && (

        <section className="welcome-section">

          <div className="welcome-icon">
            🌎
          </div>

          <h2>
            Ready to explore?
          </h2>

          <p>
            Select a country above and
            discover its holidays.
          </p>

        </section>

      )}

    </main>

    <footer className="footer">

      <span>
        🌍 HolidayHub
      </span>

      <span>
        Powered by Holiday API
      </span>

    </footer>

  </div>
  );
}

export default App;