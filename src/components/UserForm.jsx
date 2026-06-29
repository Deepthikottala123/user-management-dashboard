import { useState, useEffect } from "react";

function UserForm({ onSave, selectedUser, closeForm }) {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedUser) {
      setUser(selectedUser);
    }
  }, [selectedUser]);

  const validate = () => {
    let temp = {};

    if (!user.firstName)
      temp.firstName = "First name required";

    if (!user.lastName)
      temp.lastName = "Last name required";

    if (!user.email)
      temp.email = "Email required";

    if (!/\S+@\S+\.\S+/.test(user.email))
      temp.email = "Invalid email";

    if (!user.department)
      temp.department = "Department required";

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave(user);

    setUser({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    });

    closeForm();
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit} className="form">
        <h2>{selectedUser ? "Edit User" : "Add User"}</h2>

        <input
          placeholder="First Name"
          value={user.firstName}
          onChange={(e) =>
            setUser({ ...user, firstName: e.target.value })
          }
        />
        <p>{errors.firstName}</p>

        <input
          placeholder="Last Name"
          value={user.lastName}
          onChange={(e) =>
            setUser({ ...user, lastName: e.target.value })
          }
        />
        <p>{errors.lastName}</p>

        <input
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />
        <p>{errors.email}</p>

        <input
          placeholder="Department"
          value={user.department}
          onChange={(e) =>
            setUser({ ...user, department: e.target.value })
          }
        />
        <p>{errors.department}</p>

        <button type="submit">Save</button>
        <button type="button" onClick={closeForm}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default UserForm;