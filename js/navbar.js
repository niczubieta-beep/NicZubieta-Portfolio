const themeToggleImg = document.getElementById("theme-toggle-img");
const themeToggle = document.getElementById("theme-toggle");
const sectionHeaders = document.getElementsByTagName("h2");
const projectLinks = document.getElementsByClassName("project-link");
const computerLink = document.getElementsByClassName("computer-link")[0];
const mobileMenuDialog = document.getElementById("mobile-menu-dialog");
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");

mobileMenuToggle.addEventListener("click", () => {
	mobileMenuDialog.showModal();
});

mobileMenuDialog.addEventListener("click", (e) => {
	if (e.target.closest("a")) {
		mobileMenuDialog.close();
	}
});
themeToggle.addEventListener("click", () => {
	const isDarkMode = document.documentElement.classList.toggle("dark-mode");
	themeToggleImg.src = isDarkMode
		? "images/moon.svg"
		: "images/sun.svg";


    if (sectionHeaders.length > 0) {
        for (const sectionHeader of sectionHeaders) {
            sectionHeader.classList.toggle("section-dark-mode");
        }
    }

    if (projectLinks.length > 0) {
        for (const projectLink of projectLinks) {
            projectLink.classList.toggle("project-link-dark-mode");
            projectLink.parentElement.classList.toggle("project-link-dark-mode:hover");
        }
    }

    if (computerLink) {
        computerLink.style.color = document.documentElement.classList.contains("dark-mode")
            ? "white"
            : "black";
    }
});
    
document.getElementById("mobile-menu-dialog").addEventListener("click", () => {
    mobileMenuToggle.addEventListener("click", () => {
        mobileMenuDialog.showModal();
    });

    document.getElementById("mobile-menu-close").addEventListener("click", () => {
        mobileMenuDialog.close();
    });

});
