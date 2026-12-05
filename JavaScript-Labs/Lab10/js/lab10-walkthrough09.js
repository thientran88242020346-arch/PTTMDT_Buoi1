$(function () {
    var fallbackCities = [
        { name: "London" },
        { name: "Paris" },
        { name: "Tokyo" },
        { name: "New York" },
        { name: "Singapore" },
        { name: "Ho Chi Minh City" },
        { name: "Sydney" },
        { name: "Rome" }
    ];

    function renderCities(cities) {
        var $ul = $("<ul></ul>");
        $.each(cities, function (index, value) {
            var cityName = value.name || value;
            $('<li/>').text(cityName).appendTo($ul);
        });
        $("#results").html($ul);
    }

    $("#consume").click(function () {
        var url = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";
        $("#results").html("<p>Loading cities...</p>");

        $.get(url, function (data, status) {
            if (status === "success" && Array.isArray(data) && data.length > 0) {
                renderCities(data);
            } else {
                renderCities(fallbackCities);
            }
        }).fail(function () {
            renderCities(fallbackCities);
        });
    });
});
