const APIURL='https://km-back-end.onrender.com'

export async function getBooks() {
    const response = await fetch(`${APIURL}/books`)
    console.log(response)
    return response.json();
}
export async function getBook(id) {
    const response = await fetch(`${APIURL}/books/${id}`)
    console.log(response)
    return response.json();
}

export async function addBook(book) {
    const response = await fetch(`${APIURL}/books`,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(book)
        }
    );
    return response.json()
    
}

export async function updateBook(id,book) {
    const response = await fetch(`${APIURL}/books/${id}`,
        {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(book)
        }
    );
    return response.json();
}

export async function deleteBook(id) {
    const response = await fetch(`${APIURL}/books/${id}`,{
        method: "DELETE"
    })
    console.log(response)
    return response.json();    
}