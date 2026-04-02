/*
  Do NOT uncomment the example lines of code below (rows 8-10), they will cause errors.  
  But I am providing it as a template.
  */


/* 
document.querySelector("ELEMENT").addEventListener("EVENT",function(){
     //YOUR CODE
 })
 */



// Problem 1
window.addEventListener("load", function() {
    console.log("Aidan")
})


// Problem 2
document.querySelector("h1").addEventListener("click", function() {
    console.log("Removing h1")
    document.querySelector("h1").remove()
})



// Problem 3 - COME BACK TO THIS ONE - not working
//this didn't work, maybe its not like an array?
//let allFigures = document.querySelectorAll("figure");
//let figureFive = allFigures[4];

//I'm not sure if this is the intended way to do this but it works?
let figureFive = document.querySelector("figure:nth-of-type(5)")

figureFive.addEventListener("dblclick", function() {
  console.log("Hiding 5th figure")
  figureFive.style.visibility = "hidden"
})


// Problem 4
// Part 1
document.querySelector("#first").addEventListener("mouseenter", function(){
  console.log("Entering first caption")
  document.querySelector("#first").style.color = "blue"
  document.querySelector("#first").style.border = "5px solid red"

})

// Problem 4
// Part 2
document.querySelector("#first").addEventListener("mouseleave", function(){
  console.log("Leaving first caption")
  document.querySelector("#first").style.color = "black"
  document.querySelector("#first").style.border = "0px solid red"

})


// Problem 5
//part 1
document.querySelector("#first").addEventListener("focusin", function(){
  console.log("Focusing on first caption")
  document.querySelector("#first").style.color = "blue"
  document.querySelector("#first").style.border = "5px solid red"

})

//part 2
document.querySelector("#first").addEventListener("focusout", function(){
  console.log("Unfocusing first caption")
  document.querySelector("#first").style.color = "black"
  document.querySelector("#first").style.border = "0px solid red"

})

// Problem 6

//issue - the second caption seems to be untabbable for me. Add a tabIndex?
// i dont think thats the issue. theres a console error so something is wrong

//same idea as p3

//theres an issue here - cant figure it out
/*
let captionTwo = document.querySelector("figcaption:nth-of-type(2)")
captionTwo.setAttribute("tabindex", "0");
*/

//new tatic - it worked!
let allCaptions = document.querySelectorAll("figcaption")
let captionTwo = allCaptions[1];

//i do need a tab index
captionTwo.setAttribute("tabindex", "0");

//entering
captionTwo.addEventListener("focusin", function() {
  console.log("Second caption to cursive")
  //my cursive looks different?
  captionTwo.style.fontFamily = "Cursive"
})

//leavig
captionTwo.addEventListener("focusout", function() {
  console.log("Second caption back to Times")
  captionTwo.style.fontFamily = "Times"
})



// Problem 7
document.querySelector("#style").addEventListener("click", function() {
  //part a
  console.log("Changing to 1/3 style")

  //this isn't working - now it is. Styling classes don't need the "."
  document.querySelector(".container").classList.toggle("one-third") 


  //part b - forgot about the url thing, have it in now and it works
  console.log("Adding purple haze")
  document.querySelector(".container").style.backgroundImage = "url(../images/Purple-Haze.jpg)"
})


// Problem 8
let allImages = document.querySelectorAll("img");

for(let i = 0; i < allImages.length; ++i) {
  allImages[i].addEventListener("click", function() {
    console.log("Log src file to console")
    let imgSrc = allImages[i].src

    console.log("The images src is " + imgSrc)
  })
}

/*
//this only works for the first image - adapted to be the code above
document.querySelector("img").addEventListener("click", function() {
  console.log("Log src file to console")
  let imgSrc = document.querySelector("img").src

  console.log("The images src is " + imgSrc)

})
*/

// Problem 9
//no p9 on this worksheet but im guessing its the image button
//going to try it for fun

//same idea as #6
let lastImage = allImages[8]

document.querySelector("#style2").addEventListener("click", function(){
  console.log("Styling the last image")

  lastImage.classList.toggle("pizazz")
})