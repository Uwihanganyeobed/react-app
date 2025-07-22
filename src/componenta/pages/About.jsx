import React, { useState } from 'react'
import { addBook } from '../../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function About() {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [pages, setPages] = useState("")

    const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    await addBook({title,pages:Number(pages), author}) 
    setAuthor("")
    setPages("")
    setTitle("")
    toast.success("Suucessfully created new book")
    navigate('/')
  }
  return (
    <div>
      <h1>Book registration form</h1>
      <form action=""onSubmit={handleSubmit}>
        Add Title <br />
        <input type="text"placeholder='title'value={title} onChange={e=>setTitle(e.target.value)} /> <br /><br />
        <input type="number"placeholder='pages'value={pages} onChange={e=>setPages(e.target.value)} /><br /><br />
        <input type="text"placeholder='author'value={author} onChange={e=>setAuthor(e.target.value)} /><br /><br />
        <button type='submit'>Add Book</button>
      </form>
    </div>
  )
}
