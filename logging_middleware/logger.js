const LOG_API =
  "http://20.207.122.201/evaluation-service/logs";

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJibC5zYy5wMmNzZTI1MDAxQGJsLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjI1MjgsImlhdCI6MTc3ODA2MTYyOCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6Ijg3NTYxNGUyLTE1MzItNGZmYy04NGEwLTRhZmQ4N2M0YjMxMyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFsdm4gbWFuaWthbnRoYSBzdWRhcnNoYW4iLCJzdWIiOiI0MDhkZGIxMC0zMDE0LTRhNGYtODI5Ny1iNzJkMzQ3MmVjYTYifSwiZW1haWwiOiJibC5zYy5wMmNzZTI1MDAxQGJsLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJuYW1lIjoiYWx2biBtYW5pa2FudGhhIHN1ZGFyc2hhbiIsInJvbGxObyI6ImJsLnNjLnAyY3NlMjUwMDEiLCJhY2Nlc3NDb2RlIjoiUFRCTW1RIiwiY2xpZW50SUQiOiI0MDhkZGIxMC0zMDE0LTRhNGYtODI5Ny1iNzJkMzQ3MmVjYTYiLCJjbGllbnRTZWNyZXQiOiJHVWdUV0FKU3NQQWphRXNiIn0.9EC2QXneUtSRTQKflP0ytNl9UzG2ZKFw64LQnKfGH1I";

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

    console.log(
      "Sending Log:",
      body
    );

    const response = await fetch(
      LOG_API,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          "Authorization":
            `Bearer ${TOKEN}`
        },

        body: JSON.stringify(body)
      }
    );
    console.log(
      "Status Code:",
      response.status
    );

    const data =
      await response.json();

    console.log(
      "API Response:",
      data
    );

    if (response.ok) {

      console.log(
        "Log Created Successfully"
      );

    } else {

      console.log(
        "Log Failed"
      );

    }

  } catch (error) {

    console.error(
      "Logger Error:",
      error
    );

  }

};