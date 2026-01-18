import React from 'react'
import {Plus, Trash2} from 'lucide-react'
import { useState } from 'react'
import {nanoid} from 'nanoid'
function App() { 
    const [inputFiles, setInputFiles] = useState([]);

    const addFiled = () =>{
      setInputFiles(
        [
          ...inputFiles, {
          id: nanoid(),
          key: '',
          value: ''
    }]
      )
    }

    const cancleFiled = (id) => {
      const filterFiles = inputFiles.filter((items)=> items.id !== id)
      setInputFiles(filterFiles)
     }

     const keyData =(value,id)=>{
     setInputFiles((inputFiles)=>{
      return inputFiles.map((filed)=>{
        if(filed.id === id){
          return {...filed, key:value}
        }else{
          return filed
        }
      })
     })
     }
     
     const valueData =(value,id)=>{
     setInputFiles((inputFiles)=>{
      return inputFiles.map((filed)=>{
        if(filed.id === id){
          return {...filed, value:value}
        }else{
          return filed
        }
      })
     })
     }

     const getRandomValues = () => {
      console.log(inputFiles);
      const obj ={};
      for(let items of inputFiles){
        obj[items.key] = items.value
      console.log(obj);
     }
    }

  return (
    <div className='bg-gray-300 min-h-screen flex items-center justify-center'>
        <div className='w-lg bg-white rounded-lg shadow-lg p-8 mx-auto'>
            <h1 className='font-semibold text-2xl text-center'>Dynamic Input</h1>
            <div className='mt-6 space-y-4'>
              {
                inputFiles.map((items,index)=>(
                <div key={index} className='flex items-center justify-center gap-4'>
                    <input onChange={(e)=>keyData(e.target.value.trim(),items.id)} placeholder='Key' className='p-3 border boder-gray-300 rounded-lg' />
                    <input onChange={(e)=>valueData(e.target.value.trim(),items.id)} placeholder='Value' className='p-3 border boder-gray-300 rounded-lg' />
                  <button onClick={() => cancleFiled(items.id)} className='bg-rose-500 text-white p-2 rounded-lg hover:bg-rose-600 active:scale-80 duration-300 cursor-pointer'><Trash2/></button>
                </div>
                ))
              }
                <div className='flex justify-between'>
                    <button onClick={addFiled} className='bg-blue-500 text-white px-8 py-3 rounded-lg shadow hover:bg-blue-600 active:scale-80 duration-300 cursor-pointer flex items-center justify-center gap-2'><Plus className='w-4 h-4'/>Add Filed</button>
                    <button onClick={getRandomValues()} className='bg-amber-500 text-white px-8 py-3 rounded-lg shadow hover:bg-amber-600 active:scale-80 duration-300 cursor-pointer'>Submit</button>
                </div>
                 {
                      JSON.stringify(inputFiles)
                    }
            </div>
        </div>
    </div>
  )
}

export default App