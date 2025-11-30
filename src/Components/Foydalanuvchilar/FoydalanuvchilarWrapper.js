import React, { useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { ADD_EDIT_TASK } from '../../redux/type';

export default function FoydalanuvchilarWrapper() {
    const state = useSelector((state) => state.todoEdit.applications);
    const dispatch = useDispatch();

    const [editingId, setEditingId] = useState(null);
    const [newRole, setNewRole] = useState("");

    const editTask = (id) => {
        if (newRole.trim() === "") return; // bo'sh yozishni oldini olamiz
        dispatch({type: ADD_EDIT_TASK, payload: {id, newText: newRole}});
        setEditingId(null);
        setNewRole("");
    };

    return (
        <div>
            <h3>Foydalanuvchilar</h3>
            <p>Rollarni biriktirishingiz mumkin</p>

            <table className='table'>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>To’liq ismi</th>
                        <th>Telefon raqami</th>
                        <th>Roli</th>
                        <th>Amallar</th>
                    </tr>
                </thead>

                <tbody>
                    {state.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.phone}</td>
                            <td>
                                {editingId === item.id ? (
                                    <input 
                                        type="text" 
                                        className="form-control"
                                        value={newRole} 
                                        onChange={(e) => setNewRole(e.target.value)} 
                                    />
                                ) : (
                                    item.roli
                                )}
                            </td>
                            <td className='d-flex gap-2'>
                                {editingId === item.id ? (
                                    <>
                                        <button 
                                            className='btn btn-success' 
                                            onClick={() => editTask(item.id)}
                                        >
                                            Saqlash
                                        </button>
                                        <button 
                                            className='btn btn-secondary' 
                                            onClick={() => setEditingId(null)}
                                        >
                                            Bekor qilish
                                        </button>
                                    </>
                                ) : (
                                    <button 
                                        className='btn bg-warning text-white' 
                                        onClick={() => {
                                            setEditingId(item.id);
                                            setNewRole(item.roli);
                                        }}
                                    >
                                        <FaEdit />
                                    </button>
                                )}
                                <button className='btn bg-danger text-white'>
                                    <FaTrash />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
