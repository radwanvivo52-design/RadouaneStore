let listUl = document.getElementById("list");
let categories = document.getElementById("categories");
function getCategories(list) {
    let myRequestForCategories = new XMLHttpRequest();
    myRequestForCategories.open("GET","products.json");
    myRequestForCategories.send();
    myRequestForCategories.onreadystatechange = function () {
        if (myRequestForCategories.status === 200 && myRequestForCategories.readyState === 4 ) {
            let jsData = JSON.parse(myRequestForCategories.responseText);
            for (let i = 0; i < jsData.length; i++) {
                let statusLoop = false;
                for (let j = 0; j < list.children.length; j++) {
                    if (jsData[i].category === list.children[j].textContent) {
                        statusLoop = true;
                    }
                }
                if (statusLoop === false) {
                    list.innerHTML += `<li><a href="#${jsData[i].category}">${jsData[i].category}</a></li>`;
                }
            }
        }
    }
}





getCategories(listUl);
let listForSmallScreens = document.getElementById("list-small-screens");
getCategories(listForSmallScreens);
let allCategories = document.querySelectorAll("header .categories ul li");
categories.onclick = function () {
    let symbol = document.querySelector("#categories span:last-of-type");
    symbol.classList.toggle("active");
    if (list.style.getPropertyValue("height") == '') {
        list.style.setProperty("height","auto");
    } else {
        list.style.setProperty("height","");
    }
}



let btnBars = document.getElementById("btn-bars");
let moreOptions = document.getElementById("more-options");
let btnRemoveOpts = document.getElementById("btn-remove-opts");
btnBars.onclick = function() {
    moreOptions.style.setProperty("right","0");
}
btnRemoveOpts.onclick = function() {
    moreOptions.style.setProperty("right","-250px");
}




// Get Data
let containerOfCategories = document.querySelectorAll(".container-of-products");
let containerOfProducts = document.querySelector(".all-products");
let myRequest = new XMLHttpRequest();
myRequest.open("GET","products.json");
myRequest.send();
function uploadData() {
    let id = 0;
    myRequest.onreadystatechange = function () {
        console.log(myRequest.status);
        console.log(myRequest.readyState);
        if (myRequest.status === 200 && myRequest.readyState === 4 ) {
            containerOfCategories.forEach(element => {
                element.innerHTML = ``;
                element.style.setProperty("grid-template-columns","repeat(auto-fill, minmax(200px,1fr))");
            });
            let jsData = JSON.parse(myRequest.responseText);
            for (let i = 0; i < jsData.length; i++) {
                if (jsData[i].promotion) {
                    let newPrice = Math.round(jsData[i].price - (jsData[i].promotion / 100)*jsData[i].price);
                    let product = `
                    <div class="product">
                        <div class="promotion" style="background-color: rgb(19, 229, 19);">-${jsData[i].promotion}%</div>
                        <div class="image"><img src="${jsData[i].img}" alt=""></div>
                        <div class="info" data-id="${id}" onclick = 'showDetails(this,"${jsData[i].otherImages[0]}","${jsData[i].otherImages[1]}","${jsData[i].otherImages[2]}","${jsData[i].img}","${jsData[i].name}","${newPrice}",this.parentElement,"${jsData[i].category}")'>${jsData[i].name}</div>
                        <div class="prices">
                            <div class="new-price">$${newPrice}</div>
                            <div class="old-price">$${jsData[i].price}</div>
                        </div>
                        <button type="button" id="add-to-cart" class="add-to-cart" data-id="${id}" onclick="addProInCart(this,'${jsData[i].img}','${jsData[i].name}','1','${newPrice}','${jsData[i].category}')">add to cart <i class="fa-solid fa-cart-shopping"></i></button>
                    </div>
                    `;
                    id++;
                    let category = jsData[i].category.toLowerCase();
                    let allTitlesOfCategories = document.querySelectorAll(".title-of-category");
                    for (let i = 0; i < allTitlesOfCategories.length; i++) {
                        if (allTitlesOfCategories[i].children[1].textContent.toLowerCase() === category) {
                            allTitlesOfCategories[i].nextElementSibling.innerHTML += product;
                            break;
                        }
                    }
                } else {
                    let product = `
                    <div class="product">
                        <div class="promotion"></div>
                        <div class="image"><img src="${jsData[i].img}" alt=""></div>
                        <div class="info" data-id="${id}" onclick = 'showDetails(this,"${jsData[i].otherImages[0]}","${jsData[i].otherImages[1]}","${jsData[i].otherImages[2]}","${jsData[i].img}","${jsData[i].name}","${jsData[i].price}",this.parentElement,"${jsData[i].category}")'>${jsData[i].name}</div>
                        <div class="prices" style="justify-content: flex-start;">
                            <div class="new-price">$${jsData[i].price}</div>
                        </div>
                        <button type="button" id="add-to-cart" class="add-to-cart" data-id="${id}" onclick="addProInCart(this,'${jsData[i].img}','${jsData[i].name}','1','${jsData[i].price}','${jsData[i].category}')">add to cart <i class="fa-solid fa-cart-shopping"></i></button>
                    </div>
                    `;
                    id++;
                    let category = jsData[i].category.toLowerCase();
                    let allTitlesOfCategories = document.querySelectorAll(".title-of-category");
                    for (let i = 0; i < allTitlesOfCategories.length; i++) {
                        if (allTitlesOfCategories[i].children[1].textContent.toLowerCase() === category) {
                            allTitlesOfCategories[i].nextElementSibling.innerHTML += product;
                            break;
                        }
                    }
                }
            }
            let allBtnsToAddPro = document.querySelectorAll("body .add-to-cart");
            allBtnsToAddPro.forEach(element => {
                element.addEventListener("click",function() {
                    this.innerHTML = `product in cart <i class="fa-solid fa-cart-shopping"></i>`;
                    this.classList.add("active");
                })
            });
        }
        console.log(jsData);
        // else {
        //     containerOfCategories.forEach(element => {
        //         element.innerHTML = `
        //             <div class="loading">
        //                 <span></span>
        //                 <span></span>
        //                 <span></span>
        //             </div>
        //         `;
        //         element.style.setProperty("grid-template-columns","none");
        //     });
        // }
    }
}
uploadData();



// Details
// ! show details
let containerOfDetails = document.querySelector(".details-of-product");
function showDetails(getId,img1,img2,img3,mainImg,title,price,pro,category) {
    decreaseOpacity.style.setProperty("display","block");
    let idProduct = getId.getAttribute("data-id");
    containerOfDetails.style.setProperty("display","flex");
    let categoryDiv = `<div></div>`;
    if (category == "Clothes") {
        categoryDiv = `
                        <div class="size">
                    <p>Choose the size:</p>
                    <div class="container-of-spans">
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >L</span>
                        <span class="cp active" onclick="chooseSize(this.parentElement,this)" >M</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >XL</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >S</span>
                    </div>
                </div>
        `;
    }
    if (category == "Sneakers") {
        categoryDiv = `
                        <div class="size">
                    <p>Choose the size:</p>
                    <div class="container-of-spans">
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >37</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >38</span>
                        <span class="cp active" onclick="chooseSize(this.parentElement,this)" >39</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >40</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >41</span>
                        <span class="cp" onclick="chooseSize(this.parentElement,this)" >42</span>
                    </div>
                </div>
        `;
    }
    let btnToAdd = `<button type="button" class="add-to-cart" data-id="${idProduct}" id="add-to-cart" onclick="addProInCart(this,this.parentElement.parentElement.previousElementSibling.children[1].children[0].src,'${title}',this.parentElement.previousElementSibling.previousElementSibling.children[1].children[1].textContent,this.previousElementSibling.children[0].textContent,'${category}')">add to cart <i class="fa-solid fa-cart-shopping"></i></button>`
    if (pro.children[4].classList.contains("active") === true) {
        btnToAdd = `<button type="button" class="add-to-cart active" data-id="${idProduct}" id="add-to-cart" >product in cart <i class="fa-solid fa-cart-shopping"></i></button>`
    }
    containerOfDetails.innerHTML = `
        <div id="hide-details" class="cp" onclick="hideDetails()"><i class="fa-solid fa-circle-xmark"></i></div>
        <div class="container-of-images-dtls">
            <div class="images">
                <img class="cp" src='${mainImg}' alt="" onclick="slideInImages(this.src)">
                <img class="cp" src='${img2}' alt="" onclick="slideInImages(this.src)">
                <img class="cp" src='${img3}' alt="" onclick="slideInImages(this.src)">
                <img class="cp" src='${img1}' alt="" onclick="slideInImages(this.src)">
            </div>
            <div id="main-image">
                <img src='${mainImg}' alt="">
            </div>
        </div>

        <div class="info">
            <div class="title">${title}</div>
            <div class="controls-quantity">
                <p>Choose the quantity:</p>
                <div class="container-of-spans">
                    <span id="decrease" class="cp" onclick="decreaseQuantity(this.nextElementSibling,${price})">-</span>
                    <span id="quantity">1</span>
                    <span id="increase" class="cp" onclick="increaseQuantity(this.previousElementSibling,${price})">+</span>
                </div>
            </div>
            ${categoryDiv}
            <div class="btn-price">
                <div>$<span class="price">${price}</span></div>
                ${btnToAdd}
            </div>
        </div>
    `;
    let allBtnsToAddPro = document.querySelectorAll("body .details-of-product .add-to-cart");
    allBtnsToAddPro.forEach(element => {
        element.addEventListener("click",function() {
            this.innerHTML = `product in cart <i class="fa-solid fa-cart-shopping"></i>`;
            this.classList.add("active");
            pro.children[4].innerHTML = `product in cart <i class="fa-solid fa-cart-shopping"></i>`;
            pro.children[4].classList.add("active");
            pro.children[1].children[0].src = this.parentElement.parentElement.previousElementSibling.children[1].children[0].src;
            this.parentElement.parentElement.previousElementSibling.previousElementSibling.click();
            decreaseOpacity.style.setProperty("display","none");
        })
    });
}


// ! slide in images
function slideInImages(source) {
    let theMainImage = document.getElementById("main-image");
    theMainImage.children[0].src = source;
}

// ! decrease and increase quantity
function increaseQuantity(quantity,price) {
    if (quantity.textContent == 50) {
        quantity.textContent = quantity.textContent;
    } else {
        let thePrice = document.querySelector(".details-of-product .info .price");
        quantity.textContent ++;
        thePrice.textContent = +thePrice.textContent + +price;
    }
}
function decreaseQuantity(quantity,price) {
    if (quantity.textContent == 1) {
        quantity.textContent = quantity.textContent;
    } else {
        let thePrice = document.querySelector(".details-of-product .info .price");
        quantity.textContent--;
        thePrice.textContent = +thePrice.textContent - +price;
    }
}


// ! choose the size
function chooseSize(parent,thisButton) {
    for (let i = 0; i < parent.children.length; i++) {
        parent.children[i].classList.remove("active");
    }
    thisButton.classList.add("active");
}

// ! hide details
function hideDetails() {
    containerOfDetails.innerHTML = "";
    containerOfDetails.style.setProperty("display","none");
    decreaseOpacity.style.setProperty("display","none");
}


function alertToUser(message) {
    document.querySelector(".container-alert").style.setProperty("scale","1");
    document.querySelector(".container-alert .message").textContent = message;
    decreaseOpacity.style.setProperty("display","block");
    decreaseOpacity.style.setProperty("z-index","11");
    let btnOk = document.getElementById("btn-ok");
    btnOk.onclick = function () {
        decreaseOpacity.style.setProperty("z-index","10");
        document.querySelector(".container-alert").style.setProperty("scale","0");
        decreaseOpacity.style.setProperty("display","none");
    }
}


// Start Cart
let containerOfCart = document.querySelector(".container-of-cart");
let cart = document.querySelector(".cart");
let productsInCart = document.getElementById("products");
let decreaseOpacity = document.querySelector(".decrease-opacity");
let appearCart = document.querySelectorAll(".appear-cart");
let disappearCart = document.querySelector(".disappear-cart");
let itemsInCart = document.querySelectorAll(".items-in-cart");
let goForShop =document.getElementById("btn-shope");
let total = document.getElementById("total");
function getTotal() {
    let allPricesInCart = document.querySelectorAll("#products .price");
    total.textContent = 0;
    allPricesInCart.forEach(element => {
        total.textContent = +total.textContent + +(element.textContent);
    });
}
let oldContent;
function getOldContent() {
    containerOfProducts.innerHTML = `${oldContent}`;
}
function getLocation() {
    let divInfoLocation = document.querySelector(".info-location");
    const success = (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        const apiUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
        fetch(apiUrl).then(res => res.json()).then(data => {
            divInfoLocation.innerHTML = `
                <div>Your Continent is: <span class="location-geted">${data.continent}</span></div>
                <div>Your Country is: <span class="location-geted">${data.countryName}</span></div>
                <div>Your City is: <span class="location-geted">${data.city}</span></div>
            `;
            changeColorCheck();
        }).catch(error => {
            alertToUser(error + "Please try again");
        })
    }
    const error = () => {
        divInfoLocation.innerHTML = `<div class="error">there is an error : something is wrong about your network</div>`;
        changeColorCheck();
    }
    navigator.geolocation.getCurrentPosition(success,error);
}
function changeColorCheck() {
    let iconCheck = document.querySelector(".icon-check i");
    let divInfoLocation = document.querySelector(".info-location").innerHTML;
    if (divInfoLocation === `<div class="error">there is an error : something is wrong about your network</div>` || divInfoLocation === ``) {
        iconCheck.style.setProperty("color","red");
    }else {
        iconCheck.style.setProperty("color","#a4d166");
    }
}
appearCart.forEach(element => {
    element.addEventListener("click" , function () {
        containerOfCart.style.setProperty("z-index","11");
        cart.style.setProperty("transform","translateZ(0px)");
        decreaseOpacity.style.setProperty("display","block");
        moreOptions.style.setProperty("right","-250px");
    })
    goForShop.onclick = function () {
        if (productsInCart.children.length === 0) {
            alertToUser("Your cart is empty");
        } else {
            oldContent = document.querySelector(".all-products").innerHTML;
            let arrayOfProductsInCart = [];
            for (let i = 0; i < productsInCart.children.length; i++) {
                let dataArray = [];
                let element;
                element = document.getElementById("products").children[i].querySelector("img").src;
                dataArray.push(element);
                element = +document.getElementById("products").children[i].querySelector(".price").textContent;
                dataArray.push(element);
                element = document.getElementById("products").children[i].querySelector(".title").textContent;
                dataArray.push(element);
                element = +document.getElementById("products").children[i].querySelector("#quantity").textContent;
                dataArray.push(element);
                element = document.getElementById("products").children[i].querySelector(".btns-size").children;
                let activeSize;
                for (let i = 0; i < element.length; i++) {
                    if (element[i].classList.contains("active") === true) {
                        activeSize = element[i].textContent;
                        break;
                    }
                }
                dataArray.push(activeSize);
                arrayOfProductsInCart.push(dataArray);
            }
            categories.style.setProperty("display","none");
            let productsInForm;
            productsInForm = `<div id="products-in-form">`;
            disappearCart.click();
            let total = 0;
            for (let i = 0; i < arrayOfProductsInCart.length; i++) {
                total += +arrayOfProductsInCart[i][1];
                let size;
                if (arrayOfProductsInCart[i][4] === undefined) {
                    size = '';
                } else {
                    size = `<div class="size-in-form">the size choosed is : <span id="size">${arrayOfProductsInCart[i][4]}</span></div>`;
                }
                let productInCartForm = `
                        <div class="product-in-cart-form">
                            <div>
                                <img src='${arrayOfProductsInCart[i][0]}' alt="">
                                <div><span class="price">${arrayOfProductsInCart[i][1]}</span></div>
                            </div>
                            <div class="info-in-form">
                                <div class="title">${arrayOfProductsInCart[i][2]}</div>
                                <div class="quantity">the quantity choosed is: <span id="quantity">${arrayOfProductsInCart[i][3]}</span></div>
                                ${size}
                            </div>
                            <!-- <div id="delete-from-cart" class="cp" onclick="removeProFromCart(this)"><i class="fa-solid fa-cart-shopping"></i></div> -->
                        </div>
                `
                productsInForm += productInCartForm;
            }
            productsInForm += `</div>`;

            containerOfProducts.innerHTML = `
            <div class="body-in-form">
                <div class="cart-in-form">
                    <p>Your Products :</p>

                    <div>Total : <span id="total-in-form">${total}</span></div>
                </div>
                ${productsInForm}
                <form class="form" method="POST">
                    <input type="text" name="firstName" value="" id="firstName" placeholder="Your First Name" required>
                    <input type="text" name="lastName" value="" id="lastName" placeholder="Your Last Name">
                    <input type="email"  name="email" value="" id="email" placeholder="Your email" required>
                    <input type="number" name="phoneNumber" min="0" value=""  id="phone" placeholder="Your phone number" required>
                    <input type="hidden" value="">
                    <div class="btns-in-form">
                        <input type="submit" value="CHECKOUT" id="btn-submit">
                        <div type="button" onclick="getOldContent()">Shop more</div>
                    </div>
                    <div class="container-info-location">
                        <div id="get-location" onclick="getLocation()">Get Location <i class="fa-solid fa-location-dot"></i></div>
                        <span class="icon-check"><i class="fa-solid fa-circle-check"></i></span>
                        <div class="info-location"></div>
                    </div>
                </form>
            </div>
            `;
            let form = document.querySelector("form");
            let inputHiddenForLocation = form.querySelector("input[type='hidden']");
            console.log(inputHiddenForLocation.value);
            form.addEventListener("submit",function (e) {
                let divInfoLocation = document.querySelector(".info-location").innerHTML;
                if (divInfoLocation === `<div class="error">there is an error : something is wrong about your network</div>` || divInfoLocation === ``) {
                    alertToUser("you should give your location,so  please click the button below to give it");
                    e.preventDefault();
                }else {
                    inputHiddenForLocation.value = divInfoLocation;
                    let finalStep = document.querySelector(".finally");
                    finalStep.style.setProperty("display","flex");
                    setTimeout(() => {
                        finalStep.style.setProperty("display","none");
                    }, 3000);
                }
            })
            changeColorCheck();

        }
    }
});
disappearCart.onclick = function () {
    cart.style.setProperty("transform","translateZ(120px)");
    decreaseOpacity.style.setProperty("display","none");
    containerOfCart.style.setProperty("z-index","-1");
}
function removeProFromCart(btnDelete) {
    let id = btnDelete.getAttribute("data-id");
    let allBtnsToAddPro = document.querySelectorAll("body .add-to-cart");
    allBtnsToAddPro.forEach(element => {
        if (element.getAttribute("data-id") == id) {
            element.classList.remove("active");
            element.innerHTML = `add to cart <i class="fa-solid fa-cart-shopping"></i>`
        }
    });
    itemsInCart.forEach(element => {
        element.textContent--;
    });
    btnDelete.parentElement.style.setProperty("left","100%");
    btnDelete.parentElement.remove();
    getTotal();
}
function addProInCart(btn,img,name,quantity,price,category) {
    let idPro = btn.getAttribute("data-id");
    if (btn.classList.contains("active") === true) {
        alertToUser("this product is already in your cart");
    } else {
        let categoryDiv = `<div style = "width: fit-content;height: fit-content;" class="btns-size"></div>`;
        if (category == "Clothes") {
            categoryDiv = `
                    <div class="size">
                        <div class="container-of-spans btns-size">
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >L</span>
                            <span class="cp active" onclick="chooseSize(this.parentElement,this)" >M</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >XL</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >S</span>
                        </div>
                    </div>
                    `;
        }
        if (category == "Sneakers") {
            categoryDiv = `
                    <div class="size">
                        <div class="container-of-spans btns-size">
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >37</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >38</span>
                            <span class="cp active" onclick="chooseSize(this.parentElement,this)" >39</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >40</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >41</span>
                            <span class="cp" onclick="chooseSize(this.parentElement,this)" >42</span>
                        </div>
                    </div>
                    `;
        }// data-image="${img}" data-price="${+price}" data-name="${name}" data-quantity="${+quantity}"
        productsInCart.innerHTML += `
                    <div class="product-in-cart">
                        <div>
                            <img src='${img}' alt="">
                            <div>$<span class="price">${+price}</span></div>
                        </div>
                        <div class="info">
                            <div class="title">${name}</div>
                            <div class="controls-quantity">
                                <div class="container-of-spans">
                                    <span id="decrease" class="cp" onclick="decreaseQuantityInCart(this.nextElementSibling,this,'${+price}')">-</span>
                                    <span id="quantity">${+quantity}</span>
                                    <span id="increase" class="cp" onclick="increaseQuantityInCart(this.previousElementSibling,this,'${+price}')">+</span>
                                </div>
                            </div>
                            ${categoryDiv}
                        </div>
                        <div id="delete-from-cart" data-id="${idPro}" class="cp" onclick="removeProFromCart(this)"><i class="fa-solid fa-trash"></i></div>
                    </div>
        `;
        itemsInCart.forEach(element => {
            element.textContent++;
        });
        total.textContent = +total.textContent + +price;
    }

}
function increaseQuantityInCart(quantity,btn,price) {
    if (quantity.textContent == 50) {
        quantity.textContent = quantity.textContent;
    } else {
        quantity.textContent++;
        btn.parentElement.parentElement.parentElement.previousElementSibling.children[1].children[0].textContent = +btn.parentElement.parentElement.parentElement.previousElementSibling.children[1].children[0].textContent + +price;
        getTotal();
    }
}
function decreaseQuantityInCart(quantity,btn,price) {
    if (quantity.textContent == 1) {
        quantity.textContent = quantity.textContent;
    } else {
        quantity.textContent--;
        btn.parentElement.parentElement.parentElement.previousElementSibling.children[1].children[0].textContent = +btn.parentElement.parentElement.parentElement.previousElementSibling.children[1].children[0].textContent - +price;
        getTotal();
    }
}
// End Cart


let textFooter = document.querySelector(".after-footer");
let dateNow = new Date();
let currentYear = dateNow.getFullYear();
textFooter.innerHTML = `&copy;All Rights Is Reserved <hr> Made by RADOUANE ${currentYear}`;