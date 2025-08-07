import axios from "axios";

const BASE_URL = "http://20.244.56.144/evaluation-service";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYWtzaHV2ZzA2QGdtYWlsLmNvbSIsImV4cCI6MTc1NDU0NTUzMywiaWF0IjoxNzU0NTQ0NjMzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjVlZjU0OTMtNzgxOC00OTJmLTliMDUtZWIzMzE2NmE3NjY4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmFrc2hpdGEiLCJzdWIiOiIyMjA2ZmYzNS0zNTViLTQ2ODgtOWZiYi1hYzI0ODEwZWZjMWEifSwiZW1haWwiOiJyYWtzaHV2ZzA2QGdtYWlsLmNvbSIsIm5hbWUiOiJyYWtzaGl0YSIsInJvbGxObyI6IjFudDIyY3MxNTYiLCJhY2Nlc3NDb2RlIjoidFNnYm1UIiwiY2xpZW50SUQiOiIyMjA2ZmYzNS0zNTViLTQ2ODgtOWZiYi1hYzI0ODEwZWZjMWEiLCJjbGllbnRTZWNyZXQiOiJ1ZG1NQUFlblBta0dyR0ZjIn0.pVXRSeP4n3H7T_5nBgcEHpJUbbFaQpt39uMVKXkxIVI"; // Replace with actual token

export function logEvent(stack, payload) {
  axios.post(
    `${BASE_URL}/logs`,
    {
      stack,
      level: "info",
      package: "frontend",
      message: JSON.stringify(payload),
    },
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  ).catch((err) => {
    console.error("Logging failed", err.message);
  });
}
