import React from 'react'
import { useForm } from 'react-hook-form'

const AddProduct = () => {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = (data) => {
    console.log("Product added:", data)
    alert("Product Added")
    reset()
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-6 rounded-lg shadow-md w-96 space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-xl font-semibold text-center">Add Product</h2>

        <input
          placeholder="Enter Product Name"
          className="w-full border p-2 rounded"
          {...register("name", { required: true })}
        />

        <input
          placeholder="Enter Product Price"
          className="w-full border p-2 rounded"
          type="number"
          {...register("price", { required: true })}
        />

        <input
          placeholder="Enter Product Image URL"
          className="w-full border p-2 rounded"
          {...register("image", { required: true })}
        />

        <input
          placeholder="Enter Product Category"
          className="w-full border p-2 rounded"
          {...register("category", { required: true })}
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
        >
          Add Product
        </button>
      </form>
    </div>
  )
}

export default AddProduct
