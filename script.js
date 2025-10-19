const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputValue = input.value.trim();

    if (inputValue === "") {
        errorMessage.textContent = "Field tidak boleh kosong! 💢";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    }

    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    const li = document.createElement("li");
    li.textContent = inputValue;

    
    const editBtn = document.createElement("button");
    editBtn.innerHTML = "🩷✏️";
    editBtn.classList.add("edit-btn");

    const hapusBtn = document.createElement("button");
    hapusBtn.innerHTML = "💔🗑️";
    hapusBtn.classList.add("hapus-btn");

    
    li.addEventListener("click", function() {
        li.classList.toggle("selesai");
    });

    
    hapusBtn.addEventListener("click", function(e) {
        e.stopPropagation(); 
        li.remove();
    });

    
    editBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        const newText = prompt("Tulis ulang kegiatanmu 💕:", li.textContent);
        if (newText && newText.trim() !== "") {
            li.firstChild.textContent = newText.trim();
        }
    });

    
    li.appendChild(editBtn);
    li.appendChild(hapusBtn);

    
    list.appendChild(li);

    
    input.value = "";
});
