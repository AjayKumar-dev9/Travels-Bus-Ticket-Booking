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
    <div>
        {bookings.map((item)=>{
            return(
                <div key={item.id}>
                    Name: {item.user}<br/>
                    Bus Name: {item.bus}<br/>
                    Seat Number: {item.seat}<br/>
                    Booking Time: {item.booking_time}<br/>
                    <hr/>
                </div>
            )
        })}
      
    </div>
  )
}

export default UserBookings
