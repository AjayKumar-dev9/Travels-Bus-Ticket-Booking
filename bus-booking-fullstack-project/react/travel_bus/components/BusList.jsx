import React,{useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BusList = () => {
    const [buses,setBuses] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchBuses = async()=>{
            try{
                const responce = await axios.get('http://localhost:8000/api/buses/')
                setBuses(responce.data)
            }
            catch(error){
                console.log('error in featching bus',error)
            }
        }
        fetchBuses()
    },[])

    const handleViewSeats=(id)=>{
        navigate(`/bus/${id}`)
    }
  return (
    <div>
      {buses.map((item)=>{
        return(
            <div key={item.id}>
                <div>Bus Name: {item.bus_name}</div>
                <div>Number: {item.number}</div>
                <div>Origin: {item.origin}</div>
                <div>Destination: {item.destination}</div>
                <div>Start Time: {item.start_time}</div>
                <div>Reach Time: {item.reach_time}</div>
                <div>Price: {item.price}</div>
                <button onClick={()=>handleViewSeats(item.id)} >View Seats</button>
                <hr></hr>
            </div>
        )
      })}
    </div>
  )
}

export default BusList
