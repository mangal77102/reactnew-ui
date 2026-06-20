function Rendering() {
  const users = [
    {
      id: 1,
      name: "mangal",
      role: "developer",
    },
    {
      id: 2,
      name: "ram",
      role: "developer1",
    },
    {
      id: 3,
      name: "jay",
      role: "developer2",
    },
  ];

  const colors = ["red", "yellow", "orange", "blue"];

  const fruits = ["mango", "banana", "chiku", "apple"];

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.role}
          </li>
        ))}
      </ul>

      <h2>Colors</h2>
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>

      <h2>Fruits</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default Rendering;