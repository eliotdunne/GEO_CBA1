document.addEventListener("DOMContentLoaded", function () {

    const navbarHTML = `
    <ul class="merriweather1">
        <li style="float:right"><a href="DangerOfAIGAME.html" id="nav-game">Bibliography</a></li>
        <!--<li style="float:right"><a href="#about" id="nav-about">About</a></li>-->
        <li class="dropdown">
            <a href="Index.html" id="nav-home" class="dropbtn">2010 Haiti Earthquake</a>
            <div class="dropdown-content">
                <a href="#intro">Introduction</a>
                <a href="#causes">Causes</a>
                <a href="#WWW">Three W's</a> 
                <a href="#impacts">Impacts</a>
                <a href="#buildings">Buildings</a>
                <a href="#recovery">Recovery</a>
                <a href="#response">Response</a>
                <a href="#bibliography">Bibliography</a>
            </div>
        </li>
    </ul>
    `;

  
    const placeholder = document.getElementById("navbar-placeholder");
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;
    }

   
    let currentPage = window.location.pathname.split("/").pop() || "index.html";
    
   
    if (currentPage.toLowerCase() === "index.html") {
        currentPage = "index.html"; 
    }

    
    const navLinks = {
        "index.html": "nav-home",
        "DangerOfAIGAME.html": "nav-game",
        "contact.html": "nav-contact",
        "about.html": "nav-about"
    };

    const activeId = navLinks[currentPage];
    if (activeId) {
        const activeLink = document.getElementById(activeId);
        if (activeLink) {
            activeLink.classList.add("active");
        }
    }
});
