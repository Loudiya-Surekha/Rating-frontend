export default function SortableHeader({ label, field, sortBy, sortOrder, onSort }) {
  const isActive = sortBy === field;

  const handleClick = () => {
    if (isActive) {
      onSort(field, sortOrder === "asc" ? "desc" : "asc");
    } else {
      onSort(field, "asc");
    }
  };

  return (
    <th className="sort-icon" onClick={handleClick}>
      {label}{" "}
      {isActive ? (
        sortOrder === "asc" ? (
          <i className="bi bi-sort-up text-primary"></i>
        ) : (
          <i className="bi bi-sort-down text-primary"></i>
        )
      ) : (
        <i className="bi bi-arrow-down-up text-muted" style={{ fontSize: "0.75rem" }}></i>
      )}
    </th>
  );
}