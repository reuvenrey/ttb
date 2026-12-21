// Array: sliderArray = [{sliderName:"", sliderLinks: ["",""], sliderCaption: ["",""]}];

const curSlide = [];
var sliderInterval = null;

function resetInterval(){
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide,6000);
}

function initiateSlider(){
    for(i=0;i<sliderArray.length;i++){
        let temp = sliderArray[i];
        const destSlider = document.getElementById(temp.sliderName);

        var sliderCaption;

        //Setup Slider Caption
        if(Object.hasOwn(temp, 'sliderCaption')){
            sliderCaption = temp.sliderCaption;
        }else{
            sliderCaption = [];
            for(d=0;d<temp.sliderLinks.length;d++){
                sliderCaption[d] = "";
            }
        }

        // Setup sider slides
        let tempLinks = temp.sliderLinks;
            for(k=0;k<tempLinks.length;k++){
                destSlider.innerHTML += "<div class='slide hidden' id=\"slider-"+i+"-slide-"+k+"\">\
                <img src=\"" + tempLinks[k] + "\">\
                "+sliderCaption[k]+"\
                </div>";
            }

        document.getElementById('slider-'+i+'-slide-0').classList.remove('hidden');
        curSlide[i] = 0;

        destSlider.innerHTML += "<div class='btnContainer'><button onclick='prevSlide(); resetInterval();'>⬅️</button><button onclick='nextSlide(); resetInterval();'>➡️</button></div>";
    }
}

function nextSlide(){
    for(i=0;i<sliderArray.length;i++){

        let temp = sliderArray[i];
        // Hide current slide
        document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.add('hidden');

        curSlide[i] += 1;

        if(curSlide[i] == temp.sliderLinks.length){ // on last slide
            // Show first slide
            curSlide[i] = 0;
            document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.remove('hidden');

        }else{ // not on last slide
            document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.remove('hidden');
        }

        //console.log('Slide: ' + 'slider-'+i+'-slide-'+curSlide[i]);
    }
}

function prevSlide(){
    for(i=0;i<sliderArray.length;i++){

        let temp = sliderArray[i];
        // Hide current slide
        document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.add('hidden');

        curSlide[i] -= 1;

        if(curSlide[i] < 0){ // on first slide - go to last slide
            // Show first slide
            curSlide[i] = parseInt(temp.sliderLinks.length - 1, 10); //console.log('curSlide = ' +  curSlide[i]);
            document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.remove('hidden');

        }else{ // not on last slide
            document.getElementById('slider-'+i+'-slide-'+curSlide[i]).classList.remove('hidden');
        }

        //console.log('Slide: ' + 'slider-'+i+'-slide-'+curSlide[i]);
    }
}

initiateSlider();

//Initiate countdown
sliderInterval = setInterval(nextSlide,8000);