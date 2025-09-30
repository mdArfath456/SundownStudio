// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true
// });


// var elems = document.querySelectorAll(".elem")

// for (i = 0; i <= elems.length - 1; i++) {
//     function visible() {
//         document.getElementById("fixed-image").style.display = "block"
//         document.getElementById("fixed-image").style.backgroundImage = `url(./Images/img${i}.webp)`
//     }
// }
// for (i = 0; i <= elems.length - 1; i++) {
//     function invisible() {
//         document.getElementById("fixed-image").style.display = "none"

//     }

// }

function display() {
    document.getElementById("fixed-image").style.display = "block"
}


var elems = document.querySelectorAll(".elem");

elems.forEach((elem, i) => {

    elem.addEventListener("mouseover", function () {
        document.getElementById("fixed-image").style.display = "block";
        document.getElementById("fixed-image").style.backgroundImage = `url(./Images/img${i}.webp)`
    })

    elem.addEventListener("mouseout", function () {
        document.getElementById("fixed-image").style.display = "none";
    })
})

var text = document.getElementById("text")
var h1 = document.getElementById("h1")
var h2 = document.getElementById("h2")
var h3 = document.getElementById("h3")
var img = document.getElementById("leftimg")
function display1() {
    text.innerHTML = "Our team works with our clients to refine an idea and concept into an executable design.We create a final design that encompasses the brand narrative to bring stories to life and provideend-to-end design solutions from concept, design, and architectural drawings to 3D renderings."
    img.style.backgroundImage = "url(./Images/img7.webp)"
    h1.style.transform = "translate(-30px)"
    h1.style.color = "white"
    h1.style.transition = "transform 0.2s"
    h2.style.transform = "translate(0px)"
    h2.style.color = "grey"
    h2.style.transition = "transform 0.2s"
    h3.style.transform = "translate(0px)"
    h3.style.color = "grey"
    h3.style.transition = "transform 0.2s"

}
function display2() {
    img.style.backgroundImage = "url(./Images/img8.webp)"
    text.innerHTML = "Once we have a design, our production team takes the lead in bringing it to life. We manage all stages of the project, from build specifications and technical drawings to site surveys, vendor management, and 2D & 3D production. We have an extensive network of partners to meet each unique design and project need."
    text.style.width = "434px"
    h2.style.transform = "translate(-30px)"
    h2.style.color = "white"
    h2.style.transition = "transform 0.2s"
    h1.style.transform = "translate(0px)"
    h1.style.color = "grey"
    h1.style.transition = "transform 0.2s"
    h3.style.transform = "translate(0px)"
    h3.style.color = "grey"
    h3.style.transition = "transform 0.2s"


}
function display3() {
    img.style.backgroundImage = "url(./Images/img9.webp)"
    text.innerHTML = "We’re with you every step of the way, from the project initiation to launch day. Our production and design teams are onsite to direct and guide the process down to the last point of completion, ensuring success across the built space and experience."
    text.style.width = "409px"
    h3.style.transform = "translate(-30px)"
    h3.style.color = "white"
    h3.style.transition = "transform 0.2s"
    h2.style.transform = "translate(0px)"
    h2.style.color = "grey"
    h2.style.transition = "transform 0.2s"
    h1.style.transform = "translate(0px)"
    h1.style.color = "grey"
    h1.style.transition = "transform 0.2s"
}




// function visible() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img1.webp)"
// }
// function invisi() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible1() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img2.webp)"
// }
// function invisi1() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible2() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img3.webp)"
// }
// function invisi2() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible3() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img4.webp)"
// }
// function invisi3() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible4() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img5.webp)"
// }
// function invisi4() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible5() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img6.webp)"
// }
// function invisi5() {
//     document.getElementById("fixed-image").style.display = "none"
// }
// function visible6() {
//     document.getElementById("fixed-image").style.display = "block"
//     document.getElementById("fixed-image").style.backgroundImage = "url(./Images/img7.webp)"
// }
// function invisi6() {
//     document.getElementById("fixed-image").style.display = "none"
// }


