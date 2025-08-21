export default async function StudentsPage() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "no-store"   
  });
  const data = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎓 Student List (SSR)</h1>
      <ul>
        {data.users.slice(0, 10).map((student) => (
          <li key={student.id}>
            {student.firstName} {student.lastName} - {student.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
