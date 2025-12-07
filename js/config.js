window.AppConfig = {
  API_BASE_URL: "http://localhost:8080" // change if needed
};

$(function () {
  // show URL in UI
  $("#apiBaseLabel").text(AppConfig.API_BASE_URL);
});
