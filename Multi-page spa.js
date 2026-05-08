function navigate(page) {
    const content = document.getElementById("content");
  
    switch (page) {
      case "home":
        content.innerHTML = "<h2>Welcome to Home Page</h2>";
        break;
  
      case "about":
        content.innerHTML = "<h2>This is About Page</h2>";
        break;
  
      case "contact":
        content.innerHTML = "<h2>Contact us at example@mail.com</h2>";
        break;
  
      default:
        content.innerHTML = "<h2>Page Not Found</h2>";
    }
  }
  
  // Load default page
  window.onload = function () {
    navigate("home");
  };