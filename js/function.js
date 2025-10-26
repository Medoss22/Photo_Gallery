function upDate(pic) {
	console.log("upDate triggered");
	const image = pic.src;
	const altText = pic.alt;
	const display = document.getElementById("image");

	display.style.backgroundImage = `url('${image}')`;
	display.innerHTML = altText;
}

function unDo() {
	console.log("unDo triggered");
	const display = document.getElementById("image");

	display.style.backgroundImage = "none";
	display.innerHTML = "Hover over or focus on an image to display it here.";
}

// Called when the page loads
function initGallery() {
	console.log("Gallery initialized");

	const images = document.querySelectorAll(".preview");

	// Add tabindex and event listeners dynamically
	for (let i = 0; i < images.length; i++) {
		images[i].setAttribute("tabindex", "0");
		images[i].addEventListener("focus", function() {
			upDate(this);
		});
		images[i].addEventListener("blur", function() {
			unDo();
		});
	}
}
