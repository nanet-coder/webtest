import { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Pagination, Box,Button
} from "@mui/material";
import axios from "axios";
import FormAdd from "../components/FormAdd";

export default function ProductsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);

  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  // Fetch products from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://reanweb.com/api/teaching/get-news.php");
        setData(response.data);
      } catch (err) {
        setError(err.message || "Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddItem = (newItem) => {
    // Add the new item to the table dynamically
    setData((prev) => [newItem, ...prev]);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedRows = data.slice(startIndex, endIndex);
  const totalPages = Math.ceil(data.length / rowsPerPage);

  return (
    <Box>
      {/* Add button */}
      <Box textAlign="right" mb={2}>
        <Button variant="contained" onClick={() => setOpenForm(true)}>Add New</Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f0f0f0" }}>
            <TableRow>
              <TableCell><b>ID</b></TableCell>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Description</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedRows.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{item.des}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={2}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>

      {/* Form Popup */}
      <FormAdd
        open={openForm}
        onClose={() => setOpenForm(false)}
        onAdd={handleAddItem}
      />
    </Box>
  );
}
