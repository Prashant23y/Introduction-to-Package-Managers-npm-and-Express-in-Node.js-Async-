const url = require("url");

function parseURL(fullUrl) {
  if (!fullUrl || typeof fullUrl !== "string") {
    return { error: "Invalid or missing URL" };
  }

  try {
    const parsed = new URL(fullUrl);
    const queryObj = {};
    parsed.searchParams.forEach((value, key) => {
      queryObj[key] = value;
    });

    return {
      hostname: parsed.hostname,
      pathname: parsed.pathname,
      query: queryObj,
    };
  } catch (err) {
    return { error: "Malformed URL" };
  }
}

module.exports = parseURL;
