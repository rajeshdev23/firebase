import React, { useState } from 'react'
import { firebaseApp } from '../context/Firebase'
import { getFirestore, addDoc, collection } from 'firebase/firestore'
import { data } from 'react-router-dom'

const firestore = getFirestore(firebaseApp)

const Data = () => {
    const [formData, setFormData] = useState({
        cityName: "",
        name: '',
        longtitude: "",
        latitude: "",
        gender: ""
    })
    const handleOnChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }
    const inputClass = "border px-6 py-2  rounded border-gray-900 text-gray-900 mr-4"
    const handleSubmit = async () => {
        try {
            const result = await addDoc(collection(firestore, "cities"), {
                name: formData.name,
                city: formData.cityName,
                longtitude: formData.longtitude,
                latitude: formData.latitude,
                gender: formData.gender
            })
            alert("data added successfully")
            setFormData({
                cityName: "",
                name: '',
                longtitude: "",

                latitude: "",
                gender: ""

            })
        } catch (error) {
            alert(error)

        }
        const getData = async()=>{

        }


    }
    return (
        <>
            <div className="container mx-auto py-40">
                <input type="text" className={inputClass} placeholder='City Name' name='cityName' onChange={handleOnChange} value={formData.cityName} />
                <input type="text" className={inputClass} name='name' placeholder='Enter Your Name' onChange={handleOnChange} value={formData.name} />
                <input type="text" className={inputClass} name='longtitude' placeholder='Longtitude' onChange={handleOnChange} value={formData.longiude} />
                <input type="text" className={inputClass} name='latitude' placeholder='Latitude' onChange={handleOnChange} value={formData.latitude} />
                <label htmlFor="gender">SElect gender</label>
                <input type="radio" name='gender' value="Male" checked={formData.gender === "Male"} onChange={handleOnChange} />
                <input type="radio" name='gender' value="Female" checked={formData.gender === "Female"} onChange={handleOnChange} />
                <input type="radio" name='gender' value="Other" checked={formData.gender === "Other"} onChange={handleOnChange} />

                <button className={inputClass} onClick={handleSubmit} >Submit</button>
            </div>
        </>
    )
}
export default Data
