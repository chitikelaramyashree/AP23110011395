import { useEffect } from "react";
import { getTopNotifications } from "./stage1";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYW15YXNocmVlX2NoaXRpa2VsYUBzcm1hcC5lZHUuaW4iLCJleHAiOjE3Nzc3MDQ5ODIsImlhdCI6MTc3NzcwNDA4MiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjkxMzFkMWVhLWExY2MtNDg5Zi04NDUzLWY2ZTlkY2Q4MjJkYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImNoaXRpa2VsYSByYW15YXNocmVlIiwic3ViIjoiOTcxNDQ0MzItM2MwOC00MmU3LTg3MGEtMTQ2OGQyM2NhYTgyIn0sImVtYWlsIjoicmFteWFzaHJlZV9jaGl0aWtlbGFAc3JtYXAuZWR1LmluIiwibmFtZSI6ImNoaXRpa2VsYSByYW15YXNocmVlIiwicm9sbE5vIjoiYXAyMzExMDAxMTM5NSIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6Ijk3MTQ0NDMyLTNjMDgtNDJlNy04NzBhLTE0NjhkMjNjYWE4MiIsImNsaWVudFNlY3JldCI6InBhcUJLV2t6SmRBQUhza0cifQ.1aZNIU8j76j6oOXFjY3WAcv7LOnBBZ9vkfQkJu88z-s"

function App() {
  useEffect(() => {

    getTopNotifications(token).then((data) => {
      console.log("TOP 10:", data);
    });
  }, []);

  return <h1>Check console</h1>;
}

export default App;