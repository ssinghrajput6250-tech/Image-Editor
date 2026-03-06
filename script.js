let filters = {
    brightness: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    contrast: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },

    saturation: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    hueRotation: {
        min: 0,
        max: 360,
        value: 0,
        unit: "deg",
    },
    blur: {
        min: 0,
        max: 20,
        value: 0,
        unit: "px",
    },
    greyscale: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    sepia: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    opacity: {
        min: 0,
        max: 100,
        value: 100,
        unit: "%",
    },
    invert: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    }
}

const filtersContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
let file = null;
let image = null;
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");
const presetContainer = document.querySelector(".presets");
 


function createFilterElement(name, unit = "%", value = 100, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");
    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;
    div.appendChild(p);
    div.appendChild(input);
    input.addEventListener("input", (e) => {
        filters[name].value = e.target.value;
        applyFilters();
        console.log(name)

    });
    return div;


}

function createFilters() {
Object.keys(filters).forEach(key => {
    const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
    filtersContainer.appendChild(filterElement);
})
}
createFilters();


imageInput.addEventListener("change", (e) => {
    file = e.target.files[0];
    const imagePlaceholder = document.querySelector(".placeholder");
     imageCanvas.style.display = "block";

    imagePlaceholder.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file);


    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);

    }
})
 

function applyFilters() {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit}) 
    grayscale(${filters.greyscale.value}${filters.greyscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
 
 `.trim();

    canvasCtx.drawImage(image, 0, 0);
}

resetButton.addEventListener("click", () => {
    filters = {
    brightness: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    contrast: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },

    saturation: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    hueRotation: {
        min: 0,
        max: 360,
        value: 0,
        unit: "deg",
    },
    blur: {
        min: 0,
        max: 20,
        value: 0,
        unit: "px",
    },
    greyscale: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    sepia: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    opacity: {
        min: 0,
        max: 100,
        value: 100,
        unit: "%",
    },
    invert: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    }
}
    applyFilters();
    filtersContainer.innerHTML="";
    createFilters();
})

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
})


const presets = {

    normal:{
        brightness:100,
        contrast:100,
        saturation:100,
        hueRotation:0,
        blur:0,
        greyscale:0,
        sepia:0,
        opacity:100,
        invert:0
    },

    drama:{
        brightness:90,
        contrast:170,
        saturation:120,
        hueRotation:0,
        blur:0,
        greyscale:0,
        sepia:0,
        opacity:100,
        invert:0
    },

    vintage:{
        brightness:110,
        contrast:90,
        saturation:80,
        hueRotation:0,
        blur:0,
        greyscale:0,
        sepia:60,
        opacity:100,
        invert:0
    },

    oldschool:{
        brightness:100,
        contrast:110,
        saturation:60,
        hueRotation:0,
        blur:0,
        greyscale:40,
        sepia:40,
        opacity:100,
        invert:0
    },

    cyberpunk:{
        brightness:110,
        contrast:140,
        saturation:180,
        hueRotation:260,
        blur:0,
        greyscale:0,
        sepia:0,
        opacity:100,
        invert:0
    },

    coolblue:{
        brightness:105,
        contrast:120,
        saturation:110,
        hueRotation:180,
        blur:0,
        greyscale:0,
        sepia:0,
        opacity:100,
        invert:0
    },
    goldenhour:{
    brightness:115,
    contrast:110,
    saturation:130,
    hueRotation:20,
    blur:0,
    greyscale:0,
    sepia:25,
    opacity:100,
    invert:0
},

blackwhitepro:{
    brightness:100,
    contrast:160,
    saturation:0,
    hueRotation:0,
    blur:0,
    greyscale:100,
    sepia:0,
    opacity:100,
    invert:0
},
filmfade:{
    brightness:105,
    contrast:85,
    saturation:90,
    hueRotation:0,
    blur:0,
    greyscale:10,
    sepia:20,
    opacity:100,
    invert:0
},
pastelsoft:{
    brightness:120,
    contrast:80,
    saturation:90,
    hueRotation:10,
    blur:0,
    greyscale:0,
    sepia:10,
    opacity:100,
    invert:0
},
neonglow:{
    brightness:110,
    contrast:150,
    saturation:180,
    hueRotation:300,
    blur:0,
    greyscale:0,
    sepia:0,
    opacity:100,
    invert:0
}

}
Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetContainer.appendChild(presetButton);

    presetButton.addEventListener("click", () => {
        const preset = presets[presetName];
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName];
        })
        applyFilters()
        filtersContainer.innerHTML=     "";
        createFilters();

    })

})
