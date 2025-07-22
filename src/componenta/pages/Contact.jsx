import React, {  useEffect, useState } from 'react'
import { updateBook,getBook } from '../../api';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Contact() {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [pages, setPages] = useState("")
  const {id} =useParams();
  const navigate = useNavigate();

  useEffect(()=>{
    async function fetchBook(bookId) {
      const book = await getBook(bookId);
      setAuthor(book.author);
      setPages(book.pages)
      setTitle(book.title)      
    }
    fetchBook(id);
  },[id])

  async function handleSubmit(e) {
    e.preventDefault();
    await updateBook(id,{title,pages:Number(pages), author}) 
    toast.success("Sucessfully updated new book")
    navigate('/')
  }
  return (
    <div>
      <h1>Book registration Update form</h1>
      <form action=""onSubmit={handleSubmit}>
        <input type="text"placeholder='title'value={title} onChange={e=>setTitle(e.target.value)} /> <br /><br />
        <input type="number"placeholder='pages'value={pages} onChange={e=>setPages(e.target.value)} /><br /><br />
        <input type="text"placeholder='author'value={author} onChange={e=>setAuthor(e.target.value)} /><br /><br />
        <button type='submit'>Update Book</button>
      </form>
    </div>
  )
}
