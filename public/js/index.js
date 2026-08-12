const root = document.documentElement;

function setTheme() {
    let theme = localStorage.getItem("theme")

    if(theme) {
        if(theme === "auto") {
            if(window.matchMedia('(prefers-color-scheme: dark)').matches) {
                if(root.classList.contains("dark")) {
                    if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "dark");
                    return;
                }
                if(root.classList.contains("light")) root.classList.toggle("light");
                root.classList.toggle("dark")
                root.setAttribute("data-bs-theme", "dark");
            } else {
                if(root.classList.contains("light")) {
                    if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "light");
                    return;
                }
                if(root.classList.contains("dark")) root.classList.toggle("dark");
                root.classList.toggle("light")
                root.setAttribute("data-bs-theme", "light");
            }
        };
        if(theme === "light") {
            if(root.classList.contains("light")) {
                if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "light");
                return;
            };
            if(root.classList.contains("dark")) root.classList.toggle("dark");
            root.classList.toggle("light")
            root.setAttribute("data-bs-theme", "light");
        };
        if(theme === "dark") {
            if(root.classList.contains("dark")) {
                if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "dark");
                return;
            };
            if(root.classList.contains("light")) root.classList.toggle("light");
            root.classList.toggle("dark")
            root.setAttribute("data-bs-theme", "dark");
        }
    } else {
        localStorage.setItem("theme", "auto")
        if(window.matchMedia('(prefers-color-scheme: dark)').matches) {
            if(root.classList.contains("dark")) {
                if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "dark");
                return;
            };
            if(root.classList.contains("light")) root.classList.toggle("light");
            root.classList.toggle("dark")
            root.setAttribute("data-bs-theme", "dark");
        } else {
            if(root.classList.contains("light")) {
                if(root.getAttribute("data-bs-theme") === "light") root.setAttribute("data-bs-theme", "light");
                return;
            };
            if(root.classList.contains("dark")) root.classList.toggle("dark");
            root.classList.toggle("light")
            root.setAttribute("data-bs-theme", "light");
        }
    }
};

if(window.matchMedia) {
    setTheme();

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        setTheme();
    });

} else {
    setTheme();
}