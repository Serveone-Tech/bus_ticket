import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Modal from "@mui/material/Modal";
import { format } from "date-fns";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const BusSeat = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    name: "",
    email: "",
    seatNumber: "",
    available: true,
  });
  const [travelDate, setTravelDate] = useState(null);

  const seats = [
    { id: 1, seatNumber: "A1", available: true },
    { id: 2, seatNumber: "A2", available: true },
    { id: 3, seatNumber: "A3", available: true },
    { id: 4, seatNumber: "A4", available: true },
    { id: 5, seatNumber: "A5", available: true },
    { id: 6, seatNumber: "A6", available: true },
    { id: 7, seatNumber: "A7", available: true },
    { id: 8, seatNumber: "A8", available: true },
    { id: 9, seatNumber: "A9", available: true },
    { id: 10, seatNumber: "A10", available: true },
    { id: 11, seatNumber: "A11", available: true },
    { id: 12, seatNumber: "A12", available: true },
    { id: 13, seatNumber: "A13", available: true },
    { id: 14, seatNumber: "A14", available: true },
    { id: 15, seatNumber: "A15", available: true },
    { id: 16, seatNumber: "B1", available: true },
    { id: 17, seatNumber: "B2", available: true },
    { id: 18, seatNumber: "B3", available: true },
    { id: 19, seatNumber: "B4", available: true },
    { id: 20, seatNumber: "B5", available: true },
    { id: 21, seatNumber: "B6", available: true },
    { id: 22, seatNumber: "B7", available: true },
    { id: 23, seatNumber: "B8", available: true },
    { id: 24, seatNumber: "B9", available: true },
    { id: 25, seatNumber: "B10", available: true },
    { id: 26, seatNumber: "B11", available: true },
    { id: 27, seatNumber: "B12", available: true },
    { id: 28, seatNumber: "B13", available: true },
    { id: 29, seatNumber: "B14", available: true },
    { id: 30, seatNumber: "B15", available: true },
  ];

  let booking = [
    {
      date: travelDate,
      sheet_data: [
        {
          id: 1,
          seatNumber: selectedSeat?.seatNumber,
          name: bookingDetails.name,
          email: bookingDetails.email,
          available: false,
        },
      ],
    },
  ];

  const handleOpenModal = (seat) => {
    // const formattedDate = format(travelDate.$d, 'MM/dd/yyyy');
    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const matchingBooking = existingBookings.flat().find((bookingItem) => {
      return (
        bookingItem.date === travelDate &&
        bookingItem.sheet_data.some(
          (sheet) => sheet.seatNumber === seat.seatNumber
        )
      );
    });

    if (matchingBooking) {
      // setBookingDetails({
      //     name: matchingBooking.sheet_data[0].name,
      //     email: matchingBooking.sheet_data[0].email,
      //     seatNumber: matchingBooking.sheet_data[0].seatNumber,
      //     available: false,
      // });
      setOpenModal(false);
    } else {
      setBookingDetails({
        name: "",
        email: "",
        seatNumber: seat.seatNumber,
        available: true,
      });
      setOpenModal(true);
    }
    setSelectedSeat(seat);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setBookingDetails({
      ...bookingDetails,
      [id]: value,
    });
  };

  const handleSubmit = () => {
    let existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    existingBookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    alert("Booking submitted!");
    handleCloseModal();
  };

  const filteredSeats = seats.filter((seat) => {
    console.log("seat:==", seat);
    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    console.log("existingBookings==", existingBookings);
    const isSeatAvailable = existingBookings.every((bookingItem) => {
      if (bookingItem.date === travelDate) {
        return bookingItem.sheet_data.every((sheet) => sheet.available);
      }

      return true;
    });
    return isSeatAvailable;
  });

  return (
    <>
      <div>
        <h3>Click on an Available seat to proceed with your transaction</h3>
        <div className="custom-datePicker">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label="Choose Travel Date"
                value={travelDate}
                onChange={(newValue) => {
                  let date = format(newValue.$d, "MM/dd/yyyy");
                  setTravelDate(date);
                }}
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>

        <h4>Lower Deck</h4>
        <div className="container">
          {filteredSeats.slice(0, 5).map((seat, index) => {
            console.log("seat==", seat);
            return (
              <TextField
                key={index}
                id={`name-${seat.id}`}
                label={`${seat.seatNumber}`}
                variant="outlined"
                fullWidth
                sx={{
                  mt: 2,
                  width: "200px",
                  cursor: "pointer",
                }}
                className={seat.available ? "available-seat" : "booked-seat"}
                onClick={() => handleOpenModal(seat)}
              />
            );
          })}
        </div>
        <div className="container">
          {filteredSeats.slice(5, 10).map((seat, index) => (
            <TextField
              key={index}
              id={`name-${seat.id}`}
              label={`${seat.seatNumber}`}
              variant="outlined"
              fullWidth
              sx={{ mt: 2, width: "200px", cursor: "pointer" }}
              onClick={() => handleOpenModal(seat)}
            />
          ))}
        </div>
        <div className="container">
          {filteredSeats.slice(10, 15).map((seat, index) => (
            <TextField
              key={index}
              id={`name-${seat.id}`}
              label={`${seat.seatNumber}`}
              variant="outlined"
              fullWidth
              sx={{ mt: 10, width: "200px", cursor: "pointer" }}
              onClick={() => handleOpenModal(seat)}
            />
          ))}
        </div>
        <div>
          <h4>Upper Deck</h4>
          <div className="container">
            {filteredSeats.slice(15, 20).map((seat, index) => (
              <TextField
                key={index}
                id={`name-${seat.id}`}
                label={`${seat.seatNumber}`}
                variant="outlined"
                fullWidth
                sx={{ mt: 2, width: "200px", cursor: "pointer" }}
                onClick={() => handleOpenModal(seat)}
              />
            ))}
          </div>

          <div className="container">
            {filteredSeats.slice(20, 25).map((seat, index) => (
              <TextField
                key={index}
                id={`name-${seat.id}`}
                label={`${seat.seatNumber}`}
                variant="outlined"
                fullWidth
                sx={{
                  mt: 2,
                  width: "200px",
                  cursor: "pointer",
                  color: seat.available ? "inherit" : "red",
                }}
                onClick={() => handleOpenModal(seat)}
              />
            ))}
          </div>
          <div className="container">
            {filteredSeats.slice(25, 30).map((seat, index) => (
              <TextField
                key={index}
                id={`name-${seat.id}`}
                label={`${seat.seatNumber}`}
                variant="outlined"
                fullWidth
                sx={{ mt: 10, width: "200px", cursor: "pointer" }}
                onClick={() => handleOpenModal(seat)}
              />
            ))}
          </div>
        </div>
        <Modal
          open={openModal}
          onClose={handleCloseModal}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
              Booking Details for Seat
            </Typography>
            <TextField
              id="name"
              label="Name"
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
              value={bookingDetails.name}
              onChange={handleInputChange}
            />
            <TextField
              id={`email`}
              label="Email"
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
              value={bookingDetails.email}
              onChange={handleInputChange}
            />
            <TextField
              id={`seat-number`}
              label="Seat Number"
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
              value={selectedSeat ? selectedSeat.seatNumber : ""}
              onChange={handleInputChange}
            />
            <Button
              onClick={() => {
                handleSubmit();
                setOpenModal(false);
              }}
            >
              Submit
            </Button>
          </Box>
        </Modal>
      </div>
    </>
  );
};

export default BusSeat;
