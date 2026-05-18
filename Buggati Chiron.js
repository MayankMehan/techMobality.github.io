function changeCar(color) {
      const imageMap = {
        arancia: 'Arancia Mira Bugatti Chiron.png',
        titanium: 'Titanium Grey Bugatti Chiron.png',
        argent: 'Argent (Silver) Bugatti Chiron.png',
        royalblue: 'Royal Blue Carbon Bugatti Chiron.png',
        atlantic: 'Atlantic Blue Bugatti Chiron.png'
      };
      
      const img = document.getElementById("carImage");
      img.src = imageMap[color];
    }

  function scrollToFeatures() {
  window.location.href = "feature of Buggati Chiron.html";
}

  function scrollToProceed() {
  window.location.href = "loading.html";
}


