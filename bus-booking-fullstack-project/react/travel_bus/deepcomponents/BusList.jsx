import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BusList = () => {
  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [filters, setFilters] = useState({
    origin: "",
    destination: "",
    date: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/buses/");
        setBuses(response.data);
        setFilteredBuses(response.data);
      } catch (error) {
        console.log("Error fetching buses", error);
      }
    };
    fetchBuses();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Apply filters
  const handleSearch = () => {
    let results = buses;

    if (filters.origin) {
      results = results.filter((bus) =>
        bus.origin.toLowerCase().includes(filters.origin.toLowerCase())
      );
    }
    if (filters.destination) {
      results = results.filter((bus) =>
        bus.destination.toLowerCase().includes(filters.destination.toLowerCase())
      );
    }
    // If backend has date field, you can filter here
    setFilteredBuses(results);
  };

  const handleViewSeats = (id) => {
    navigate(`/bus/${id}`);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Search Bar */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Search Buses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="origin"
            placeholder="From (Origin)"
            value={filters.origin}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <input
            type="text"
            name="destination"
            placeholder="To (Destination)"
            value={filters.destination}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <input
            type="date"
            name="date"
            value={filters.date}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Search
          </button>
        </div>
      </div>

      {/* Bus Results */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Available Buses
      </h2>
      {filteredBuses.length === 0 ? (
        <p className="text-gray-500">No buses found for the selected route.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBuses.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold text-indigo-700">
                {item.bus_name}
              </h3>
              <p className="text-sm text-gray-600 mt-1">Bus No: {item.number}</p>

              <div className="mt-3 flex justify-between text-sm text-gray-600">
                <span>{item.origin}</span>
                <span className="text-gray-400">→</span>
                <span>{item.destination}</span>
              </div>

              <div className="mt-2 text-sm">
                <p>
                  <span className="font-medium">Departure:</span>{" "}
                  {item.start_time}
                </p>
                <p>
                  <span className="font-medium">Arrival:</span>{" "}
                  {item.reach_time}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-green-600">
                  ₹{item.price}
                </span>
                <button
                  onClick={() => handleViewSeats(item.id)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  View Seats
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BusList;
