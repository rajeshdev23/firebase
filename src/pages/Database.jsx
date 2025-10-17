import React, { useState } from 'react'
import { firebaseApp } from '../context/Firebase'
import { getFirestore, addDoc, collection } from 'firebase/firestore'

const firestore = getFirestore(firebaseApp)
const Database = () => {
  const [formData, setFormData] = useState({
    cityname: '',
    gender: '',
    longitude: '',
    latitude: '',
  })

  // Handle input changes dynamically
  // const handleChange = (e) => {
  //   const { name, value } = e.target
  //   setFormData((prev) => ({ ...prev, [name]: value }))
  // }

  // const handform=(e)=>{
  //   const{name, value} = e.target
  //   setFormData((prev)=>({...prev, [name] : value}))
  // }

  const handleOnChange  = (e)=>{
   const {name, value} = e.target
   setFormData((prev)=> ({...prev, [name]: value}))
  }

  const addData = async () => {
    try {
      const result = await addDoc(collection(firestore, 'cities'), {
        name: formData.cityname,
        gender: formData.gender,
        longitude: formData.longitude,
        latitude: formData.latitude,
        createdAt: new Date(),
      })
      console.log('✅ Document written with ID:', result.id)
      alert('City added successfully!')
      setFormData({ cityname: '', gender: '', longitude: '', latitude: '' }) // reset form
    } catch (error) {
      console.error('❌ Error adding document:', error)
      alert('Failed to add city.')
    }
  }

  return (
    <div className="container m-auto pt-20 flex flex-col gap-4 w-80">
      <h2 className="text-xl font-bold">Add Your City</h2>
      <input
        type="text"
        placeholder="City Name"
        name="cityname"
        value={formData.cityname}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <label htmlFor="gender" className="font-semibold">Select Gender</label>
      <div className="flex gap-2">
        <label><input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} /> Male</label>
        <label><input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} /> Female</label>
        <label><input type="radio" name="gender" value="Others" checked={formData.gender === 'Others'} onChange={handleChange} /> Others</label>
      </div>

      <input
        type="text"
        name="longitude"
        placeholder="Longitude"
        value={formData.longitude}
        onChange={handleChange}
        className="border p-2 rounded"
      />
      <input
        type="text"
        name="latitude"
        placeholder="Latitude"
        value={formData.latitude}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <button
        className="bg-gray-900 border cursor-pointer transition-all text-white rounded-2xl px-4 py-2 hover:text-gray-900 hover:bg-white hover:border-gray-900"
        onClick={addData}
      >
        Add Data
      </button>
    </div>
  )
}
export default Database
