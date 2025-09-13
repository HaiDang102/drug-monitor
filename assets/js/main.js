let url = location.protocol + "//" + location.host; // tự động lấy http hoặc https

$("table").rtResponsiveTables();

// Add drug
$("#add_drug").submit(function(event) {
    alert($("#name").val() + " sent successfully!");
});

// Update drug
$("#update_drug").submit(function(event) {
    event.preventDefault();

    var unindexed_array = $(this).serializeArray();
    var data = {};

    $.map(unindexed_array, function(n, i) {
        data[n['name']] = n['value'];
    });

    var request = {
        url: `${url}/api/drugs/${data.id}`,
        method: "PUT",
        data: data
    };

    $.ajax(request).done(function(response) {
        alert(data.name + " Updated Successfully!");
        window.location.href = "/manage";
    });
});

// Delete drug
if (window.location.pathname == "/manage") {
    $("table tbody").on("click", "a.delete", function() {
        let id = $(this).attr("data-id");

        let request = {
            url: `${url}/api/drugs/${id}`,
            method: "DELETE"
        };

        if (confirm("Do you really want to delete this drug?")) {
            $.ajax(request).done(function(response) {
                alert("Drug deleted Successfully!");
                location.reload();
            });
        }
    });
}

// Purchase
if (window.location.pathname == "/purchase") {
    $("#drug_days").submit(function(event) {
        event.preventDefault();
        $("#purchase_table").show();
        let days = +$("#days").val();
        alert("Drugs for " + days + " days!");
    });
}
// Update drug
$("#update_drug").submit(function(event) {
    event.preventDefault(); // ngăn form submit mặc định

    // Lấy dữ liệu từ form
    var unindexed_array = $(this).serializeArray();
    var data = {};

    $.map(unindexed_array, function(n, i) {
        data[n['name']] = n['value'];
    });

    // Gửi request PUT
    $.ajax({
        url: `${url}/api/drugs/${data.id}`, // cần có <input type="hidden" name="id">
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(data), // gửi JSON cho backend
        success: function(response) {
            alert(data.name + " Updated Successfully!");
            window.location.href = "/manage"; // redirect sau khi update
        },
        error: function(xhr, status, error) {
            alert("Error updating drug: " + xhr.responseText);
        }
    });
});
// Catch 404
app.use((req, res, next) => {
    const error = new Error("Page Not Found");
    error.status = 404;
    next(error);
});

// General error handler
app.use((err, req, res, next) => {
    console.error("🔥 Error caught:", err.message);

    res.status(err.status || 500);

    // API request
    if (req.originalUrl.startsWith('/api')) {
        return res.json({
            status: "error",
            message: err.message || "Internal Server Error"
        });
    }

});
if (window.location.pathname == "/purchase") {
    $("#drug_days").submit(function(event) {
        event.preventDefault();
        let days = +$("#days").val();

        if (!days || days <= 0) {
            alert("Please enter a valid number of days");
            return;
        }

        // Show purchase table
        $("#purchase_table").show();

        // Example: update table dynamically
        $("#purchase_table tbody").empty();
        for (let i = 0; i < days; i++) {
            $("#purchase_table tbody").append(`<tr><td>Day ${i+1}</td><td>Drug Info</td></tr>`);
        }

        alert("Drugs for " + days + " days added to table!");
    });
}