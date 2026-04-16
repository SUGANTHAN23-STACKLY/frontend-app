function Table({ users = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse bg-white shadow-md rounded-xl overflow-hidden">

        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="p-3 border">{index + 1}</td>
                <td className="p-3 border">{user.name}</td>
                <td className="p-3 border">{user.email}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="3"
                className="p-4 text-center text-gray-500 border"
              >
                No users found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}

export default Table;