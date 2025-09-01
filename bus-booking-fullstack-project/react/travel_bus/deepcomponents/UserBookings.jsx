import axios from 'axios';
import React, {useState,useEffect} from 'react';

const UserBookings = ({token,userId}) => {
    const [bookings,setBookings] = useState([])
    const [bookingError,setBookingError] = useState(null)

    useEffect(()=>{
        const fetchBookings = async()=>{
            if(!token || !userId){
                return
            }
            try{
                const response = await axios.get(`http://localhost:8000/api/user/${userId}/booking/`,
                    {
                        headers:{
                            Authorization: `Token ${token}`
                        }
                    }
                )
                console.log('Booking data = ',response.data)
                setBookings(response.data)
            }
            catch(error){
                console.log('fetching details failed',error)
                setBookingError(
                    error.response?.data?.message
                )
            }
        }
        fetchBookings()
    },[userId,token])
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
  <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">My Bookings</h2>
  {bookings.length === 0 ? (
    <p className="text-gray-500 text-center">No bookings found.</p>
  ) : (
    <div className="space-y-4 max-w-2xl mx-auto">
      {bookings.map((item) => (
        <div key={item.id} className="bg-white shadow-md rounded-lg p-6">
          <p className="text-gray-700"><span className="font-semibold">Bus:</span> {item.bus}</p>
          <p className="text-gray-700"><span className="font-semibold">Seat:</span> {item.seat}</p>
          <p className="text-gray-700"><span className="font-semibold">Passenger:</span> {item.user}</p>
          <p className="text-sm text-gray-500 mt-2">Booked at: {item.booking_time}</p>
        </div>
      ))}
    </div>
  )}
</div>
  )
}

export default UserBookings
