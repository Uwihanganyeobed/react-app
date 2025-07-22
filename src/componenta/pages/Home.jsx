import React, { useEffect } from 'react'
import { useState } from 'react'
import {deleteBook, getBooks} from '../../api'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Home() {
    const [books,setBooks]= useState([]);

    const navigate = useNavigate()
    useEffect(()=>{
        getBooks()
        .then(setBooks);
        
    },[])

    async function removeBook(id) {
       try {
        await deleteBook(id);
        toast.success('Successfuly Deleted Book')
        await new Promise((r) => setTimeout(r, 3000));
        navigate('/')
        window.location.reload();
       } catch (error) {
        toast.error(error)
       }
    }
      return (
    <div>
        <Link to={'/about'}>Got to Create a Book</Link>
        <h1>My List of Books</h1>
        <table border={1}>
            <thead>
                <tr>
                    <th>Book Id</th>
                    <th>Book Title</th>
                    <th>Book Author</th>
                    <th>No Pages</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book)=>(
               <tr key={book._id}>
                <td>{book._id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.pages}</td>
                <td>
                    <Link to={`/contact/${book._id}`}>Edit</Link>
                    <button onClick={()=>removeBook(book._id)}>Delete</button></td>
               </tr> 
            ))}
            </tbody>
        </table>
    </div>
  )
}
