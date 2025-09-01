import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const BusSeats = ({token}) => {
    const [bus,setBus] = useState(null)
    const [seats,setSeats] = useState([])
    const navigate = useNavigate()
    const {busId} = useParams()

    useEffect(()=>{
        const featchBusDetails = async()=>{
            try{
                const response = await axios(`http://127.0.0.1:8000/api/buses/${busId}`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            }
            catch(error){
                console.log('Error in fatching datils',error)
            }
        }
        featchBusDetails()
    },[busId])

    const handleBook = async(seatId)=>{
        if(!token){
            alert('please login for booking seat.')
            navigate('/login')
            return
        }
        try{
            const response = await axios.post('http://127.0.0.1:8000/api/booking/',
                {seat:seatId},
                {
                    headers:{
                        Authorization: `Token ${token}`
                    }
                }
            )
            alert('Booking successfull')
            setSeats((prevSeats)=>
                prevSeats.map((seat)=>
                    seat.id === seatId?{...seat,is_booked:true}:seat
                )
            );

        }
        catch(error){
            alert(error.response?.data?.error || 'Booking Failed')
        }

    }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
  {bus && (
    <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
      <h2 className="text-2xl font-bold text-indigo-700">{bus.bus_name}</h2>
      <p className="text-sm text-gray-600 mt-1">Bus No: {bus.number}</p>
      <p className="text-gray-700">From <span className="font-semibold">{bus.origin}</span> → <span className="font-semibold">{bus.destination}</span></p>
      <p className="text-sm text-gray-500">Departure: {bus.start_time} | Arrival: {bus.reach_time}</p>
      <p className="mt-2 text-lg font-bold text-green-600">Price: ₹{bus.price}</p>
    </div>
  )}

  <h3 className="text-xl font-semibold mb-4">Choose Your Seat</h3>
  <div className="grid grid-cols-4 gap-4">
    {seats.map((seat) => (
      <button
        key={seat.id}
        onClick={() => handleBook(seat.id)}
        disabled={seat.is_booked}
        className={`py-3 rounded-lg text-white font-semibold transition
          ${seat.is_booked ? "bg-red-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
      >
        {seat.seat_number}
      </button>
    ))}
  </div>
</div>
  )
}

export default BusSeats
