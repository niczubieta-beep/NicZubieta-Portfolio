const pictureOfNic = document.getElementsByClassName("picture_of_nic")[0];
const navBarCollection = Array.from(document.getElementsByTagName("nav"));
const footer = document.querySelector("footer");
const aboutSection = document.querySelector("#about");
const projectsSection = document.querySelector("#projects");
const hobbiesSection = document.querySelector("#hobbies");

navBarCollection.push(pictureOfNic);

const scrollReveal = ScrollReveal();

scrollReveal.reveal(navBarCollection, {
	distance: "80%",
	duration: 1000,
	origin: "top",
});

scrollReveal.reveal(footer, {
	distance: "80%",
	duration: 1000,
	origin: "bottom",
});

scrollReveal.reveal(aboutSection, {
	distance: "80%",
	duration: 1000,
	origin: "left",
});

scrollReveal.reveal(projectsSection, {
	distance: "80%",
	duration: 1000,
	origin: "bottom",
});

scrollReveal.reveal(hobbiesSection, {
	distance: "80%",
	duration: 1000,
	origin: "right",
});