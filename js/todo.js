const addTask = document.querySelector('#but1');

let Tasks = [];


addTask.addEventListener('click',()=>{
     let values = {};
     let valueInput = document.querySelector('#task');

if(valueInput.value != ''){
    values = {
    id : Date.now(),
    task : valueInput.value ,
   }

   Tasks.push(values);
   render();
   valueInput.value = '';
    }
    
});


function render(){

    const ul = document.querySelector('#ul');
    const shomarande = document.querySelector('#number');
    let template = Tasks.map(item=>{
        return `<li id="${item.id}">
            <div class="text">${item.task}</div><div class="text1" onclick="removeTask(${item.id})"><i class="fa-solid fa-trash"></i></div>
        </li>`
    });
    shomarande.innerHTML = `شما ${Tasks.length} دارید `;
    ul.innerHTML = template.join('');
    saveLocalStorage();
}
function removeTask(id){

    let con = confirm("Are You Ok?");

    let Index = Tasks.findIndex(item =>{
    return item.id === id;
    });

    if(con){
            Tasks.splice(Index,1);
    }

    render();
    saveLocalStorage();

}

function removeAll(){
    
    let con = confirm('Are You Ok?');

    if(con){
    Tasks = [];
    render();
    saveLocalStorage();
    }
}

function saveLocalStorage(){
    localStorage.setItem('Task',JSON.stringify(Tasks));
}

window.addEventListener('load', ()=>{
    const localValue = JSON.parse(localStorage.getItem('Task'));

    if(localValue){
        Tasks = localValue;
    }

    render();
})


