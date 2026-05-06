const LOG_API =
  "http://localhost:5000/logs";

export const Log = async (
  stack,
  level,
  packageName,
  message
) => {

  try {

    const body = {
      stack,
      level,
      package: packageName,
      message
    };

    const response =
      await fetch(LOG_API, {

      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify(body)

    });

    const data =
      await response.json();

    console.log(
      "Log Success:",
      data
    );

  } catch (error) {

    console.error(error);

  }

};