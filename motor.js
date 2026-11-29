const input=document.querySelector('#input')
const add=document.querySelector('#add')
const List=document.querySelector('#List')

add.onclick=(e)=>{
    e.preventDefault();
    console.log(input.value);
    if(!input.value) return;
    // liTag
    const liTag=document.createElement('li')
    List.appendChild(liTag);
    liTag.className='todo-item'

    // span
    const spanTag=document.createElement('span')
    liTag.appendChild(spanTag);
    spanTag.innerHTML=input.value

    // delete
    const delTag=document.createElement('button')
    liTag.appendChild(delTag);
    delTag.innerHTML= '<i class="bi bi-trash3"></i>'
    delTag.className='delete-btn'

    input.value=''
    delTag.onclick=()=>{
        liTag.remove()
    }
}
