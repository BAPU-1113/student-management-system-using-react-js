import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchStudents } from "../redux/actions/studentActions";
import StudentDetails from "./StudentDetails";

const StudentList = () => {
  const dispatch = useDispatch();
  const { students, loading, error } = useSelector((state) => state.studentState);
  const { isAuthenticated } = useSelector((state) => state.authState);

  const [sortBy, setSortBy] = useState("name"); // 'name' | 'rollNumber'
  const [sortOrder, setSortOrder] = useState("asc"); // 'asc' | 'desc'
  const [filterClass, setFilterClass] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  // Unique list of classes for the filter dropdown
  const classOptions = useMemo(() => {
    const classes = new Set(students.map((s) => s.class));
    return ["all", ...Array.from(classes)];
  }, [students]);

  const visibleStudents = useMemo(() => {
    let result = [...students];

    // Filter by class
    if (filterClass !== "all") {
      result = result.filter((s) => s.class === filterClass);
    }

    // Filter by search term (name or roll number)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(term) ||
          s.rollNumber.toLowerCase().includes(term)
      );
    }

    // Sort
    result.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      // Numeric-aware comparison for roll numbers
      if (sortBy === "rollNumber") {
        valA = isNaN(valA) ? valA : Number(valA);
        valB = isNaN(valB) ? valB : Number(valB);
      } else {
        valA = String(valA).toLowerCase();
        valB = String(valB).toLowerCase();
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [students, filterClass, searchTerm, sortBy, sortOrder]);

  const toggleSortOrder = () =>
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Student List</h2>
        {isAuthenticated && (
          <Link to="/add" className="btn btn-primary">
            + Add Student
          </Link>
        )}
      </div>

      {/* Sorting & Filtering Controls */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <label className="form-label small text-muted">Sort by</label>
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="rollNumber">Roll Number</option>
          </select>
        </div>
        <div className="col-md-2">
          <label className="form-label small text-muted">Order</label>
          <button className="btn btn-outline-secondary w-100" onClick={toggleSortOrder}>
            {sortOrder === "asc" ? "Ascending ↑" : "Descending ↓"}
          </button>
        </div>
        <div className="col-md-3">
          <label className="form-label small text-muted">Filter by class</label>
          <select
            className="form-select"
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
          >
            {classOptions.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Classes" : c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label small text-muted">Search</label>
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading && <div className="alert alert-info">Loading students...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="table-responsive">
          <table className="table table-hover align-middle bg-white shadow-sm">
            <thead className="table-primary">
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Class</th>
                <th>Email</th>
                <th>Phone</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No students found.
                  </td>
                </tr>
              ) : (
                visibleStudents.map((student) => (
                  <StudentDetails key={student.id} student={student} />
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
