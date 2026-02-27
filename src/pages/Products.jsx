import { Outlet } from "react-router-dom";

export default function Products() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Products</h1>
      <p>Check out our amazing products below:</p>
      <Outlet />
    </div>
  );
}