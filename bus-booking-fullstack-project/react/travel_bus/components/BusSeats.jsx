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
    <div>
        {bus&&(
            <div>
                <div>Bus Name: {bus.bus_name}</div>
                <div>Number: {bus.number}</div>
                <div>Origin: {bus.origin}</div>
                <div>Destination: {bus.destination}</div>
                <div>Start Time: {bus.start_time}</div>
                <div>Reach Time: {bus.reach_time}</div>
                <div>Price: {bus.price}</div>
            </div>
        )}
        <div>
            {seats.map((seat)=>{
                return(
                    <div key={seat.id}>
                    <button onClick={()=>handleBook(seat.id)} 
                        style={{color:seat.is_booked? 'red':'green'}}>
                        Seat Number {seat.seat_number}
                    </button>
                    </div>
                )
            })}
        </div>
      
    </div>
  )
}

export default BusSeats
