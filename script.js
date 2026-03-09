const toggle = document.getElementById("themeToggle")


let savedTheme = localStorage.getItem("theme")

if(savedTheme === "dark"){
    document.body.classList.add("dark")
    toggle.checked = true
}

// toggle theme
toggle.addEventListener("change", () => {

    if(toggle.checked){
        
        document.body.classList.add("dark")
        console.log(document.body.classList);

        localStorage.setItem("theme","dark")
    }
    else{
        document.body.classList.remove("dark")
        console.log(document.body.classList);

        localStorage.setItem("theme","light")
    }

})