const API_URL =
  "http://4.224.186.213/evaluation-service/logs";

const TOKEN =
  "Bearer eyJhbGcioiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiZXhwIjoxNZQzNTcOMZQOLCJpYXQi0jE3NDM1NZQwNDQsImlzcyI6IkFmZm9yZG11ZCIsImp0aSI6ImQ5Y2JiNjk5LTZhMjctNDRhNS04ZDU5LThiMWJ1ZmE4MTZkYSIsInN1YiI6InJhbWtyaXNobmFAYWJjLmVkdSJ9LCJ1bWFpbCI6InJhbwtyaXNobmFAYWJjLmVkdSIsIm5hbwuioiJyYW0ga3Jpc2huYSIsInJvbGxObyI6ImFhMWJiIiwiYwNjZXNzQ29kZSI6InhnQXNOQyIsImNsaWVudElEIjoiZD1jYmI2OTktNmEyNy00NGE1LThkNTktOGIxYmVmYTgxNmRhIiwiY2xpZW50U2VjcmV0IjoidFZKYWFhUkJTZVhjulh1TSJ9.YApD98gq@IN_OWw7JMfmuUfK1m4hLTm7AICLDcLAzVg";

async function Log(
  stack,
  level,
  packageName,
  message
) {

  try {

    await fetch(API_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization:
          `Bearer ${TOKEN}`
      },

      body: JSON.stringify({

        stack: stack,
        level: level,
        package: packageName,
        message: message
      })
    });

  } catch (error) {

    console.error(
      "Logging failed",
      error
    );
  }
}

export default Log;