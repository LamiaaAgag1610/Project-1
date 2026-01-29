// document.addEventListener("DOMContentLoaded", function () {

//     let searchInput = document.getElementById("search");
//     let carItems = document.querySelectorAll(".fivort-car-item");

//     if (!searchInput) {
//         alert("input not found");
//         return;
//     }

//     searchInput.addEventListener("keyup", function () {
//         let searchValue = searchInput.value.toLowerCase();

//         carItems.forEach(function (item) {
//             let carName = item.querySelector("h3");

//             if (carName) {
//                 let text = carName.textContent.toLowerCase();

//                 if (text.includes(searchValue)) {
//                     item.style.display = "block";
//                 } else {
//                     item.style.display = "none";
//                 }
//             }
//         });
//     });

// });
document.addEventListener("DOMContentLoaded", function () {

    let searchInput = document.getElementById("search");

    searchInput.addEventListener("keyup", function () {
        let searchValue = searchInput.value.toLowerCase();

        // كل الأقسام
        let sections = document.querySelectorAll(".fivort-car");

        sections.forEach(function (section) {
            let cars = section.querySelectorAll(".fivort-car-item");
            let sectionTitle = section.previousElementSibling; // h2
            let hasVisibleCar = false;

            cars.forEach(function (car) {
                let carName = car.querySelector("h3");

                if (carName) {
                    let text = carName.textContent.toLowerCase();

                    if (text.includes(searchValue)) {
                        car.style.display = "block";
                        hasVisibleCar = true;
                    } else {
                        car.style.display = "none";
                    }
                }
            });

            // إظهار أو إخفاء القسم بالكامل
            if (hasVisibleCar) {
                section.style.display = "flex";
                if (sectionTitle) sectionTitle.style.display = "block";
            } else {
                section.style.display = "none";
                if (sectionTitle) sectionTitle.style.display = "none";
            }
        });
    });

});

