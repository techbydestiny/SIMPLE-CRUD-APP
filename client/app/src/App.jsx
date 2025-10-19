import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [releaseYear, setReleaseYear] = useState(0)

  const [newTitle, setNewTitle] = useState('')
  useEffect((() => {
    fetchBooks()
  }), [])

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/");
      const data = await response.json()
      setBooks(data)
      console.log(data)
    }catch(err){
      console.log(err)
    }
  }

  const addBook = async () => {
    const bookData = {
        title,
        release_year: releaseYear,
    }
   try {
      const response = await fetch("http://127.0.0.1:8000/api/books/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      });

      if (!response.ok) {
        // If DRF returns a 400 or 500 error
        const errorData = await response.json();
        console.error("Server error:", errorData);
        return;
      }

      const data = await response.json();
      setBooks((prev) => [...prev,data])
      console.log("Book created successfully:", data);
    } catch (err) {
      console.error("Network error:", err);
    }
  }

  const updateTitle = async (pk,releaseYear) => {
      const bookData = {
        title:newTitle,
        release_year: releaseYear
    }
   try {
      const response = await fetch(`http://127.0.0.1:8000/api/books/${pk}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      });

      if (!response.ok) {
        // If DRF returns a 400 or 500 error
        const errorData = await response.json();
        console.error("Server error:", errorData);
        return;
      }

      const data = await response.json();
      setBooks((prev) => [...prev,data])
      console.log("Book created successfully:", data);
    } catch (err) {
      console.error("Network error:", err);
    }
  }

 const deleteBook = async (pk) => {
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/books/${pk}`, { method: "DELETE" });

    setBooks((prev) => prev.filter((book) => book.id !== pk))

    console.log(`Book with ID ${pk} deleted successfully.`);
  } catch (err) {
    console.error("Network error:", err);
  }
};

  return (
  <>
    <h1>Book Website</h1>

    <div>
        <input type='text' placeholder='Book Title...' onChange={(e) => setTitle(e.target.value)}/>
        <input type='number' placeholder='Release Year..' onChange={(e) => setReleaseYear(e.target.value)}/>
        <button onClick={addBook}>Add Book</button>
    </div>
    {books.map((book)=>(
      <div key={book.title}>
        <p>Title : {book.title}</p>
        <p>Release Year : {book.release_year}</p>
        <input type='text' placeholder='New Title....' onChange={(e) => setNewTitle(e.target.value)}/>
        <button onClick={()=> updateTitle(book.id, book.release_year)}>Update Title</button>
        <button onClick={()=> deleteBook(book.id)}>Delete</button>
      </div>
    ))}
  </>
  )
}

export default App
