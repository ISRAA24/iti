var xhr = new XMLHttpRequest("./rockbands.json");
xhr.open("GET", "./rockbands.json");

var bandlist = document.getElementById("bands");
var artistlist = document.getElementById("artists");

let bands = {};
xhr.onload = () => {
  bands = JSON.parse(xhr.responseText);
  for (const bandName in bands) {
    bandlist.add(new Option(bandName, bandName));
  }
};
xhr.send();

bandlist.addEventListener("change", function () {
  artistlist.length = 0;
  const artists = bands[bandlist.value];
  artistlist.add(new Option("Please select", ""));
  for (const artist of artists) {
    artistlist.add(new Option(artist.name, artist.value));
  }
});


artistlist.addEventListener("change", () => {
  if (artistlist.value) {
    window.location.href = artistlist.value;
  }
});
