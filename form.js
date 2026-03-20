var title = document.querySelector("#title");
var ImgUrl = document.querySelector("#ImgUrl");
var ImgPrice = document.querySelector("#ImgPrice");
var WebLink = document.querySelector("#WebLink");
var Description = document.querySelector("#Description");
var submitBtn = document.querySelector("submit");
var form = document.querySelector("form");
form === null || form === void 0 ? void 0 : form.addEventListener("submit", function (event) {
    event.preventDefault();
    var div = document.createElement("div");
    div.innerHTML = "\n        <p><b>Title:</b>".concat(title === null || title === void 0 ? void 0 : title.value, "</p>\n        <img src=\"").concat(ImgUrl.value, "\" alt=\"Image\" width=\"200\">\n        <p><b>ImagePrice:</b>").concat(ImgPrice.value, "</p>\n         <a href=\"").concat(WebLink === null || WebLink === void 0 ? void 0 : WebLink.value, "\" target=\"_blank\">Visit Product</a>\n        <p><b>Description:</b>").concat(Description, "</p>\n        <hr>\n        ");
    document.body.appendChild(div);
});
