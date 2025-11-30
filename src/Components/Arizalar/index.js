import { type } from '@testing-library/user-event/dist/type';
import React from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux'
import { ADD_REMOVE_TRASH } from '../../redux/type';

export default function Arizalar() {

  const task = useSelector((state) => state.todoList.applications);

  console.log(task);

  const dispath = useDispatch();

  const removeTask = (index) => {
    dispath({ type: ADD_REMOVE_TRASH, payload: index });
  }

  return (
    <div className='p-3'>
      <h4>Arizalar</h4>
      <p>Yetib kelgan arizalarni kuzatishingiz mumkin</p>

      <table className='table'>
        <thead>
          <tr>
            <th>#</th>
            <th>To'liq ism</th>
            <th>Telfon raqam</th>
            <th>Taom nomi</th>
            <th>Izoh</th>
            <th>trash</th>
          </tr>
        </thead>

        <tbody>
          {
            task.map((item, index) => {
              return <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.product}</td>
                <td>{item.status}</td>
                <td className='d-flex gap-2'>
                  <button className='btn bg-warning text-white'><FaEdit /></button>
                  <button className='btn bg-danger text-white' onClick={() => removeTask(index)}><FaTrash /></button>
                </td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}
