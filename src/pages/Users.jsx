import Table from "../components/Table";

function Users() {
  const users = [
    {
      name: "John",
      email: "john@gmail.com"
    },
    {
      name: "Alex",
      email: "alex@gmail.com"
    }
  ];

  return (
    <div className="p-10">

      <h1 className="text-3xl mb-5 font-bold">
        Users
      </h1>

      <Table users={users} />

    </div>
  );
}

export default Users;