var add = document.getElementById('addtask');
var task = document.getElementById('entertask');
var tasklist = document.getElementById('tasklist');
var message = document.getElementById('message');



function addTask() {
    var editbtn = document.createElement("button");
    var deletebtn = document.createElement("button");
    var span = document.createElement("span");
    var li = document.createElement("li");
    var tasktext = task.value.trim();
    span.textContent = tasktext;
    editbtn.textContent ="Edit";
    editbtn.className = "edit";
    deletebtn.textContent = "Delete";
    deletebtn.className = "delete";



    function toggleEdit() {
        if (editbtn.textContent === 'Edit') {
            var input = document.createElement('input');
            input.type = 'text';
            input.value = span.textContent;
            li.replaceChild(input, span);
            editbtn.textContent = 'Save';
            input.focus();
        } else {
            var field = li.querySelector('input');
            var newText = field.value.trim();
            if (newText === '') {
                field.focus();
                return;
            }
            span.textContent = newText;
            li.replaceChild(span, field);
            editbtn.textContent = 'Edit';
            
        }
    }
    editbtn.addEventListener('click', toggleEdit);
    deletebtn.addEventListener('click',function () {
        li.remove();
        
    })
    li.append(span, editbtn,deletebtn);
    tasklist.appendChild(li);
     task.value = '';
    
 }
add.addEventListener('click', addTask);
task.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addTask();
});


