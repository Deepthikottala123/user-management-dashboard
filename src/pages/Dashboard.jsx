import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import FilterModal from "../components/FilterModal";
import Loader from "../components/Loader";

import {
  fetchUsers,
  addUser,
  updateUser,
  removeUser,
} from "../services/userService";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);

  const [sortOrder, setSortOrder] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  // Load users
  const loadUsers = async () => {
    try {
      setLoading(true);

      const savedUsers = localStorage.getItem("users");

      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      } else {
        const data = await fetchUsers();

        setUsers(data);

        localStorage.setItem(
          "users",
          JSON.stringify(data)
        );
      }
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // Add / Edit User
  const handleSave = async (user) => {
    try {
      // EDIT USER
      if (selectedUser) {
        await updateUser(selectedUser.id, user);

        const updatedUsers = users.map((u) =>
          u.id === selectedUser.id
            ? { ...user, id: selectedUser.id }
            : u
        );

        setUsers(updatedUsers);

        localStorage.setItem(
          "users",
          JSON.stringify(updatedUsers)
        );

        setSelectedUser(null);

        toast.success("User updated successfully");
      }

      // ADD USER
      else {
        await addUser(user);

        const maxId =
          users.length > 0
            ? Math.max(...users.map((u) => u.id))
            : 0;

        const updatedUsers = [
          ...users,
          { ...user, id: maxId + 1 },
        ];

        setUsers(updatedUsers);

        localStorage.setItem(
          "users",
          JSON.stringify(updatedUsers)
        );

        toast.success("User added successfully");
      }

      setShowForm(false);
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    try {
      await removeUser(id);

      const updatedUsers = users.filter(
        (user) => user.id !== id
      );

      setUsers(updatedUsers);

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      toast.success("User deleted successfully");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  // Filter + Search + Sort
  const filteredUsers = users
    .filter((user) => {
      return (
        user.firstName
          .toLowerCase()
          .includes(filters.firstName.toLowerCase()) &&
        user.lastName
          .toLowerCase()
          .includes(filters.lastName.toLowerCase()) &&
        user.email
          .toLowerCase()
          .includes(filters.email.toLowerCase()) &&
        user.department
          .toLowerCase()
          .includes(filters.department.toLowerCase())
      );
    })
    .filter(
      (user) =>
        user.firstName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.lastName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.firstName.localeCompare(
          b.firstName
        );
      }

      if (sortOrder === "desc") {
        return b.firstName.localeCompare(
          a.firstName
        );
      }

      return 0;
    });

  // Pagination
  const indexLast = currentPage * usersPerPage;
  const indexFirst = indexLast - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexFirst,
    indexLast
  );

  return (
    <div className="container">
      <h1>User Management Dashboard</h1>

      <div className="top-bar">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <button onClick={() => setShowForm(true)}>
          Add User
        </button>

        <button onClick={() => setShowFilter(true)}>
          Filter
        </button>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value)
          }
        >
          <option value="">Sort</option>
          <option value="asc">A-Z</option>
          <option value="desc">Z-A</option>
        </select>

        <select
          value={usersPerPage}
          onChange={(e) => {
            setUsersPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <UserTable
          users={currentUsers}
          onEdit={(user) => {
            setSelectedUser(user);
            setShowForm(true);
          }}
          onDelete={handleDelete}
        />
      )}

      <Pagination
        totalUsers={filteredUsers.length}
        usersPerPage={usersPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {showForm && (
        <UserForm
          onSave={handleSave}
          selectedUser={selectedUser}
          closeForm={() => {
            setShowForm(false);
            setSelectedUser(null);
          }}
        />
      )}

      {showFilter && (
        <FilterModal
          onApply={(data) => {
            setFilters(data);
            setShowFilter(false);
          }}
          closeModal={() => setShowFilter(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;