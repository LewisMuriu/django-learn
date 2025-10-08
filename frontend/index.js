const container = document.getElementById('noteList');
const token = localStorage.getItem('token')

async function fetchNotes(){
    const request = await fetch('http://127.0.0.1:8000/api/notes/',{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            Authorization:`token ${token}`
        }
    });

    const res = await request.json();
    console.log(res)
    res.forEach(note => {
        let notediv = document.createElement('div');

        notediv.innerHTML = `
        <div id >
        <h1 id = "note-topic-${note.id}">${note.topic} </h1>
        <p id = "note-text-${note.id}">${note.text} </p>
        <small>${new Date(note.created).toISOString().split('T')[0]}</small>
        <button onclick = "deleteNote(${note.id})">Delete</button>
        <button onclick = "update(${note.id})">Update</button>
        </div>
        <hr>
        `
        container.appendChild(notediv);
    })

    
}

const noteForm = document.getElementById('noteForm');
    noteForm.addEventListener('submit', async (e) =>{
        e.preventDefault();
        const message = document.getElementById('message');
        const topic = document.getElementById('topic').value.trim();
        const entry = document.getElementById('entry').value.trim();
        const success = document.createElement('h1');
        console.log(entry);
        console.log(topic)
        try {
            const request = await fetch('http://127.0.0.1:8000/api/notes/', {
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                Authorization:`token ${token}`
            },
            body:JSON.stringify({
                "topic":topic,
                "text":entry
            })
        })
        const res = await request.json();
        console.log(res.message)
        if(request.ok){
            console.log(`${topic}, ${entry}`)
            message.innerHTML = `
            <h1>${res.message}</h1>
            `;
            alert('note created successfully');
            noteForm.reset();
            window.location.reload();
        }
        } catch (error) {
            console.error(error)
        }
    }) 


async function deleteNote(id){
    const request = await fetch(`http://127.0.0.1:8000/api/note/${id}/`, {
        method:'DELETE',
        headers:{
            'Content-Type':"application/json",
        }
    })
    if(request.ok){
        alert('Note Deleted successfully');
    }
}


const editNote = document.getElementById('noteEdit').addEventListener('submit', async (e) =>{
    e.preventDefault()
    const id = document.getElementById('note-id').value.trim();
    const topicEdit = document.getElementById('topicEdit').value.trim();
    const entryEdit = document.getElementById('entryEdit').value.trim();
    const  request = await fetch(`http://127.0.0.1:8000/api/note/${id}/`, {
        method:'PATCH',
        headers:{
            'Content-type':"application/json",
        },
        body:JSON.stringify({
            "topic":topicEdit,
            "entry":entryEdit
        })
    })

    const res = await request.json();
    console.log(res)
    if(request.ok){
        alert('Updated successfully');
    }
})
fetchNotes()
//UPDATE NOTES

function update(id){
    const noteForm = document.getElementById('noteForm').style.display = "none";
    const editForm  = document.getElementById('editForm').style.display="block";


    //GET ELEMENTS TO BE CHANGED
    const topicChange = document.getElementById(`note-topic-${id}`).innerText;
    const entryChange = document.getElementById(`note-text-${id}`).innerText;


    console.log(topicChange)
    console.log(entryChange)

    const idField = document.getElementById('note-id');
    const topicEdit = document.getElementById('topicEdit')
    const entryEdit = document.getElementById('entryEdit')

    //PREFILL THE INPUTS
    idField.value = id
    topicEdit.value = topicChange
    entryEdit.value = entryChange
};
