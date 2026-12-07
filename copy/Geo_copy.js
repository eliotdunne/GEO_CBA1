document.addEventListener("DOMContentLoaded", function () {
    const navbarHTML = `
    <ul class="navbar merriweather1">
        <li><a href="#intro" class="nav-title active">2010 Haiti Earthquake</a></li>
        <li><a href="#intro">Introduction</a></li>
        <li><a href="#causes">Causes</a></li>
        <li><a href="#impacts">Impacts</a></li>
        <li><a href="#buildings">Buildings</a></li>
        <li><a href="#recovery">Recovery</a></li>
        <li><a href="#response">Response</a></li>
        <li><a href="#bibliography">Bibliography</a></li>
    </ul>
    `;

    const placeholder = document.getElementById("navbar-placeholder");
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;
    }

    const navLinks = document.querySelectorAll(".navbar a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });
            link.classList.add("active");
        });
    });
});
